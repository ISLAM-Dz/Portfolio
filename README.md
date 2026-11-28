# VALERIANO Portfolio

A luxury black-and-champagne-gold web development portfolio built with Next.js, React, JavaScript and Tailwind CSS. The showcased work focuses on websites, dashboards and web applications rather than AI/ML services.

## Requirements
- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Before publishing — important personalization checklist

1. Replace `hello@valeriano.dev` with your real professional email in `app/page.js`.
2. Replace the generic Fiverr, GitHub and LinkedIn links in the footer with your actual profile URLs.
3. Review every project description and status. Keep academic work and concept demos clearly labelled.
4. Add screenshots, GitHub repositories and live demo links for projects when available.
5. Update the education wording if you want to show your university name and exact degree.
6. Change `metadataBase` in `app/layout.js` to your real domain before deployment.
7. Update the availability statement if you are not currently accepting work.

## Logo
Your supplied VALERIANO logo is included as `public/valeriano-logo.png`.

## Deploy
Push this folder to a GitHub repository and import it into Vercel. Vercel will detect Next.js automatically.

## Theme switcher and 3D V
- `app/ThemeToggle.js` – sun/moon toggle (view-transition reveal from the button, saved in `localStorage` as `vtheme`, follows the OS on first visit). A tiny script in `app/layout.js` sets the theme before first paint.
- `app/FloatingV.js` – one persistent Three.js (r128) canvas; the V glides between sections as you scroll. Anchors are listed at the top of the file.
- Colours live as CSS variables at the top of `app/globals.css` (dark and light palettes).
