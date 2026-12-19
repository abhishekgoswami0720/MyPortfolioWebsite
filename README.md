# Portfolio ✨

Abhishek Goswami's portfolio: a dark, wizard-themed "trunk" you open on a desk, built with Next.js (App Router), React and Tailwind CSS,
with a small backend for the contact form ("Owl Post").

## Run it

```
npm install
npm run dev
```
Open http://localhost:3000.

## Make it yours

- **All text lives in `src/lib/content.ts`**: name, tagline, about, skills, projects, education.
- Colours and fonts: `src/app/globals.css` (gold, ink, parchment) and `src/app/layout.tsx` (Cinzel + Inter).
- Put your résumé PDF in `public/` and set `resumeUrl: "/resume.pdf"`.

## Backend

- `POST /api/owl-post` validates and stores contact messages (with a spam honeypot).
- `GET /api/owl-post` lists them. Copy `.env.example` to `.env.local`, set `OWLERY_KEY`,
  then send `Authorization: Bearer <OWLERY_KEY>`.
- Messages are stored in `data/owl-post.json` locally (`src/lib/owlery.ts`).
  Before deploying, swap that file for a real database, since hosts like Vercel have a read-only filesystem.
