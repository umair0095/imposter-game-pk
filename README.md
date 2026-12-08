# Imposter PK

A pass-and-play desi imposter party game for 3–15 players on one phone. Built as an
installable, offline-first PWA (React + Vite + TypeScript).

Everyone secretly sees the same secret word except the imposter(s); players give
one-word clues in turn, debate, then vote. If the imposter is caught they get one
guess at the word to steal the win. No accounts, no network, all state on-device.

## Run

```bash
npm install
npm run dev        # dev server on http://localhost:5173
```

- `/` — marketing landing page
- `/play` — the game (single-page state machine)

## Build

```bash
npm run build      # type-checks, bundles, generates the PWA service worker + manifest
npm run preview    # serve the production build
```

## Icons

App icons are generated from `scripts/icon-source.svg`:

```bash
npm run gen-icons  # writes public/pwa-*.png + apple-touch-icon.png (uses sharp)
```

## Structure

- `src/store.ts` — Zustand store: all game state, the round engine, scoring, and
  localStorage persistence (key `imposter-pk-v1`). This is the single source of truth.
- `src/data/packs.ts` — the ten bundled word packs + the avatar color cycle.
- `src/screens/` — one component per screen (the 17-screen game loop).
- `src/landing/` — the marketing landing page.
- `src/theme.ts` — design tokens (colors, gradient field, fonts) for the app.
- `src/components/` — Header, Footer, Toggle.

## Design fidelity & scope

- Visual style: colors, hard-offset shadows, Fredoka/Nunito
  typography, bilingual Urdu-English copy, and the exact game/scoring rules.
- Fonts are self-hosted via `@fontsource` so the app works fully offline.
- Online/room multiplayer is intentionally **out of scope** (single-device only).

## Deploy notes

Any static host works (Netlify / Vercel / Cloudflare Pages / GitHub Pages). Because
the app uses client-side routing, configure an SPA fallback so every path serves
`index.html` (Vite's dev server already does this).
