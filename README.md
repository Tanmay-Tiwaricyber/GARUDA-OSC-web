# Garuda Club — MIPS Kanpur

Dark Hack Club-inspired website for **Garuda Club**, the student-run open source and hackathon community at **Maharana Institute of Professional Studies (MIPS), Kanpur**, co-founded by **Tanmay Tiwari** and **Aditya Verma**.

## Highlights

- **Bulletproof Triple-Redundant Styling (`v9`)**: Styles are synchronized in `src/styles.css` and `public/styles.css`, imported in `src/main.jsx`, linked via `/styles.css?v=9`, and embedded inline in `index.html` (`#garuda-critical-css`) so styles never fail to load in live previews or static builds.
- **Hand-Drawn Transparent Raster Illustrations (`public/images/illustrations/`)**:
  - `hero-sprue.webp`: Diagonal red ink electronics sprue-kit illustration across the hero bottom (`0` SVGs in `.hero`) and subtle blueprint texture in plum-shaded sections.
  - `loop-climber.webp`: Hand-painted white & crimson loop-de-loop ribbon with coding ghost buddy and scarfed Garuda bird straddling scalloped section dividers.
  - `buddy-road.webp`: Full-bleed sweeping crimson road with coding ghost buddy and perched Garuda eagle.
  - `wings-builders.webp`: Garuda high-fiving ghost buddy with laptop, rocket, and soldering iron for the Wings & Join sections.
  - `flock-campfire.webp`: Late-night 2 AM hackathon squad gathered around a glowing red laptop for The Flock section.
  - `footer-scene.webp`: Dedicated footer illustration of Garuda coding at a retro CRT computer with a ghost buddy, moon, stars, and paper airplanes.
  - `garuda-fly.webp`, `terminal.webp`, `ghost.webp`: Skateboard Garuda mascot, retro CRT terminal, and ghost buddy accents.
- **Hack Club Gradients & Double-Scalloped Wave Dividers**: Rich charcoal, deep plum, berry, and wine-crimson atmospheric gradients connected by repeating sinusoidal double-outlined wave seams (`src/section-divider.jsx`).
- **Interactive Features**: Draggable programming-language stickers (mouse, touch, keyboard arrows, `Home`/double-click/reset button), wing & FAQ accordions, email prefill, and local SVG flight-pass generator (`garuda-flight-pass.svg` — stored locally on the user's device; no backend submission).

## Scripts

```bash
npm run dev
npm run build
npm run preview
```
