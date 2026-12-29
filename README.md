# Route86

Four-page React, TypeScript, Vite and Tailwind CSS website for Route86 Biker Bar and Cafe in Kumanovo, Macedonia.

## Pages

- `/` — full-viewport video Home
- `/menu` — nine-category drink menu
- `/our-story` — original story and venue gallery
- `/contact` — hours, Instagram and Kumanovo map

The site supports English, Macedonian and Serbian. Language selection is stored locally. Menu categories and prices come from [plan.md](./structure/plan.md). The preloading intro appears on every refresh and is skipped for reduced-motion visitors.

## Development

```bash
npm install
npm run dev
```

Build with `npm run build`. Netlify publishes `dist/` and routes requests to the React app.
