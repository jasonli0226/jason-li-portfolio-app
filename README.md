# Jason Li – Portfolio

Personal portfolio of Jason Li, AI & Data Architect and Senior Data Scientist.

**Live site:** https://jasonli0226.github.io/jason-li-portfolio-app/

## Stack

TanStack Start SPA, Vite, React, TypeScript, Tailwind CSS, and GitHub Pages.

The production build uses the base path `/jason-li-portfolio-app/`, matching the project Pages URL. The dev server serves from `/`.

## Scripts

Install with `npm install` or `pnpm install`. The repo includes both lockfiles.

```bash
npm run dev      # Vite dev server on port 3000
npm run build    # Production build
npm run preview  # Preview the production build
npm test         # Vitest
npm run lint     # ESLint
npm run format   # Prettier check
npm run check    # Prettier write + ESLint fix
```

## Content

Page copy lives in `src/data/` (`profile.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `awards.ts`, and `research.ts`). Edit those files to update the site.

The Open Graph share card at `public/og-image.png` (1200×630) can be regenerated with:

```bash
node scripts/generate-og-image.mjs
```
