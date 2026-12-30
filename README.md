# ProtoDesk — Idea to 3D Prototype

**Live Web Preview:** https://obhanu.github.io/protodesk/

A simple, beginner-friendly desktop app that turns **three plain-English inputs** (`Device`, `Idea`, and `Functions`) into an **interactive, dissectable 3D prototype** with:

- **3/4 Studio Space** — orbit, zoom, explode/dissect layer-by-layer, X-Ray outer shells, slice layers, and click any 3D part directly.
- **1/4 Simple Input Rail** — just Device, Idea, Functions (plus quick examples).
- **Bottom Parts & Sourcing Shelf** — every part needed, estimated price (**INR ₹ / USD $**), real supplier search links (Robu.in, ElectronicsComp, Amazon India, Adafruit, Digi-Key, Amazon, 3D printing services).
- **Layman Part Inspector** — plain-English analogy, why your device needs it, specs made simple, how it connects, tools needed, common mistakes to avoid, and safety notes.
- **Build Steps** — synced step-by-step guide that highlights and slices the exact 3D parts for each step.
- **How It Connects** — clean visual block diagram showing Power → Sensors → Brain → Outputs.
- **Offline-First + Optional Live AI** — works out of the box with its built-in **Smart Local Architect**, or connect your own **Gemini** / **OpenAI** API key inside Settings (stored locally).
- **Export** — save a printable HTML Build Guide or BOM CSV shopping list.

## Open Instantly (No Install)

- Open **[https://obhanu.github.io/protodesk/](https://obhanu.github.io/protodesk/)** in any browser (Edge, Chrome, Safari), **or**
- Download `protodesk-standalone.html` and double-click it — works 100% offline!

## Run as a Desktop App (Electron)

```bash
git clone https://github.com/OBHANU/protodesk.git
cd protodesk
npm install
npm start
```

> Note: On npm versions with strict install scripts, run `npm install-scripts approve electron esbuild` once before `npm start` so Electron downloads its desktop runtime.

## Quick Browser Preview (Local)

```bash
npm run preview
# Open http://localhost:4173
```

## Project Layout

- `index.html` / `protodesk-standalone.html` — Self-contained single-file web build (used by GitHub Pages)
- `main.js` — Electron main process (window, safe links, file export dialogs, local config & optional live AI proxy)
- `preload.js` — Sandboxed IPC bridge
- `renderer/index.html` — 3/4 space + bottom dock + 1/4 right input rail
- `renderer/styles/main.css` — Warm daylight industrial studio theme (Vanilla CSS)
- `renderer/src/scene/` — Three.js studio viewport, procedural hardware meshes & canvas textures
- `renderer/src/ai/` — Smart Local Architect, plain-English sourcing catalog & optional Gemini/OpenAI enhancer
- `renderer/src/ui/exporters.js` — Printable HTML guide & BOM CSV exporters
