# Eng. Luqman Uddin — Professional Developer Portfolio

A modern, responsive, frontend-only developer portfolio for **Eng. Luqman Uddin** (Senior Full Stack .NET Developer, Team Lead & Product Manager at INNOIT Technology, and SAP Business One Integration Specialist), built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

Target deployment URL: **https://luqmankalami.github.io/Luqmanuddin/**

---

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (Dark / Light theme support)
- **Framer Motion** (accessible scroll reveals & transitions)
- **Lucide React** (vector icons)
- **GitHub Pages + GitHub Actions** (100% free static hosting)

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD
├── public/
│   ├── cv/Eng-Luqman-Uddin-CV.pdf # Local downloadable CV PDF
│   ├── images/                    # Profile placeholder, project previews & OG image
│   ├── 404.html                   # Branded 404 page for GitHub Pages
│   ├── .nojekyll                  # Bypass Jekyll processing on GitHub Pages
│   └── favicon.svg                # Site favicon
├── src/
│   ├── components/                # Modular UI sections & reusable components
│   ├── data/                      # Central data configuration (easy updates)
│   │   ├── personalInfo.js
│   │   ├── skills.js
│   │   ├── experience.js
│   │   └── projects.js
│   ├── pages/Home.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html                     # SEO & Open Graph metadata
└── vite.config.js                 # Vite config (base: '/Luqmanuddin/' for GitHub Pages)
```

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

Run ESLint:

```bash
npm run lint
```

---

## Personal Details & Links Still to Update

Before sharing publicly with recruiters, replace the placeholder items below:

1. **Profile Portrait**: Replace `public/images/profile-placeholder.svg` (or update `profileImage` in `src/data/personalInfo.js`).
2. **CV PDF**: Replace `public/cv/Eng-Luqman-Uddin-CV.pdf` with your final CV PDF (the included file is a clean template without private phone/email).
3. **Contact Info** (`src/data/personalInfo.js` -> `contact`):
   - `email` (`value` + `isConfigured: true`)
   - `whatsapp` (`value`, `url`, `isConfigured: true`)
   - `linkedin` (`value`, `url`, `isConfigured: true`)
4. **Experience Dates** (`src/data/experience.js`): Add exact start/end dates for **INNOIT Technology**, **The Millennium Education**, and **Freelance Software Development**.
5. **Project Links & Real Screenshots** (`src/data/projects.js`): Add verified `githubUrl`, `demoUrl`, and real application screenshots if publicly available.

---

## Publishing to GitHub Pages (`https://luqmankalami.github.io/Luqmanuddin/`)

1. Create a public GitHub repository named **`Luqmanuddin`** under account **`Luqmankalami`**.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/Luqmankalami/Luqmanuddin.git
   git push -u origin main
   ```
3. In the repository on GitHub, open **Settings -> Pages**.
4. Under **Build and deployment -> Source**, select **GitHub Actions**.
5. The workflow `.github/workflows/deploy.yml` will build `dist/` and publish to **`https://luqmankalami.github.io/Luqmanuddin/`** automatically on every push to `main`.
