# Centre of Excellence — Digital Inauguration

Digital inauguration page for **Centre of Excellence — Government Polytechnic Kolhapur** (*Digitalization Through Simulation*), built with React, Vite, Framer Motion, Lucide icons, `cobe`, and `canvas-confetti`.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Change the destination website
Open `src/App.jsx` and update `TARGET_URL`. The current value is:
`http://187.126.120.211:8082/`

## Interaction
- **Desktop**: Sweep the scissor cursor across the ceremonial ribbon.
- **Touch devices**: Tap the ribbon.
- **Keyboard / Fallback**: Activate the ribbon via `Enter`/`Space` or click **CUT RIBBON & LAUNCH**.
- Upon cutting, the confirmation modal opens and redirects automatically after 3 seconds (with an immediate portal link).

Google Fonts (`Inter`, `Space Grotesk`, `JetBrains Mono`) are loaded at runtime; if the event venue has no internet, replace those `<link>` tags in `index.html` with locally hosted font files.
