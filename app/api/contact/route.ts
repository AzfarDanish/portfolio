import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// ─── Types ────────────────────────────────────────────────────────────────────

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  // Honeypot field — bots fill this, humans don't
  website?: string
}

// ─── In-memory rate limiter (per IP, resets on cold start) ───────────────────

const RATE_LIMIT_WINDOW_MS = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX = 3               // max submissions per window

const ipMap = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = ipMap.get(ip)

  if (!entry || now > entry.resetAt) {
    ipMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  if (entry.count >= RATE_LIMIT_MAX) return true

  entry.count++
  return false
}

// ─── Validation ───────────────────────────────────────────────────────────────

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

function validateFormData(data: ContactFormData): string | null {
  if (
    !data.name?.trim() ||
    !data.email?.trim() ||
    !data.subject?.trim() ||
    !data.message?.trim()
  ) {
    return 'All fields are required.'
  }
  if (data.name.trim().length < 2) return 'Name must be at least 2 characters.'
  if (!isValidEmail(data.email)) return 'Invalid email address.'
  if (data.subject.trim().length < 3) return 'Subject must be at least 3 characters.'
  if (data.message.trim().length < 10) return 'Message must be at least 10 characters.'
  if (data.message.length > 5000) return 'Message must be under 5000 characters.'
  return null
}

// ─── HTML escaping ────────────────────────────────────────────────────────────

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// ─── Mail builder ─────────────────────────────────────────────────────────────

function buildMailOptions(data: ContactFormData, ip: string, userAgent: string) {
  const receiver = process.env.CONTACT_RECEIVER || process.env.EMAIL_USER
  const timestamp = new Date().toISOString()
  const formattedMessage = data.message
    .split('\n')
    .map(line => `<p style="margin:0 0 8px">${escapeHtml(line)}</p>`)
    .join('')

  const plainText = [
    `From:    ${data.name} <${data.email}>`,
    `Subject: ${data.subject}`,
    `Time:    ${new Date(timestamp).toLocaleString()}`,
    `IP:      ${ip}`,
    '',
    data.message,
    '',
    '---',
    'Sent via Portfolio Contact Form',
  ].join('\n')

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Portfolio Contact</title>
</head>
<body style="margin:0;padding:32px 16px;background:#f7f6f2;font-family:'JetBrains Mono',monospace,sans-serif">
  <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e2e2e2">

    <!-- Header -->
    <div style="padding:24px 32px;border-bottom:1px solid #e2e2e2">
      <p style="margin:0;font-size:11px;color:#6b6b6b;letter-spacing:0.1em;text-transform:uppercase">Portfolio / Contact</p>
      <h1 style="margin:8px 0 0;font-size:20px;font-weight:500;color:#0f0f0f">New Message</h1>
    </div>

    <!-- Meta -->
    <div style="padding:24px 32px;border-bottom:1px solid #e2e2e2">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <tr>
          <td style="padding:6px 0;color:#6b6b6b;width:80px;vertical-align:top">From</td>
          <td style="padding:6px 0;color:#0f0f0f">
            <strong>${escapeHtml(data.name)}</strong><br>
            <a href="mailto:${escapeHtml(data.email)}" style="color:#1a1aff;text-decoration:none">${escapeHtml(data.email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#6b6b6b;vertical-align:top">Subject</td>
          <td style="padding:6px 0;color:#0f0f0f"><strong>${escapeHtml(data.subject)}</strong></td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#6b6b6b;vertical-align:top">Time</td>
          <td style="padding:6px 0;color:#0f0f0f">${new Date(timestamp).toLocaleString()}</td>
        </tr>
      </table>
    </div>

    <!-- Message body -->
    <div style="padding:24px 32px;border-bottom:1px solid #e2e2e2">
      <p style="margin:0 0 12px;font-size:11px;color:#6b6b6b;letter-spacing:0.08em;text-transform:uppercase">Message</p>
      <div style="font-size:14px;color:#0f0f0f;line-height:1.7;font-family:inherit">
        ${formattedMessage}
      </div>
    </div>

    <!-- Footer meta -->
    <div style="padding:16px 32px;background:#f7f6f2">
      <p style="margin:0;font-size:11px;color:#6b6b6b;line-height:1.8">
        IP: ${ip}<br>
        UA: ${userAgent}<br>
        Sent via Portfolio Contact Form
      </p>
    </div>

  </div>
</body>
</html>`

  return {
    from: {
      name: 'Portfolio Contact',
      address: process.env.EMAIL_USER!,
    },
    to: receiver,
    replyTo: {
      name: data.name,
      address: data.email,
    },
    subject: `[Portfolio] ${data.subject}`,
    text: plainText,
    html,
  }
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    // IP extraction
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      'unknown'
    const userAgent = request.headers.get('user-agent') ?? 'unknown'

    // Rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { message: 'Too many requests. Please wait a moment and try again.' },
        { status: 429 }
      )
    }

    // Env check
    const { EMAIL_USER, EMAIL_PASS } = process.env
    if (!EMAIL_USER || !EMAIL_PASS) {
      console.error('[contact] Missing EMAIL_USER or EMAIL_PASS')
      return NextResponse.json(
        { message: 'Server configuration error. Please try again later.' },
        { status: 500 }
      )
    }

    // Parse body
    let data: ContactFormData
    try {
      data = (await request.json()) as ContactFormData
    } catch {
      return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 })
    }

    // Honeypot — bots fill the hidden "website" field
    if (data.website) {
      // Return 200 to not tip off bots
      return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 })
    }

    // Validate
    const validationError = validateFormData(data)
    if (validationError) {
      return NextResponse.json({ message: validationError }, { status: 400 })
    }

    // Build transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })

    // Verify auth before sending
    await transporter.verify()

    // Send
    await transporter.sendMail(buildMailOptions(data, ip, userAgent))

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 })
  } catch (err) {
    console.error('[contact] send-email error:', err)
    const message =
      process.env.NODE_ENV === 'development'
        ? String(err)
        : 'Something went wrong. Please try again later.'
    return NextResponse.json({ message }, { status: 500 })
  }
}
