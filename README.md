# Azfar's Portfolio — Shipyard Terminal

A terminal-themed portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS. No animation libraries — all visual effects are pure CSS.

## Sections

| Section | Description |
|---|---|
| **Hero** | `$ whoami` — staggered terminal session with typewriter role switcher and CTA buttons |
| **About** | `$ cat ~/about` — photo, bio paragraphs, and `$ neofetch` system info table |
| **Skills** | `$ skills --list --all` — categorized skill tags in a responsive grid |
| **Projects** | `$ ls -la ~/shipped/` — terminal `ls -la` rows with permissions/year/name/version/status columns |
| **Awards** | `$ cat ~/achievements.log` — achievement records with color-coded result badges |
| **Workshops** | `$ cat ~/workshops.log` — past speaking engagements with poster thumbnail and Invite Me CTA |
| **Contact** | `$ mail --to` — terminal flag-style form with `--name`, `--email`, `--subject`, `--message` fields |

## Interactive Features

- **Terminal Boot Screen** — progress bar + step messages on first visit; skipped if `sessionStorage` flag exists. Press Enter/Escape/Space to skip.
- **Command Palette** — press `Cmd+K` (or `Ctrl+K`) to open a searchable palette that jumps to sections or projects.
- **Poster Lightbox** — click a workshop poster thumbnail to view full-size with darkened overlay and `[ESC] close` button. Body scroll is locked while open.
- **Contact Form** — client-side validation, honeypot spam trap, IP-based rate limiter (3 req/min), and email delivery via Nodemailer + Gmail SMTP.
- **Active Nav Highlight** — navbar link updates based on scroll position via `IntersectionObserver`-style calculation.
- **Responsive** — mobile-first with tailwind breakpoints. Images span edge-to-edge on mobile; sections stack vertically.

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 3.4, CSS custom properties |
| Fonts | JetBrains Mono (terminal), DM Sans (body) — Google Fonts |
| Email | Nodemailer + Gmail SMTP |
| Image | Next.js `<Image>` |

## Project Structure

```
├── app/
│   ├── api/contact/route.ts    # Contact form API (rate-limited, sends email)
│   ├── globals.css             # CSS variables, animations, scrollbar, utilities
│   ├── layout.tsx              # Root layout with metadata and OG tags
│   └── page.tsx                # Main page — assembles all sections in SiteShell
├── components/
│   ├── About.tsx               # Bio + neofetch
│   ├── Awards.tsx              # Achievement log
│   ├── CommandPalette.tsx      # Cmd+K search palette
│   ├── Contact.tsx             # Terminal-style mail form
│   ├── Footer.tsx              # Footer
│   ├── Hero.tsx                # Staggered terminal session
│   ├── Navbar.tsx              # Two-row terminal bar + slash-path nav
│   ├── Projects.tsx            # ls -la project listing
│   ├── SiteShell.tsx           # Boot sequence + content fade-in wrapper
│   ├── Skills.tsx              # Categorized skill tags
│   ├── TerminalBoot.tsx        # Boot loading screen with ASCII art
│   └── Workshops.tsx           # Speaking engagements with poster lightbox
├── lib/
│   └── data.ts                 # All content (profile, skills, projects, awards, workshops)
├── public/
│   ├── photo.png               # Profile photo
│   └── images/                 # Workshop poster images
├── tailwind.config.ts          # Theme: colors, fonts, animations, font-size scale
├── tsconfig.json
├── package.json
└── next.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Environment Variables

Create `.env.local` in the project root:

```
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your-gmail-app-password
CONTACT_RECEIVER=where@to.send.com
```

- `EMAIL_USER` — Gmail address used as SMTP sender
- `EMAIL_PASS` — Gmail App Password (not your regular password)
- `CONTACT_RECEIVER` — (optional) overrides the recipient email; defaults to `EMAIL_USER`

## Data

All content is stored in `lib/data.ts`. To add or edit projects, awards, skills, or workshops, edit that file. The components read from these exports and render accordingly.

## Customization

- **Colors** — defined in `globals.css` (`--paper`, `--ink`, `--muted`, `--accent`, `--border`) and mirrored in `tailwind.config.ts`
- **Fonts** — JetBrains Mono and DM Sans from Google Fonts, imported in `globals.css`
- **Font sizes** — bumped scale set in `tailwind.config.ts` under `theme.fontSize`
- **Animations** — `slide-up`, `fade-up`, `blink`, `pulse-slow` in `tailwind.config.ts` keyframes

## Deployment

Deploys to any Next.js-compatible host (Vercel, Netlify, etc.). Ensure environment variables are configured in the hosting dashboard.
