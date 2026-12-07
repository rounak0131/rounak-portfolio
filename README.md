# Rounak Banjariya — Portfolio

[![Live site](https://img.shields.io/badge/live-rounak--banjariya.netlify.app-1f3dff?style=flat-square)](https://rounak-banjariya.netlify.app/)

A dark, editorial portfolio for **Rounak Banjariya** — Computer Science & Engineering
student and aspiring software developer based in Indore, Madhya Pradesh, India.

The site presents a short introduction, technical skills, selected work, education and
contact details with a focus on clarity, typography and motion.

![Portfolio preview](./assets/preview.png)

## Live demo

**https://rounak-banjariya.netlify.app/**

## Highlights

- Custom dark theme with an editorial serif display face
- Halftone portrait treatment
- Responsive layout from small phones to wide desktop
- Motion that respects `prefers-reduced-motion`
- No framework runtime required — plain static HTML, CSS and JavaScript

## Tech stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| Markup     | HTML5                                       |
| Styling    | Modern CSS (custom properties, grid, flex)  |
| Behaviour  | JavaScript (bundled)                        |
| Typography | Instrument Serif · DM Sans · JetBrains Mono |

## Project structure

```text
.
├─ index.html              # entry document
├─ 404.html                # fallback for static hosting
├─ assets/
│  ├─ index-*.css          # compiled styles
│  └─ index-*.js           # compiled behaviour
├─ favicon.svg
├─ profile-cutout.webp     # hero portrait
├─ netlify.toml            # Netlify config
├─ .nojekyll               # serve assets correctly on GitHub Pages
└─ README.md
```

## Run locally

The site uses JavaScript modules and must be served over HTTP (not opened as a file):

```bash
npx serve .
```

Then open the URL printed in the terminal.

## Deploy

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

## Contact

- **Email** — [Ronakbanjariya843@gmail.com](mailto:Ronakbanjariya843@gmail.com)
- **GitHub** — [github.com/rounak0131](https://github.com/rounak0131)
- **LinkedIn** — [linkedin.com/in/ronak-banjariya-0347b431b](https://www.linkedin.com/in/ronak-banjariya-0347b431b/)

---

© Rounak Banjariya · Indore, India
