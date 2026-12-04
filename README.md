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
- Use **Map** beside the desktop Mission Index or near the mobile selector to open the Destination Map. Its ten connected stops follow journey order; the current stop is highlighted, and Moon, Mars, and Saturn are marked **Explore available**. Select a stop to travel there, or use Close or Escape to return to the same place.
- In Destination Map, choose **Compare Worlds** to compare Earth, Moon, Mars, or Saturn in pairs. Use **Back to Map** to return to the route without changing your journey position.
- On Moon, Mars, or Saturn, choose **Explore Moon**, **Explore Mars**, or **Explore Saturn** below the scene description to open the interactive globe and NASA-sourced facts. Drag horizontally on the globe to rotate it; use the Rotate, +, −, and Reset View buttons to adjust the view. The facts panel scrolls independently. **Continue Journey** or Escape returns to the same scene and scroll position.
- Use the Audio toggle to enable or disable the procedural ambient audio.
- Outside dialogs, press `ArrowRight` or `ArrowLeft` to move to the next or previous scene, or `R` to recenter the pointer-parallax view.
- In Explore Mode, `ArrowLeft` and `ArrowRight` rotate the globe, `+`/`=` and `-` zoom within limits, and `0` resets the view. The Destination Map supports Tab, Enter/Space, and Escape; journey shortcuts are paused while it is open.
- Reduced-motion preferences disable animated transitions and motion effects where supported.

## Tech stack

- Vanilla JavaScript and HTML
- 2D Canvas rendering with procedural starfields, planets, scene effects, and crossfades
- CSS for the responsive HUD, typography, layout, and visual effects
- Web Audio API for the optional ambient audio
- A dependency-free Node.js static development server

## Key files

- `client/index.html` — browser document shell and active module entry.
- `client/src/main.js` — scene data, Mission Index and Destination Map, shared Explore dialog, Canvas animation loop, telemetry, audio, and controls.
- `client/src/planet.js` — cached procedural planet textures and globe rendering with optional explicit rotation for Explore Mode.
- `client/src/index.css` — desktop/mobile layout, HUD, map and Explore dialog styling, and motion preferences.
- `dev-server.mjs` — local static server on port 3000.
- `build.mjs` — build readiness check for `client/index.html`.
- `client/space-icon.png` — site icon used by the browser document.

Deployed with Vercel.
