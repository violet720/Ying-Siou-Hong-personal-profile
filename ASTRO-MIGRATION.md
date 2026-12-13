# Astro portfolio migration (preview branch)

This branch **does not deploy** to the current GitHub Pages site. The existing Hugo deployment remains on `main`.

## Local preview

```bash
npm install
mkdir -p public/images
cp static/images/profile.jpg public/images/profile.jpg
npm run dev
```

## Production build

```bash
npm run build
```

Astro uses `site` and `base` in `astro.config.mjs` for project-scoped Pages URLs. Current homepage content and styles are preserved, and Projects cards are sourced from `src/data/projects.js`.

Do not merge until the Astro check passes and the rendered page is visually reviewed. The old Hugo workflow will need to be replaced or disabled as part of any eventual production switch.
