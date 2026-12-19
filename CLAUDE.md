@AGENTS.md

# MyPortfolioWebsite: Project Guide

> Read this first. It describes what the project is, how it's built, what's been decided and what's done.
> **Update it after every feature** (see "Working rules" at the bottom).

_Last updated: 2026-12-20 (v2: Wizard's Trunk redesign with real data)_

---

## 1. What the project is

The personal **full-stack portfolio website** of **Abhishek Goswami**, a B.Tech CSE (AI & ML) student at GLA University, Mathura. The look is **dark, clean, minimal and modern with a wizard (Harry-Potter-inspired, non-copyrighted) theme**.

**Concept, "The Wizard's Trunk"** (inspired by minhngo.space's open-the-box interaction): a top-down wizard's desk with a leather trunk. The lid carries the title, a die-cut photo sticker and a wax seal. Tapping opens it, and each object inside opens a panel: ID card → About, Map → Projects, Crystal ball → Links, Spellbook → Skills, Scroll → Journey, Photographs → Hackathons, Sealed letter → Contact.

- **Repo:** https://github.com/abhishekgoswami0720/MyPortfolioWebsite (branch `main`)
- **Local folder:** `C:\Users\abhis\Desktop\MyPortfolioWebsite` (tracks `origin/main`)
- **Status:** v2 (trunk) built and working locally with real data; some placeholders remain (marked `TODO` in `content.ts`). Not deployed yet.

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
src/app/page.tsx              home: desk + nav + props; defines trunk `items` and `panels`
src/app/globals.css           colours (--ink, --parchment, --gold…), desk/trunk/lid/panel styles
src/components/trunk/Trunk.tsx  client: lid open/close, URL hash ↔ open panel, dialog a11y
src/components/trunk/Lid.tsx    closed lid (leather, brass, stickers, wax seal)
src/components/trunk/Art.tsx    SVG objects + desk props
src/components/trunk/Panels.tsx content of each panel
public/me-sticker.png, me-face.jpg  photo (background removed locally)
src/app/api/owl-post/route.ts POST = save contact message, GET = list (needs OWLERY_KEY)
src/components/Effects.tsx    client: sparks, cursor glow
src/components/OwlPost.tsx    client: contact form
src/lib/content.ts            ALL personal content, edit this to change text
src/lib/owlery.ts             storage: saveLetter() / readLetters()
Decision.md                   why each decision was made (decision log)
flow.md                       how execution moves between files
```

## 5. What's built (feature list)

**v2: Wizard's Trunk (current)**
- [x] Desk scene: wood background, candle with flickering glow, inkwell + quill, books, ticking pocket watch (≥1024 px)
- [x] Closed lid: leather, brass corners, straps, "Abhishek Goswami's Portfolio" foil title, photo sticker, AI/ML, Let's Cook and "Handle with care" stickers, glowing wax seal + "Tap the seal to open"
- [x] Lid opening animation; objects fade in one by one
- [x] 7 objects → 7 panels (About, Projects, Find me, Skills, Journey, Hackathons, Contact) with ← → navigation
- [x] Deep links (`/#projects`), Back button closes panels, Esc / ✕ / backdrop close, focus handling, inert hidden areas
- [x] Real data: name, study, location, email, 5 projects (InReal, FairView, OPD Saathi, Jaanch, VerboX), skills from those repos, Let's Cook, Decode Labs internship, STAR Club, Fiverr freelancing, AZ-900 + AWS GenAI certificates, 6 social links
- [x] Hackathon photo wall (6 polaroids, photo slots)
- [x] Mobile layout (2-column objects, compact lid) and reduced-motion support
- [x] Owl Post contact form → `POST /api/owl-post` (validation + honeypot); owner `GET` with `OWLERY_KEY`

**v1 (replaced):** single scrolling page with Hero / About / Spellbook / Artifacts / Chronicles / Owl Post sections.

**Docs:** CLAUDE.md, Decision.md (D-001 → D-028), flow.md

## 6. Key decisions (summary, full reasoning in Decision.md)

- Next.js chosen because the site must be full-stack in a single deploy (D-001).
- Wizard theme uses generic motifs only, with no franchise names, logos or fonts (D-003).
- All text lives in `content.ts`; components only render (D-005).
- Server Components by default; `"use client"` only for Trunk, Effects and OwlPost (D-006, D-022).
- Honeypot instead of CAPTCHA; bearer key for reading messages (D-013, D-014).
- JSON-file storage is **dev only**, so swap `owlery.ts` for a database before deploying (D-015).
- Wizard's Trunk interaction; objects are hand-drawn SVG (D-019, D-020).
- Open panel lives in the URL hash for deep links and Back support (D-021).
- Only `Trunk`, `Effects` and `OwlPost` ship JS; panels are server-rendered and all in the HTML for SEO (D-022).
- Photo background removed locally, never uploaded (D-024).

## 7. In progress / next up

1. **Fill placeholders** (search `TODO` in `src/lib/content.ts`): one-line title (owner wants to discuss), About paragraphs, dates for Let's Cook / Decode Labs / STAR Club / Fiverr, what was done at Decode Labs, names and photos for hackathons 3–6 (photos go in `public/hackathons/`), confirm education years (assumed 2025–2029), optional résumé PDF.
2. **Database** for contact messages before deploying (replace `owlery.ts`).
3. **Deploy** to Vercel.
4. Optional: live demo links for projects, admin page to read messages, rate limiting, OG image + favicon, full focus trap in panels.

## 8. Known limitations

- Contact storage writes to the local filesystem, so it **won't work on Vercel** until a DB is added.
- Anything reading time or randomness at render needs `<Suspense>` or `"use cache"` because of `cacheComponents` (D-010).
- Some content is still placeholder (see section 7).
- Panel focus isn't fully trapped: Tab can move behind an open panel (D-023).

## 9. Working rules (for Claude and anyone editing)

1. **After every feature or meaningful change:**
   - Update this file (sections 5, 7, 8 and the "Last updated" line).
   - Add an entry to **Decision.md** for every meaningful decision: what was decided, why, and which trade-off was accepted.
   - Update **flow.md** if files, routes, components or call order changed.
2. Before pushing: `npm run build` and `npx eslint src` must pass.
3. Commit and push to `origin/main` after each change, so the Desktop folder and GitHub stay in sync.
4. Never commit secrets (`.env*` except `.env.example`) or `data/`.
5. Keep personal content in `src/lib/content.ts`, not hard-coded in components.
