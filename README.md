# Labhesh Mahajan / Engineering portfolio

React 18, TypeScript, Vite, and the existing Lucide/Swiper dependencies. No backend or new application dependencies.

## Run and verify

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm test
npm run preview
```

Tests inspect the production output, so run the build first. The build prerenders the page into `dist/index.html` for search indexing and fast initial content, then React hydrates it. Deploy `dist/` using the existing static hosting workflow. No hosting provider or deployment credentials are configured in this repository.

## Content

- `src/data/portfolio.ts`: case studies, experience, achievements, notes, and contact links.
- `src/components/Architecture.tsx`: conceptual SVG architecture and data pipelines.
- `src/components/Gallery.tsx`: the original five-photo slider, loaded near the About section.
- `src/index.css`: responsive design, font declarations, motion preferences, and focus states.
- `public/Labhesh-Mahajan-Resume.pdf`: an unchanged copy of the supplied resume for the download link. Replace with a newer public-facing resume when needed.

The AI Lab is explicitly in development. Do not add experimental results, a paper, or a demo until they exist. IncidentPilot's four-minute figure is a simulation target. Twinly is described as open-source contribution work. Professional diagrams are simplified overviews based on the supplied resume, not internal architecture documents.

Case studies and notes open in native dialogs, with keyboard focus containment and Escape-to-close behavior. Diagrams have a pause control and respect reduced-motion preferences. The photo slideshow starts paused.

Fonts are self-hosted; their licenses are in `public/fonts/`. Original photos are preserved in `src/assets/`. Optimized WebP delivery copies can be regenerated with `scripts/optimize-images.py` using Python and Pillow. No Python runtime is needed to build or serve the site.
