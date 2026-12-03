# Orbital Cinema — Odyssey 01

Orbital Cinema is a scroll-driven space explorer built as a cinematic journey through ten animated scenes: Earth orbit, rocket launch, leaving Earth, Moon pass, Mars, asteroid belt, Saturn, Milky Way, deep space, and a black hole.

## Run locally

Requirements: Node.js and npm (or another npm-compatible package manager).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The project also provides:

```bash
npm run build
npm run preview
```

`npm run build` runs `build.mjs`, which validates that the deployment entry file `client/index.html` exists and reports that the static build is ready. The project currently uses the checked-in `pnpm-lock.yaml` as its package-manager lockfile.

## Controls

- Scroll or swipe vertically to move through the journey.
- On desktop, use the Mission Index buttons to jump to any of the ten scenes.
- On mobile, use the full-width Mission Index selector; it is generated from the same scene data and stays synchronized with scrolling.
- Use the Audio toggle to enable or disable the procedural ambient audio.
- Press `ArrowRight` or `ArrowLeft` to move to the next or previous scene.
- Press `R` to recenter the pointer-parallax view.
- Reduced-motion preferences disable animated transitions and motion effects where supported.

## Tech stack

- Vanilla JavaScript and HTML
- 2D Canvas rendering with procedural starfields, planets, scene effects, and crossfades
- CSS for the responsive HUD, typography, layout, and visual effects
- Web Audio API for the optional ambient audio
- A dependency-free Node.js static development server

## Key files

- `client/index.html` — browser document shell and active module entry.
- `client/src/main.js` — scene data, DOM layout, navigation, Canvas animation loop, telemetry, audio, and controls.
- `client/src/planet.js` — procedural planet textures and planet rendering.
- `client/src/index.css` — desktop/mobile layout, HUD styling, responsive rules, and motion preferences.
- `dev-server.mjs` — local static server on port 3000.
- `build.mjs` — build readiness check for `client/index.html`.
- `client/space-icon.png` — site icon used by the browser document.

Deployed with Vercel.
