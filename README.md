# Rudraksha Kambale — Portfolio Website

A personal portfolio website built with **React + Vite**, inspired by a color-blocked rounded bento aesthetic featuring **Syne** display typography, **Archivo** body copy, dual light/dark themes, a 3D-tilted hero showcase card with an animated conic beam border, neon lime marquee, interactive resume preview modal, live IST clock, and bespoke project showcase visuals.

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Icons:** Lucide React + custom SVG monogram & social marks
- **Styling:** Pure CSS design tokens (`src/styles.css`) supporting `[data-theme="light"]` and `[data-theme="dark"]`
- **Typography:** Syne & Archivo (Google Fonts)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Content

All personal details, social URLs, skills, work experience, education, and project entries live in [`src/data/portfolioData.js`](./src/data/portfolioData.js).

- **Project links:** Update each project's `link` field in `PROJECTS` to point to its specific GitHub repository or live deployment URL.
- **Project preview images:** Located in `public/images/` (`metatrace.jpg`, `rep-counter.jpg`, `crypto-tracker.jpg`).
- **Contact form:** Currently opens the user's default mail client via `mailto:rudrakshakambale@gmail.com`. You can connect Formspree, EmailJS, or Web3Forms inside `handleSubmit` in `src/App.jsx` for direct backend submissions.

## Deployment

Deploy directly to **Vercel** or **Netlify**:
- **Build command:** `npm run build`
- **Output directory:** `dist`
