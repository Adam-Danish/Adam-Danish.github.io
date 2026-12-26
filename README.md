# Adam Danish | Portfolio

A clean, minimalist software engineering portfolio built with React, TypeScript, and Vite.

## Local Development

```powershell
npm install
npm run dev
```

## Production Build

```powershell
npm run build
npm run preview
```

## Editing Content

All personal details, projects, case studies, skills, education, certifications, and links live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

Static assets (screenshots, portrait, and resume PDF) live in `public/`.

## Deployment

- **Vercel / Netlify / Cloudflare Pages:** Connect the GitHub repository using build command `npm run build` and output directory `dist`.
- **GitHub Pages:** Publish the `dist/` directory (`vite.config.ts` uses `base: './'` with hash routes `#/work/:slug`).
