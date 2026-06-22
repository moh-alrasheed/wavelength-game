# byalah — static HTML site

A faithful, fully‑interactive **static HTML port** of the *byalah* app
(originally a React/Odoo "MCP webapp" served at
`…dev.odoo.com/byalah`). byalah is an Arabic‑first event‑invitation app —
"where the party lives": create beautiful invitations, RSVP, browse public
gatherings, chat, and more.

Everything runs **client‑side** — no Odoo backend required. Open it from any
static host (or a local server) and all 14 pages work, including auth,
RSVPs and creating events.

## Quick start

```bash
# any static file server works, e.g.:
npx serve byalah
# or
python3 -m http.server -d byalah 8000
```

Then open the printed URL. (Opening `index.html` directly via `file://`
mostly works, but a server is recommended so the font/asset `fetch()`s and
the ES‑module import map resolve cleanly.)

> The page pulls React 19, `motion` (Framer Motion), the Lottie player,
> Google Fonts and Tailwind from public CDNs (via the `<script type="importmap">`
> in `index.html`) — the exact same libraries the original webapp used. An
> internet connection is needed on first load.

## All pages

`#/` Splash · `#/signup` · `#/signin` · `#/otp` · `#/forgot` · `#/home` ·
`#/explore` · `#/calendar` · `#/messages` · `#/create` · `#/profile` ·
`#/settings` · `#/event/:id` · `#/event/:id/settings`

Routing is hash‑based (matching the original), so deep links like
`#/event/2` work on any static host.

## What's faithful vs. mocked

The UI, animations, styles, fonts, i18n (Arabic/English + RTL) and all page
logic are the **original code, unchanged**. Only the server was replaced:

| Original (Odoo) | Static port |
| --- | --- |
| `data_code` (per‑page Python) | re‑implemented in JS in `src/02_runtime.jsx` |
| REST endpoints (`/api/...`) | mock `api` over an embedded snapshot |
| Postgres data | `src/01_data.js` — a real snapshot (events, RSVPs, comments, cities, hosts) |
| `/web/content` & `/web/image` assets | downloaded into `assets/` and URL‑rewritten |
| Phone‑OTP / email auth | **demo auth** — any phone + any 4‑digit code signs you in |
| Gemini/OpenAI cover & copy generation | **stubbed** (returns a template cover / canned Arabic copy; secrets never leave the server) |
| Pintura cover editor | loads from CDN at runtime; its sticker palette is mostly unavailable (assets were removed upstream) |

**Demo identity:** after the OTP step you are signed in as *Layla Al‑Rashid*
(an existing host) so Home/Profile/Calendar are populated. RSVPs, comments
and events you create persist in `localStorage` for the session.

## Project layout

```
byalah/
  index.html            # import map, fonts, Tailwind, mount + boot splash
  styles.css            # generated from src/components/shared.css (font URLs localised)
  dist/app.js           # built bundle (committed — this is the runnable site)
  build.mjs             # assembles src/* and transpiles JSX with esbuild
  src/
    00_imports.js       # library imports (React, motion, lottie)
    01_data.js          # embedded data snapshot (generated, see tools/gen_data.py)
    02_runtime.jsx      # mock backend: api, session, per-page data, asset resolver
    90_app.jsx          # hash router + global state + mount
    components/
      shared.jsx        # all shared components (verbatim from the webapp)
      shared.css        # all shared styles   (verbatim from the webapp)
    pages/*.jsx         # the 14 pages (verbatim component code)
  tools/gen_data.py     # how src/01_data.js was generated from the live data
  assets/               # covers, avatars, template backgrounds, fonts, logo
```

## Rebuilding

```bash
cd byalah && node build.mjs      # regenerates dist/app.js and styles.css
```

The build mirrors how the original platform composed the app: shared
components + every page are concatenated into a **single module scope**
(pages reference shared helpers by bare name), a few `/web/...` asset URLs
are rewritten to `./assets/`, then esbuild transpiles the JSX (library
imports stay external and resolve via the import map).
