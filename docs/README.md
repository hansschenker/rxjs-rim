# Documentation development

Node.js 22 or newer. Vite 5.4.21 and VitePress 1.6.4 match the established Strategy Atlas baseline. This is a pinned development baseline, not a claim that these are current or vulnerability-free. Keep development servers bound to loopback; review npm audit and update dependencies before exposing a development server. VitePress builds static files for public hosting.

```sh
npm install
npm run docs:dev
```

Open the local URL printed by VitePress. The homepage links to the Explorer. Alternatively, `npm run explorer:dev` serves just the HTML artifact with Vite.

```sh
npm run verify
npm run docs:build
npm run docs:preview
```

For GitHub Pages project hosting, build with `RIM_BASE=/rxjs-rim/ npm run docs:build` (set the environment variable appropriately on Windows). Deploy `docs/.vitepress/dist` using your chosen static host. No Pages settings or deployment are changed by this documentation change.

The Explorer is generated directly from the committed RIM model, derivation report and evidence; do not hand-edit the generated files. `npm run artifact` produces `artifacts/rim-explorer.html`, which opens offline with no dependency installation. `node scripts/prepare-docs.mjs` performs the same generation with Node alone.

A VitePress build depends on registry access for installation. No lockfile is asserted until a real npm install generates one.
