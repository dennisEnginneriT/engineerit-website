# EngineeriT — website

The EngineeriT site — data solutions and data engineering for everyone (estd. 2022,
Sofia) — presented as a set of hand-marked engineering drawings. Built with React,
TypeScript and Vite.

## Design concept — "Working Drawings"

Every page is a stack of drawing sheets. Each sheet slides over the last as you scroll,
with a binder tab poking out of its top edge and an engineering title block in the corner.

- **The logo leads.** The hero presents the EngineeriT mark as "Fig. 00" of the
  drawing set — it draws itself in, with a dimension line, the master's caption lines
  and margin notes around it, never on it. The header wordmark stays hidden while the
  big mark is on screen; the closing sheet signs off with a giant cropped wordmark.
- **Precision:** Outfit (a geometric sans close to the logo's Century Gothic) for
  display and body, JetBrains Mono for technical labels, blueprint grids, title blocks.
- **Personality:** Permanent Marker headlines, Caveat pen annotations, hand-drawn SVG
  strokes that ink themselves in, stickers, tape, crossed-out jargon.
- **Palette:** ink `#1e1e1e` (from the logo master), paper `#f2ede1`, cobalt `#2b3bff`,
  lime `#d4ff3a`, orange `#ff5b14` (accent). Lime is never used as text on paper;
  orange only carries ink text or decoration (contrast).

## The logo

The mark was traced from the 2000×2000 PNG master into vector paths and checked
against it pixel by pixel (mean difference < 0.2/255); the tiny "iT" letters were
rebuilt from measured rectangles so they stay crisp at any size.

- `src/brand/logo.ts` — path data used by `src/components/Logo.tsx`
  (`LogoLockup`, `Wordmark`, `LogoBadge`). They use `currentColor`, and the badge
  letters are knocked out, so the mark works on any background.
- `public/brand/` — standalone SVGs: the full lockup with captions, the square mark,
  the wordmark and the badge (also served at `/brand/…`).
- `public/favicon.svg` — the iT badge.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npx playwright test` | Run the E2E tests (desktop and mobile viewports) |

Playwright needs a browser: run `npx playwright install chromium` once.

## Editing content

All copy lives in **`src/content.ts`**: services, process steps, house rules, ticker,
client list, contact address and launch date. Most of it is placeholder copy written
for the redesign. Review it before publishing, in particular:

- `site.email` (`hello@engineerit.tech`) is a placeholder. Confirm the mailbox exists.
- Services, tech stacks and process descriptions should match what you actually offer.

The "notify me" form is **front-end only** (as before): it confirms on screen but does
not send or store the address. Connect a mailing-list provider before relying on it.

## Project structure

```
├── public/
│   ├── brand/            # EngineeriT logo SVGs (traced from the master)
│   ├── fonts/            # Self-hosted WOFF2 (latin subset, SIL OFL — see fonts/README.md)
│   ├── logos/            # Client logos
│   ├── favicon.svg
│   └── CNAME             # Custom domain for GitHub Pages
├── src/
│   ├── main.tsx          # Router (/, /clients, 404)
│   ├── App.tsx           # Shell: header, menu, cursor, grain, scroll manager
│   ├── content.ts        # All site copy
│   ├── brand/logo.ts     # Logo path data
│   ├── pages/            # Home, Clients, NotFound
│   ├── sections/         # Home page sheets (Hero, Manifesto, Services, Process, …)
│   ├── components/       # Sheet, Header, Menu, Cursor, Scribbles, Doodle, Marquee, …
│   ├── hooks/            # Reveal observer, sticky stacking, scroll progress, parallax, countdown
│   └── styles/global.css # Design tokens, fonts, textures, motion vocabulary
├── tests/site.spec.ts    # Playwright E2E tests
└── vite.config.ts        # Emits static-hosting fallbacks (see Deployment)
```

## How the effects work

- **Reveals:** one shared `IntersectionObserver` (`useReveal`) adds `data-inview`;
  CSS does the rest (`.reveal`, `.wipe`, `.rise`, `.slap`, `.draw`, `.hl`, `.strike`).
- **Hand-drawn strokes:** SVG paths use `pathLength="1"`, so one dash-offset rule
  animates any of them.
- **Stacked sheets:** `position: sticky` with a computed negative `top` for sheets
  taller than the viewport (`useStickyStack`). If keyboard focus lands on a control
  covered by the next sheet, the page scrolls it back into view.
- **Smooth motion without scroll-jacking:** native scrolling is kept (find-in-page,
  keyboard and screen readers work); parallax and the process line are eased in
  `requestAnimationFrame`.
- **Reduced motion:** `prefers-reduced-motion` shows final states immediately and
  disables the cursor, parallax, marquees and grain animation.

No animation or UI libraries are used. The only runtime dependencies are React and
React Router.

## Deployment

Every push to `master` runs `.github/workflows/deploy.yml`: it type-checks and builds
the site, then publishes `dist/` to GitHub Pages with GitHub's official Pages actions.
You can also re-run it by hand from the **Actions** tab ("Run workflow").

One-time setup:

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Custom domain:** `engineerit.tech`; tick **Enforce HTTPS** once GitHub has issued
   the certificate.
3. **DNS** (Cloudflare), every record set to **DNS only** (grey cloud) so GitHub can
   issue the HTTPS certificate:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `dennisenginnerit.github.io` |

GitHub Pages has no server-side routing, so the build also emits `clients.html` and
`clients/index.html` (so `/clients` is a real, indexable page) and `404.html` (so
unknown URLs still load the app and show the custom 404 page). If you add a route,
add it to `STATIC_ROUTES` in `vite.config.ts`.

## Licence

All rights reserved. Fonts are used under the SIL Open Font License 1.1.
