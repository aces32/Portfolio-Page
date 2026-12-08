# Sulaimon Buari — Portfolio

Personal portfolio built with Angular 22: standalone components, signals, OnPush, zoneless change detection,
and static prerendering (SSG) with client hydration.

## Run locally

```powershell
npm install
npm start
```

Open http://localhost:4200.

## Check and build

```powershell
npm run lint     # angular-eslint (TypeScript, template and accessibility rules)
npm run build    # production build; prerenders / and /cv to static HTML
```

## Update content

- Text, roles, metrics, skills and links: `src/app/data/portfolio.data.ts` (keep numbers exactly as in the CV).
- CV: replace `public/assets/Sulaimon-Buari-CV.pdf` (keep the file name). It's shown at `/cv`.
- Page titles and descriptions: `src/app/app.routes.ts`. Structured data and social tags: `src/index.html`.
- When pages change, update `<lastmod>` in `public/sitemap.xml`.

## Deploy

Netlify builds with `npm run build` and publishes `dist/portfolio/browser` (see `netlify.toml`).
The contact form opens the visitor's own email app (mailto:), so no form service is needed.
