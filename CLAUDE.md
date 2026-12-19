@AGENTS.md

# MyPortfolioWebsite: Project Guide

> Read this first. It describes what the project is, how it's built, what's been decided and what's done.
> **Update it after every feature** (see "Working rules" at the bottom).

_Last updated: 2026-12-20 (docs added; site is v1 with placeholder content)_

---

## 1. What the project is

A personal **full-stack portfolio website** for a student / developer. The look is **dark, clean, minimal and modern with a wizard (Harry-Potter-inspired, non-copyrighted) theme**: gold on ink-black, engraved serif headings, drifting sparks, a cursor "Lumos" glow.

- **Repo:** https://github.com/abhishekgoswami0720/MyPortfolioWebsite (branch `main`)
- **Local folder:** `C:\Users\abhis\Desktop\MyPortfolioWebsite` (tracks `origin/main`)
- **Status:** v1 is built and working locally, with **placeholder content**. Not deployed yet.

## 2. Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16.5** (App Router), React 19, TypeScript 5 |
| Styling | **Tailwind CSS v4** + `src/app/globals.css` (theme tokens, keyframes) |
| Fonts | Cinzel (headings) + Inter (body) via `next/font/google` (self-hosted) |
| Backend | Next.js Route Handler `src/app/api/owl-post/route.ts` |
| Storage | `src/lib/owlery.ts` → `data/owl-post.json` (**local only**, to be replaced by a DB before deploy) |
| Runtime | Node.js 24 locally (Vercel default is Node 26) |
| Lint | ESLint 10 + `eslint-config-next` |
| Planned hosting | Vercel |

Note: `next.config.ts` has `cacheComponents: true`. Pages that read time, random values or request data need a `<Suspense>` boundary or `"use cache"`, or the build fails. Read `node_modules/next/dist/docs/` before writing Next.js code (see AGENTS.md).

## 3. Commands

```
npm install        # install dependencies
npm run dev        # dev server → http://localhost:3000
npm run build      # production build (must pass before pushing)
npx eslint src     # lint (must pass before pushing)
```

## 4. Structure

```
src/app/layout.tsx            root layout: fonts, metadata, <html>/<body>
src/app/page.tsx              home page: hero + 5 sections (server component)
src/app/globals.css           colours (--ink, --parchment, --gold…), sparks, .reveal
src/app/api/owl-post/route.ts POST = save contact message, GET = list (needs OWLERY_KEY)
src/components/Effects.tsx    client: sparks, cursor glow, scroll reveal
src/components/OwlPost.tsx    client: contact form
src/lib/content.ts            ALL personal content, edit this to change text
src/lib/owlery.ts             storage: saveLetter() / readLetters()
Decision.md                   why each decision was made (decision log)
flow.md                       how execution moves between files
```

## 5. What's built (feature list)

- [x] Hero ("Lumos"): name, title, tagline, two call-to-action buttons
- [x] Sticky blurred navbar with initials + section links
- [x] About: bio paragraphs, location, email, socials, résumé link
- [x] Spellbook: skills grouped by category
- [x] Artifacts: project cards with tags, code and live links
- [x] Chronicles: education/experience timeline
- [x] Owl Post: contact form → `POST /api/owl-post` with client + server validation and a honeypot spam trap
- [x] Owner endpoint `GET /api/owl-post` protected by `Authorization: Bearer $OWLERY_KEY`
- [x] Effects: deterministic rising sparks, cursor glow, fade-in on scroll, `prefers-reduced-motion` support
- [x] Docs: CLAUDE.md, Decision.md, flow.md

## 6. Key decisions (summary, full reasoning in Decision.md)

- Next.js chosen because the site must be full-stack in a single deploy (D-001).
- Wizard theme uses generic motifs only, with no franchise names, logos or fonts (D-003).
- All text lives in `content.ts`; components only render (D-005).
- Server Components by default; `"use client"` only for Effects and OwlPost (D-006).
- Honeypot instead of CAPTCHA; bearer key for reading messages (D-013, D-014).
- JSON-file storage is **dev only**, so swap `owlery.ts` for a database before deploying (D-015).

## 7. In progress / next up

1. **Real content:** waiting on the owner's details (name, education, skills, projects, experience, links, résumé, photo) to replace the placeholders in `content.ts`.
2. **"Wizard's Trunk" redesign** (D-018), inspired by minhngo.space's open-the-box interaction: a top-down wizard desk with a leather trunk, wax seal to open, and objects inside that open sections (ID card → About, spellbook → Skills, map → Projects, scroll → Chronicles, sealed letter → Contact, crystal ball → Résumé/links). Photo as a sticker portrait. Plain scrolling fallback for mobile and reduced motion.
3. **Database** for contact messages before deploying (replace `owlery.ts`).
4. **Deploy** to Vercel.
5. Optional: admin page to read messages, rate limiting, OG image, favicon.

## 8. Known limitations

- Contact storage writes to the local filesystem, so it **won't work on Vercel** until a DB is added.
- No auto-updating year in the footer (blocked by `cacheComponents`; see D-010).
- All content is placeholder.

## 9. Working rules (for Claude and anyone editing)

1. **After every feature or meaningful change:**
   - Update this file (sections 5, 7, 8 and the "Last updated" line).
   - Add an entry to **Decision.md** for every meaningful decision: what was decided, why, and which trade-off was accepted.
   - Update **flow.md** if files, routes, components or call order changed.
2. Before pushing: `npm run build` and `npx eslint src` must pass.
3. Commit and push to `origin/main` after each change, so the Desktop folder and GitHub stay in sync.
4. Never commit secrets (`.env*` except `.env.example`) or `data/`.
5. Keep personal content in `src/lib/content.ts`, not hard-coded in components.
