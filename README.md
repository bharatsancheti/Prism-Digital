# Prism Digital — Agency Website

A premium, dark-glassmorphism marketing site for Prism Digital, built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this project to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.

## Editing content

All site copy, pricing, services, testimonials and contact details live in one file:

```
lib/constants.ts
```

Update the `SITE` object to change the WhatsApp number, email, or phone. Every WhatsApp button on the site (`whatsappLink()`) reads from this file automatically.

## Project structure

```
app/                 App Router pages, layout, global styles, SEO files
components/          One component per section (Hero, Services, Packages, ...)
lib/constants.ts     All site content and the WhatsApp link helper
public/favicon.svg   Prism logo mark
```

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Fonts: Manrope (display) + Inter (body) + JetBrains Mono (labels)
