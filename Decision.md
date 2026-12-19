# Decision Log

Every meaningful decision made while building this portfolio, with the reasoning and the trade-offs accepted.
Newest entries go at the **bottom**. Each entry: **Decision → Why → Trade-off / alternatives considered**.

---

## D-001 · Framework: Next.js (App Router) + React + TypeScript
*Date: 2026-12-20*

- **Decision:** Build the site with Next.js 16 (App Router), React 19 and TypeScript, scaffolded with `create-next-app`.
- **Why:** You asked for a *full stack* site. Next.js gives the frontend (React pages) and the backend (API route handlers) in **one project, one deploy**, with no separate Express server. Static parts of the page are pre-rendered at build time, so the site loads fast and is good for SEO. TypeScript catches mistakes in `content.ts` (e.g. a missing project field) before they reach the browser.
- **Trade-off:** Heavier than plain HTML/CSS/JS and needs `npm install` + a Node runtime to host. Accepted because a backend was required anyway, and it deploys free on Vercel.
- **Alternatives considered:** Plain HTML + separate Express API (two things to host and keep in sync); Vite + React (no built-in backend); Astro (great for static, weaker story for interactive backend features).

## D-002 · Styling: Tailwind CSS v4 + a small global stylesheet
- **Decision:** Tailwind utility classes for layout and components; `globals.css` only for theme tokens (colours, fonts) and the few animations Tailwind can't express (rising sparks, scroll reveal, gold gradient text).
- **Why:** Tailwind keeps styles next to the markup, so a section can be redesigned without hunting through CSS files. Theme colours are declared once as CSS variables and exposed to Tailwind via `@theme inline` (e.g. `text-gold`, `bg-ink`), so changing the palette is a one-place edit.
- **Trade-off:** Long `className` strings in JSX. Accepted for speed of iteration.

## D-003 · Visual theme: "dark, minimal, wizard" without copyrighted material
- **Decision:** Dark ink background, parchment text, gold accents; wizard vocabulary for section names (Lumos, Spellbook, Artifacts, Chronicles, Owl Post, Nox). No Harry Potter logos, characters, crests, house names or the franchise's typeface.
- **Why:** You asked for a Harry Potter feel. Generic wizard motifs deliver the mood while keeping a public site safe from trademark/copyright problems.
- **Trade-off:** Less literal than using the real franchise assets. Accepted, since this site is public and tied to your name.

## D-004 · Fonts: Cinzel (headings) + Inter (body) via `next/font/google`
- **Why:** Cinzel is a classical engraved serif, which feels magical without being a novelty font. Inter is highly readable for body text. `next/font` self-hosts the fonts at build time, so there are **no requests to Google at runtime**, no layout shift, and better privacy for visitors.
- **Trade-off:** Two font families add some weight. Accepted; only Latin subsets are loaded.

## D-005 · All personal content in one file: `src/lib/content.ts`
- **Decision:** Name, tagline, about, skills, projects and timeline are typed data in one file; components only render it.
- **Why:** Updating the portfolio (new project, new internship) means editing data, not JSX. Types make a typo a build error rather than a broken section.
- **Trade-off:** Not editable from a web dashboard (no CMS). Accepted, since you're a developer and Git is your CMS. A CMS can be added later without touching components.

## D-006 · Page is a Server Component; only interactive pieces are Client Components
- **Decision:** `page.tsx` and `layout.tsx` are Server Components. Only `Effects.tsx` (cursor glow, scroll reveals) and `OwlPost.tsx` (form state) use `"use client"`.
- **Why:** Server Components send **zero JavaScript** for static content, so most of the page is plain HTML. JavaScript is shipped only where interaction is needed.
- **Trade-off:** You must remember which side a component runs on (no hooks in server components). Accepted for performance.

## D-007 · Sparks use deterministic pseudo-random values, rounded
- **Decision:** Spark positions and timings come from a fixed `Math.sin`-based hash of the index, rounded, instead of `Math.random()`.
- **Why:** The server and browser must render identical HTML ("hydration"). `Math.random()` gave different values on each side, and the first fix (generating them in `useEffect` + `setState`) was flagged by the React lint rules. Unrounded floats also mismatched because the browser re-serialises long decimals in inline styles. Fixed, rounded values match exactly.
- **Trade-off:** Sparks sit in the same places on every visit. Invisible in practice.

## D-008 · Scroll reveals with `IntersectionObserver` + CSS, no animation library
- **Why:** A few lines of code instead of a dependency like Framer Motion (~50 KB). Each element is unobserved after it appears, so it costs nothing afterwards.
- **Trade-off:** Fewer animation options. Acceptable for a minimal design; can be revisited for the "wizard trunk" redesign.

## D-009 · Accessibility: respect `prefers-reduced-motion`
- **Why:** Some visitors get motion sickness or disable animations. With that OS setting on, sparks are hidden and reveals/smooth-scroll are switched off.

## D-010 · No copyright year in the footer
- **Decision:** Footer shows `© Your Name` without `new Date().getFullYear()`.
- **Why:** The project uses `cacheComponents: true` (Next.js 16 default from the scaffold), which refuses to pre-render a page that reads the current time without a Suspense boundary. The year isn't worth making the whole page dynamic.
- **Trade-off:** No auto-updating year. Can be added later as a small client component if wanted.

## D-011 · Contact backend: Next.js Route Handler at `/api/owl-post`
- **Decision:** One route file with `POST` (visitor sends a message) and `GET` (you read messages).
- **Why:** Keeps the backend in the same codebase and deploy as the frontend; it runs as a serverless function on Vercel.
- **Trade-off:** Not a standalone API server. Fine at portfolio scale.

## D-012 · Validation on both client and server
- **Why:** The browser checks (`required`, `type="email"`, `maxLength`) give instant feedback; the server re-validates everything because anyone can call the API directly, bypassing the form. Length limits stop someone filling storage with huge payloads.

## D-013 · Spam protection with a honeypot field, not a CAPTCHA
- **Decision:** A hidden `website` input. Humans never see it; bots fill it. If it's filled, the API replies "ok" but stores nothing.
- **Why:** Zero friction for real visitors, no third-party script, and it stops most basic bots. Replying "ok" means bots don't learn they were caught.
- **Trade-off:** Won't stop targeted or smart bots. Upgrade path: rate limiting or Cloudflare Turnstile/Vercel BotID if spam appears.

## D-014 · Reading messages protected by a bearer key (`OWLERY_KEY`)
- **Decision:** `GET /api/owl-post` requires `Authorization: Bearer <OWLERY_KEY>` from `.env.local`. With no key set, it always returns 401.
- **Why:** Simple and safe by default, since it fails closed. Sent as a header, not a URL query, so the key doesn't end up in logs or browser history.
- **Trade-off:** No login UI for reading messages yet. Planned as a future admin page.

## D-015 · Storage behind a tiny interface (`owlery.ts`), JSON file for local dev
- **Decision:** The rest of the app only calls `saveLetter()` / `readLetters()`. Locally they read and write `data/owl-post.json`.
- **Why:** Works instantly with no account or database setup. Because storage is isolated in one file, switching to a real database later changes only that file.
- **Trade-off (important):** **Does not work on Vercel**, whose filesystem is read-only and not shared between function instances. A real database must replace it **before deploying**. `data/` is git-ignored so private messages never get committed.

## D-016 · Repository layout: project files at the repo root
- **Decision:** Moved the app out of a `portfolio/` subfolder so `package.json` sits at the root of `MyPortfolioWebsite`.
- **Why:** Hosts like Vercel and anyone cloning the repo expect the app at the root; no "root directory" setting needed.

## D-017 · Git: `main` branch, push to GitHub after each change
- **Decision:** Renamed the default branch from `master` to `main`; local folder `Desktop\MyPortfolioWebsite` tracks `origin/main`.
- **Why:** `main` is GitHub's default. Pushing after each change keeps the Desktop copy and GitHub identical, as you asked.
- **Ignored from Git:** `node_modules`, `.next`, `.env*` (except `.env.example`), `/data`, `/.claude`. Secrets and private messages never reach GitHub.

## D-018 · Next redesign direction: "Wizard's Trunk" (planned, not built)
- **Decision:** Take inspiration from minhngo.space's interaction (a closed box on a desk → "press to open" → objects inside open sections) and reinterpret it as a wizard's trunk: wax seal to open; ID card = About, spellbook = Skills, map = Projects, scroll = Chronicles, sealed letter = Contact, crystal ball = Résumé/links.
- **Why:** You asked for "the best and the rarest". An interactive object-based layout is memorable, and the wizard version is original rather than a copy of the reference site's look.
- **Trade-off:** More complex than a scrolling page, and harder on phones. A plain scrolling fallback is planned for mobile and reduced-motion users.
