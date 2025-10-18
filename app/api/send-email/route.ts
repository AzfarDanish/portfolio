import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Types
interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// Validation
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const validateFormData = (data: ContactFormData): string | null => {
  if (!data.name?.trim() || !data.email?.trim() || !data.subject?.trim() || !data.message?.trim()) {
    return 'All fields are required'
  }
  if (!isValidEmail(data.email)) return 'Invalid email format'
  if (data.message.length > 5000) return 'Message is too long'
  return null
}

// Email content builder
const buildMailOptions = (data: ContactFormData, req: Request) => {
  const receiver = process.env.CONTACT_RECEIVER || process.env.EMAIL_USER
  const timestamp = new Date().toISOString()
  const ip = req.headers.get('x-forwarded-for') || 'Unknown IP'
  const userAgent = req.headers.get('user-agent') || 'Unknown Browser'
  
  // Safely escape HTML to prevent XSS
  const escapeHtml = (unsafe: string) => {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
  
  const formattedMessage = data.message
    .split('\n')
    .map(line => `<p>${escapeHtml(line)}</p>`)
    .join('')

  return {
    from: {
      name: `Portfolio Contact Form`,
      address: process.env.EMAIL_USER!, // authenticated sender
    },
    to: receiver,
    replyTo: {
      name: data.name,
      address: data.email,
    },
    subject: `[Portfolio] ${data.subject}`,
    text: `
      Message from: ${data.name} <${data.email}>
      Subject: ${data.subject}
      Timestamp: ${timestamp}
      IP: ${ip}
      
      ${data.message}
      
      ---
      Sent via Portfolio Contact Form
    `,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="x-apple-disable-message-reformatting">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
          <title>Portfolio Contact</title>
        </head>
        <body style="margin:0;padding:20px;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
          <div style="max-width:600px;margin:0 auto;background:white;border-radius:8px;padding:20px;box-shadow:0 2px 4px rgba(0,0,0,0.1)">
            <div style="text-align:center;margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #eee">
              <h1 style="margin:0;font-size:24px;color:#333">New Contact Form Message</h1>
            </div>
            
            <div style="margin-bottom:30px">
              <h2 style="margin:0 0 15px;font-size:18px;color:#444">Message Details</h2>
              <table style="width:100%;border-collapse:collapse">
                <tr>
                  <td style="padding:8px 0;color:#666;width:100px">From:</td>
                  <td style="padding:8px 0">
                    <strong>${escapeHtml(data.name)}</strong> &lt;${escapeHtml(data.email)}&gt;
                  </td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#666">Subject:</td>
                  <td style="padding:8px 0"><strong>${escapeHtml(data.subject)}</strong></td>
                </tr>
                <tr>
                  <td style="padding:8px 0;color:#666">Time:</td>
                  <td style="padding:8px 0">${new Date(timestamp).toLocaleString()}</td>
                </tr>
              </table>
            </div>
            
            <div style="margin-bottom:30px;padding:20px;background:#f8f9fa;border-radius:4px">
              <h2 style="margin:0 0 15px;font-size:18px;color:#444">Message</h2>
              <div style="color:#333;line-height:1.6">
                ${formattedMessage}
              </div>
            </div>

            <div style="font-size:12px;color:#666;margin-top:30px;padding-top:20px;border-top:1px solid #eee">
              <p style="margin:0 0 8px">
                <strong>Additional Information:</strong><br>
                IP Address: ${ip}<br>
                User Agent: ${userAgent}<br>
                Timestamp: ${timestamp}
              </p>
              <p style="margin:0;text-align:center">
                Sent via Portfolio Contact Form
              </p>
            </div>
          </div>
        </body>
      </html>
    `
  }
}

export async function POST(request: Request) {
  try {
    const { EMAIL_USER, EMAIL_PASS } = process.env
    if (!EMAIL_USER || !EMAIL_PASS) {
      console.error('Missing EMAIL_USER or EMAIL_PASS env vars')
      return NextResponse.json({ message: 'Server configuration error' }, { status: 500 })
    }

    const data = (await request.json()) as ContactFormData
    const validationError = validateFormData(data)
    if (validationError) {
      return NextResponse.json({ message: validationError }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
      }
    })

    // verify the transporter (fail early if auth is wrong)
    await transporter.verify()

    const mailOptions = buildMailOptions(data, request)
    await transporter.sendMail(mailOptions)

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 })
  } catch (err) {
    console.error('send-email error:', err)
    const devMsg = process.env.NODE_ENV === 'development' ? String(err) : 'Error sending email'
    return NextResponse.json({ message: devMsg }, { status: 500 })
  }
}
