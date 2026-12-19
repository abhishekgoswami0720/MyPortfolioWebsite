# Code Flow

How execution moves through the files: what runs first, in what order, and which function calls which.
Keep this in sync whenever a file, route or component is added, removed or rewired.

_Last updated: 2026-12-20 (v2: Wizard's Trunk)_

---

## 1. File map

```
next.config.ts                     Next.js config (cacheComponents, Tailwind loader)
public/
├─ me-sticker.png                  die-cut photo sticker (lid + About panel)
└─ me-face.jpg                     face crop (ID card)
src/
├─ app/
│  ├─ layout.tsx                   ROOT LAYOUT: <html>/<body>, fonts, metadata, globals.css
│  ├─ globals.css                  theme tokens; desk, trunk, lid, seal, panel styles + animations
│  ├─ page.tsx                     HOME "/" (Server): desk, nav, props; defines `items` + `panels`; renders <Trunk>
│  └─ api/owl-post/route.ts        BACKEND: POST (send message) + GET (read messages)
├─ components/
│  ├─ Effects.tsx                  Client: sparks + cursor glow
│  ├─ OwlPost.tsx                  Client: contact form → /api/owl-post
│  └─ trunk/
│     ├─ Trunk.tsx                 Client: open/close lid, hash ↔ active panel, dialog behaviour
│     ├─ Lid.tsx                   Server: closed lid (leather, stickers, wax seal)
│     ├─ Art.tsx                   Server: SVG objects (ID card, map, spellbook…) + desk props
│     └─ Panels.tsx                Server: content of each panel (About, Projects, …)
└─ lib/
   ├─ content.ts                   DATA: all personal content
   └─ owlery.ts                    STORAGE: saveLetter() / readLetters()
data/owl-post.json                 created at runtime (git-ignored)
```

## 2. Entry points

There is no `main()`. Next.js routes by folder structure:

| Request | Entry | Runs where |
|---|---|---|
| `GET /` | `layout.tsx` → `page.tsx` | Server (pre-rendered at build) → hydrated in browser |
| `POST /api/owl-post` | `route.ts` → `POST()` | Server function |
| `GET /api/owl-post` | `route.ts` → `GET()` | Server function |

`npm run dev` (dev server) · `npm run build` (pre-renders `/`, bundles the API) · `npm start` (serves the build).

## 3. Page render flow: visiting `/`

### 3a. On the server (build time)

```
RootLayout (layout.tsx)
 ├─ Cinzel(), Inter()  → self-hosted fonts, CSS variables
 ├─ metadata from content.ts → profile
 └─ <body>{children}
      └─ Home (page.tsx)
          ├─ builds `items` (7 objects: key, label, object name, grid cell, art from Art.tsx)
          ├─ builds `panels` (key → title, subtitle, body from Panels.tsx)
          │     each Panel reads content.ts (profile, about, skills, projects, experience, education,
          │     certificates, hackathons, links); ContactPanel embeds <OwlPost/> (client)
          ├─ <Effects/>                       client island (sparks HTML rendered on server)
          ├─ <header> nav: #about · #projects · #contact
          ├─ desk props (CandleArt, InkwellArt, BooksArt, WatchArt), only shown ≥1024px
          └─ <Trunk lid={<Lid/>} items={items} panels={panels}/>   client island
                server renders: closed trunk (lid on top), the inside grid, and ALL 7 panels with `hidden`
```
Result: static HTML with every panel's text in it, plus JS only for Trunk, Effects and OwlPost.

### 3b. In the browser

```
1. HTML + CSS shown: closed trunk with lid
2. React hydrates the client islands (Trunk, Effects, OwlPost)
3. Trunk:
   hash = useSyncExternalStore(subscribe → "hashchange", getHash → location.hash, server → "")
   active = hash if it names a panel, else null
   isOpen = opened (state) || active !== null
   → if the page was loaded with /#projects, the trunk renders open with the Projects panel shown
4. Effects.useEffect: listens to pointermove → move() paints the cursor glow
5. CSS animates sparks, candle flame, seal glow, watch hand (no JS)
```

## 4. Trunk interaction flow (Trunk.tsx)

```
Click lid / seal ─────────► setOpened(true)
                             → .trunk gets class "is-open"
                             → CSS: lid swings up (rotateX) and fades; objects fade in one by one (--i delay)
                             → lid becomes inert, inside becomes interactive

Click an object ──────────► openPanel(key, button)
  or nav link #key           ├─ remembers the button (to return focus later)
                             └─ location.hash = key
                                   → "hashchange" → useSyncExternalStore re-reads → active = key
                                   → that panel's `hidden` is removed, backdrop shown
                                   → useEffect([active]):
                                        add keydown listener (Esc → closePanel)
                                        body overflow hidden (page behind can't scroll)
                                        focus the panel's ✕ button

← / → in panel footer ────► openPanel(prev/next key)   (wraps around the 7 objects)

Esc / ✕ / backdrop click ─► closePanel()
                             ├─ clearHash(): history.pushState(no hash) + dispatch "hashchange"
                             │     → active = null → panel hidden; effect cleanup restores scroll, removes listener
                             └─ focus back to the object that opened it

Browser Back ─────────────► previous hash → active changes accordingly (closes or switches panel)

"Close the trunk" ────────► setOpened(false) + clearHash() if a panel is open → lid swings back
```

## 5. Contact form flow (frontend → backend → storage)

```
Contact panel → <OwlPost/> → user clicks "Send Owl"
 └─ onSubmit(e)
     ├─ e.preventDefault()
     ├─ FormData → { name, email, message, website(honeypot) }
     ├─ setStatus("sending")
     └─ fetch POST /api/owl-post (JSON)
           ▼
        route.ts POST(request)
           ├─ request.json()                 fail → 400
           ├─ honeypot filled?               yes  → 200 ok, store nothing
           ├─ validate name / email / message fail → 400 with message
           └─ saveLetter()  (owlery.ts)
                 ├─ id = crypto.randomUUID(), sentAt = now
                 ├─ readLetters() → fs.readFile + JSON.parse (missing → [])
                 ├─ unshift (newest first) → fs.mkdir(data/) → fs.writeFile
           └─ 201 { ok: true }
           ▼
     ok → form.reset(), status "sent" ("Your owl has taken flight.")
     error → status "error", message shown next to the button
```

## 6. Reading messages (owner only)

```
GET /api/owl-post  with header  Authorization: Bearer <OWLERY_KEY>
 └─ route.ts GET → key missing or wrong → 401 · else readLetters() → 200 { letters }
```

## 7. Who calls whom

| Caller | Calls |
|---|---|
| Next.js router | `RootLayout()` → `Home()`; `POST()` / `GET()` |
| `Home` (page.tsx) | Art components, `Lid`, Panel components, `<Effects/>`, `<Trunk/>` |
| Panel components | read `content.ts`; `ContactPanel` → `<OwlPost/>` |
| `Trunk` | `useSyncExternalStore(subscribe, getHash)`, `openPanel()`, `closePanel()` → `clearHash()` |
| `Effects` | `useEffect` → `move()`; module-level `rand()` builds the `sparks` list |
| `OwlPost` | `onSubmit()` → `fetch("/api/owl-post")` |
| `POST` (route.ts) | `request.json()`, `saveLetter()` |
| `GET` (route.ts) | `readLetters()` |
| `saveLetter` | `readLetters()`, `fs.mkdir`, `fs.writeFile`, `crypto.randomUUID()` |
