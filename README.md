# Zeyad Mohsen - Portfolio

Personal portfolio built with React (Create React App), Redux Toolkit and React Router.

**Live:** https://zeyad-mohsen.vercel.app/ - hosted on Vercel. A Netlify deploy of the same branch is kept as a backup.

**Live sections**

- **Home** - short intro and a link to download the CV
- **Experience** - skills grouped the way they appear on the CV, the two Almentor (DECI project) roles and education
- **Work** - two projects, each with a detail page, a live demo link and a link to its GitHub repository
- **Contact** - email, GitHub and LinkedIn

## Projects shown

| Project | Year | Stack | Code | Demo |
| --- | --- | --- | --- | --- |
| Shopping Cart App | 2024 | React, Redux Toolkit, React Router, React Bootstrap | https://github.com/Zeyad-Dev/Cart-App | https://cart-app-gold.vercel.app/ |
| Tasks Manager | 2025 | JavaScript, HTML, CSS, localStorage | https://github.com/Zeyad-Dev/tasks-manger | https://tasks-manger-ebon.vercel.app/ |

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The production build is written to `build/`. Because the app uses `BrowserRouter`, the host has to serve `index.html` for unknown paths so `/Work` and `/Experience` load directly. Vercel does that through its Create React App preset; the Netlify backup uses `netlify.toml`.

## Contact

- Email: ziad.mohsen557@gmail.com
- GitHub: https://github.com/Zeyad-Dev
- LinkedIn: https://www.linkedin.com/in/zeyad-mohsen-155a84326
