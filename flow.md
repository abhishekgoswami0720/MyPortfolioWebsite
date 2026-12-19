# Code Flow

How execution moves through the files: what runs first, in what order, and which function calls which.
Keep this in sync whenever a file, route or component is added, removed or rewired.

---

## 1. File map

```
next.config.ts                 Next.js build/runtime config (cacheComponents, Tailwind loader)
src/
├─ app/
│  ├─ layout.tsx               ROOT LAYOUT: <html>/<body>, fonts, metadata, globals.css
│  ├─ globals.css              Theme tokens + spark/reveal animations
│  ├─ page.tsx                 HOME PAGE "/" (Server Component): builds every section
│  └─ api/owl-post/route.ts    BACKEND: POST (send message) + GET (read messages)
├─ components/
│  ├─ Effects.tsx              Client: sparks, cursor glow, scroll-reveal observer
│  └─ OwlPost.tsx              Client: contact form, calls the API
└─ lib/
   ├─ content.ts               DATA: all personal content (profile, skills, projects…)
   └─ owlery.ts                STORAGE: saveLetter() / readLetters()
data/owl-post.json             Created at runtime (git-ignored), stores messages locally
```

## 2. Entry points

There is no `main()`. Next.js is the entry point and routes by folder structure:

| Request | Entry file | Runs where |
|---|---|---|
| `GET /` (page) | `src/app/layout.tsx` → `src/app/page.tsx` | Server (pre-rendered at build), then hydrated in browser |
| `POST /api/owl-post` | `src/app/api/owl-post/route.ts` → `POST()` | Server (Node.js function) |
| `GET /api/owl-post` | `src/app/api/owl-post/route.ts` → `GET()` | Server (Node.js function) |

`npm run dev` → `next dev` (local server on :3000, hot reload).
`npm run build` → `next build` (pre-renders `/` to static HTML, bundles the API route as a function).
`npm start` → `next start` (serves the built output).

## 3. Page render flow: visiting `/`

### 3a. On the server (at build time, since the page is static)

```
next build
 └─ src/app/layout.tsx  RootLayout({ children })
     ├─ Cinzel(), Inter()            ← next/font: downloads & self-hosts fonts, returns CSS variables
     ├─ imports content.ts → profile ← used in `metadata` (tab title, description)
     ├─ imports globals.css          ← Tailwind compiles theme + animations
     └─ renders <html><body>{children}</body></html>
          └─ src/app/page.tsx  Home()
              ├─ imports content.ts → profile, about, skills, projects, timeline
              ├─ computes initials from profile.name
              ├─ <Effects />          ← Client Component: server renders its static HTML (spark <span>s)
              ├─ <header> nav links (#about, #spellbook, …)
              ├─ Hero (profile.name / title / tagline)
              ├─ Section("about")      → about[], profile.location/email/socials/resumeUrl
              ├─ Section("spellbook")  → skills[]  (map → school → spells)
              ├─ Section("artifacts")  → projects[] (map → card)
              ├─ Section("chronicles") → timeline[] (map → list item)
              ├─ Section("owl-post")   → <OwlPost />  ← Client Component: server renders empty form HTML
              └─ <footer>
```
`Section()` is a local helper in `page.tsx` that wraps each block with the numeral, title, subtitle and the `.reveal` class.

Output: one static HTML file + small JS bundles for the two client components.

### 3b. In the browser

```
1. Browser receives HTML + CSS            → page is visible immediately (sections start at opacity 0 via .reveal)
2. React loads JS and hydrates            → attaches to the existing HTML (server & client markup must match)
3. Effects.useEffect() runs once:
     ├─ window.addEventListener("pointermove", move)
     │     move(e) → sets radial-gradient on the glow <div> at the cursor position
     └─ new IntersectionObserver(callback)
           observe(every .reveal element)
           callback → element visible? add class "shown" (CSS fades it in) → unobserve it
4. CSS animation "rise" animates spark <span>s forever (no JS involved)
5. On unmount (navigation away): removeEventListener + io.disconnect()
```

## 4. Contact form flow (frontend → backend → storage)

```
User types and clicks "Send Owl"
 └─ OwlPost.tsx  onSubmit(e)
     ├─ e.preventDefault()                         (stop full-page form submit)
     ├─ new FormData(form) → { name, email, message, website }
     ├─ setStatus({ kind: "sending" })             → button shows "Sending…"
     └─ fetch("POST /api/owl-post", JSON body)
           │
           ▼
        route.ts  POST(request)
           ├─ request.json()            ── fails → 400 "Invalid request."
           ├─ body.website filled?      ── yes  → 200 { ok: true } (honeypot: store nothing)
           ├─ trim name / email / message
           ├─ validate name (1–100)     ── fails → 400
           ├─ validate email (regex, ≤200) ─ fails → 400
           ├─ validate message (10–3000) ── fails → 400
           └─ saveLetter({ name, email, message })
                 │
                 ▼
              owlery.ts  saveLetter(letter)
                 ├─ adds id = crypto.randomUUID(), sentAt = now (ISO)
                 ├─ readLetters()  → fs.readFile(data/owl-post.json) → JSON.parse  (missing file → [])
                 ├─ letters.unshift(saved)            (newest first)
                 ├─ fs.mkdir(data/, recursive)
                 └─ fs.writeFile(data/owl-post.json)
              ◄── returns saved letter
           └─ 201 { ok: true }
           │
           ▼
     back in onSubmit:
       res.ok?  yes → form.reset(), setStatus("sent")  → "Your owl has taken flight." panel
                no  → throw body.error → setStatus("error") → red message next to button
       "Send another" button → setStatus("idle") → form shown again
```

## 5. Reading messages flow (owner only)

```
curl -H "Authorization: Bearer <OWLERY_KEY>" http://localhost:3000/api/owl-post
 └─ route.ts  GET(request)
     ├─ key = process.env.OWLERY_KEY          (from .env.local)
     ├─ no key, or header ≠ "Bearer <key>"  → 401 { error: "Unauthorized" }
     └─ readLetters()  (owlery.ts) → 200 { letters: [...] }
```

## 6. Who calls whom (summary)

| Caller | Calls |
|---|---|
| Next.js router | `RootLayout()` → `Home()`; `POST()` / `GET()` in route.ts |
| `RootLayout` (layout.tsx) | `Cinzel()`, `Inter()`; reads `profile` |
| `Home` (page.tsx) | `Section()`, `<Effects/>`, `<OwlPost/>`; reads all of `content.ts` |
| `Effects` | `useEffect` → `move()`, `IntersectionObserver` callback; module-level `rand()` builds `sparks` |
| `OwlPost` | `onSubmit()` → `fetch("/api/owl-post")`, `setStatus()` |
| `POST` (route.ts) | `request.json()`, `saveLetter()` |
| `GET` (route.ts) | `readLetters()` |
| `saveLetter` (owlery.ts) | `readLetters()`, `fs.mkdir`, `fs.writeFile`, `crypto.randomUUID()` |
| `readLetters` (owlery.ts) | `fs.readFile`, `JSON.parse` |
