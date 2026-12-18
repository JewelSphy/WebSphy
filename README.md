# JewelSphy Web Solutions

Marketing site for JewelSphy — conversion-focused websites and lightweight business systems.

## Stack

- Next.js (App Router)
- Tailwind CSS v4
- TypeScript

## Develop

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Brand

Dark tech look: near-black and off-white sections, gold accent (`--gold` in `src/app/globals.css`), Geist + Geist Mono. Photos live in `public/photos/` (from Pexels, free to use).

## Contact form

The form posts to `/api/contact`, which emails `site.email` (`src/lib/site.ts`) through Resend. If `RESEND_API_KEY` isn't set, the browser falls back to Web3Forms, which sends to the email the Web3Forms access key was created with.
