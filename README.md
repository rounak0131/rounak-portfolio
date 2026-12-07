# Rounak Banjariya — Portfolio

[![Live site](https://img.shields.io/badge/live-rounak--banjariya.netlify.app-1f3dff?style=flat-square)](https://rounak-banjariya.netlify.app/)
[![License: MIT](https://img.shields.io/badge/license-MIT-14804a?style=flat-square)](./LICENSE)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

A dark, editorial portfolio for **Rounak Banjariya** — Computer Science &
Engineering student and aspiring software developer based in Indore, Madhya
Pradesh, India.

The site presents an introduction, technical skills, selected work, education and
contact details with a focus on typography, motion and clarity.

![Portfolio preview](./assets/preview.png)

## Live demo

**https://rounak-banjariya.netlify.app/**

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [License](#license)
- [Contact](#contact)

## Features

- Dark, editorial theme with an Instrument Serif display face
- Halftone portrait treatment and subtle scroll motion
- Fully responsive — from 320 px phones to wide desktops
- Respects `prefers-reduced-motion`
- Custom `404` page and clean SEO metadata (Open Graph, Twitter, JSON-LD)
- No framework runtime required — plain static HTML, CSS and JavaScript

## Tech stack

| Layer      | Choice                                     |
| ---------- | ------------------------------------------ |
| Markup     | HTML5                                      |
| Styling    | Modern CSS (custom properties, grid, flex) |
| Behaviour  | JavaScript (bundled)                       |
| Typography | Instrument Serif · DM Sans · JetBrains Mono |
| Local dev  | Node.js static server (zero dependencies)  |

## Getting started

This repository contains the production build, so there is **no build step**.
You only need Node.js to serve the files locally.

```bash
# start the zero-dependency static server
npm start
# → http://localhost:5173
```

Prefer something you already have? Any static server works:

```bash
npx serve .
```

> Opening `index.html` directly with `file://` will not work because the site
> uses JavaScript modules; it must be served over HTTP.

## Project structure

```text
.
├─ index.html              # entry document
├─ 404.html                # custom not-found page
├─ server.mjs              # zero-dependency local server
├─ assets/
│  ├─ index-*.css          # compiled styles
│  ├─ index-*.js           # compiled behaviour
│  └─ preview.png          # README preview image
├─ profile-cutout.webp     # hero portrait
├─ favicon.svg
├─ robots.txt
├─ sitemap.xml
├─ netlify.toml            # Netlify configuration
├─ .nojekyll               # correct asset serving on GitHub Pages
├─ .editorconfig
├─ LICENSE
└─ README.md
```

## Deployment

### Netlify

1. Import this repository at [app.netlify.com](https://app.netlify.com/).
2. Leave **Build command** empty.
3. Set **Publish directory** to `.`.
4. Deploy.

### GitHub Pages

1. Repository → **Settings → Pages**.
2. Source: **Deploy from a branch**.
3. Branch **main**, folder **/ (root)** — save.

### Vercel

1. Import the repository at [vercel.com](https://vercel.com/).
2. Framework preset: **Other**.
3. Build command: empty · Output directory: `.`

## License

Released under the [MIT License](./LICENSE).
© 2026 Rounak Banjariya.

## Contact

- **Email** — [Ronakbanjariya843@gmail.com](mailto:Ronakbanjariya843@gmail.com)
- **GitHub** — [github.com/rounak0131](https://github.com/rounak0131)
- **LinkedIn** — [linkedin.com/in/ronak-banjariya-0347b431b](https://www.linkedin.com/in/ronak-banjariya-0347b431b/)

---

Built with care in Indore, India.
