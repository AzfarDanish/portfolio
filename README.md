# Azfar — Portfolio

A minimalist, technical portfolio built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: JetBrains Mono + DM Sans (Google Fonts)

## Project Structure

```
azfar-portfolio/
├── app/
│   ├── globals.css       # Global styles, font imports, CSS variables
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page — assembles all sections
├── components/
│   ├── Navbar.tsx        # Fixed nav with scroll-aware active state
│   ├── Hero.tsx          # Hero with typewriter role animation
│   ├── About.tsx         # Bio + stat grid
│   ├── Skills.tsx        # Skills by category
│   ├── Projects.tsx      # Project cards with stack tags
│   ├── Awards.tsx        # Awards table with result badges
│   └── Footer.tsx        # Footer with links
├── lib/
│   └── data.ts           # All portfolio content — edit this file
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customisation

All content lives in `lib/data.ts`. Update:
- `profile` — name, bio, links
- `skills` — categories and items
- `projects` — project cards
- `awards` — award entries

Colours are defined as CSS variables in `app/globals.css` and mirrored in `tailwind.config.ts`.
