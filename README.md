# 100Widgets website

The product site for 100Widgets (Android widgets and wallpapers). Next.js (App Router) +
Tailwind + GSAP, exported as static files for Cloudflare Pages or any static host. It uses the V2
app's look: near-black, lime accent, Manrope and Doto.

Repo: https://github.com/MayankMankar1/100Widgets-site. On the dev machine it lives at
`100Widgets/website/` inside the Android repo, which ignores it.

## Run

```bash
npm install        # once; ~420 MB in node_modules
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serves out/ on http://127.0.0.1:3001 (Python's built-in server)
```

`dev` and `build` first run `scripts/sync-from-app.mjs`, which refreshes the site's copies of the
app's content when the Android repo is next door (`../app-v2`'s widget and wallpaper lists,
`../design/motion-widgets`, `../app/.../drawable-nodpi`).
Anywhere else (a fresh clone, Cloudflare) it keeps the committed copies.

Dev laptop notes: C: is nearly full, so keep npm's cache and `TEMP`/`TMP` on E: (a local,
uncommitted `.npmrc` sets `cache=E:\npm-cache`). Next.js telemetry is off
(`npx next telemetry disable`). Don't run `next dev` and `next build` at the same time: 14 GB of
RAM isn't enough for both.

## Deploy (Cloudflare Pages, when the domain is ready)

Build command `npm run build`, output directory `out`, Node 20 or newer. No server, no secrets.

## Where things are

| Path | What |
|---|---|
| `src/content/site.ts` | All copy and links (Play URL, nav, section text). `playUrl` empty = the Play button shows "Soon" and isn't a link |
| `src/lib/catalog.ts` | Reads the catalogue at build time: `data/motion-widgets/` (in the V2 home's order: one wide, four small, categories in turn), keeping only what `data/app.json` lists. The site's numbers come from here, so it never claims more than the app has |
| `src/lib/onBlack.ts` | Puts each widget on black with the app's rule (`tools/v2/make_black_svgs.py` in the Android repo), applied to the live HTML and CSS |
| `src/app/globals.css` | Design tokens (`@theme`), widget font faces, entrance states, hero mask, widget grid, font demo |
| `src/components/` | `Nav`, `Hero`, `WidgetGallery` (categories, search, Flip moves, "Show all"), `WidgetCard`, `LiveWidget` (scales a widget's HTML to its box, pauses off screen), `Customize` (phone mockup, stage, controls), `ui.tsx` (Wordmark, Button, PlayButton, Eyebrow) |
| `src/lib/gsap.ts` | Registers GSAP, Flip and ScrollTrigger once; `MOTION_OK` gates every animation |
| `data/app.json` | What the V2 app ships today: widget numbers and wallpaper ids (30 and 19 on 2026-12-28). Written by the sync script; commit it when it changes |
| `data/motion-widgets/` | Copy of all 50 motion designs' `widgets.json`, `markup.html` and `style.css`; the ones not in `app.json` aren't shown |
| `public/wallpapers/` | Copy of the app's wallpaper thumbnails (540×1200) |
| `public/hero/` | The hero artwork (owner's, AI-generated) at 2000 and 1280 wide, plus a crop around the phone for small screens |

## Rules this site keeps

- Motion runs only under `prefers-reduced-motion: no-preference`; nothing is pinned or hijacks the
  scroll. Content is visible without JS.
- Live widgets pause off screen and for reduced motion.
- Widgets are shown on black, as V2 shows them; light-background designs get light ink.
- Filtering finishes any running move before starting the next (`Flip.killFlipsOf`), so fast
  typing in search never leaves a card half-placed.
- Customize shows what the app does today (size, background) and marks the rest "Soon" (color,
  font). Color is a hue shift of the widget; the font demo is tuned for Battery's "64%".

## Fonts

All self-hosted, Latin subsets, SIL Open Font License 1.1 (no Reserved Font Names). Copyright
lines and the licence text: `public/fonts/LICENSE.txt`.

- Manrope, Doto (the site's own type, `src/fonts/`) and Bricolage Grotesque: subset to WOFF with
  fontTools from the V2 app's fonts.
- DM Mono (400, 500), Instrument Serif (regular, italic), Inter (variable) and Unbounded
  (variable): the Latin WOFF2 files from Google Fonts, downloaded once (2026-12-10). Visitors never
  contact Google.
