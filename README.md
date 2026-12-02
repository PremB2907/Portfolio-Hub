# Prem Baraskar — Personal Portfolio & Research Archive

[![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages-222222?logo=github)](https://premb2907.github.io/Portfolio-Hub/)
[![Architecture](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-c4f000)](https://github.com/PremB2907/Portfolio-Hub)

A creative, illustrated personal portfolio website for **Prem Baraskar** — Chief Technology Officer at Mitram Solutions, AI/ML Researcher, Full-Stack Developer, Author, and Cybersecurity Specialist.

Live URL: **[https://premb2907.github.io/Portfolio-Hub/](https://premb2907.github.io/Portfolio-Hub/)**

---

## 🏛 Architecture & Features

- **Zero-Dependency Static Architecture**: Pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** with zero build tools or frameworks.
- **Visual Identity**: Warm cream light theme (`#F7F4EF`) and warm dark theme (`#121110`) with Pinterest red accents (`#E60023` / `#FF4D63`), soft section tints (blush, sage, butter, sky, lilac), and self-hosted `Fraunces` + `Plus Jakarta Sans` variable fonts.
- **Interactive Micro-Experiences**:
  - Light/Dark theme toggle with `prefers-color-scheme` detection and flash-free `localStorage` persistence.
  - Pointer-reactive Fraunces variable-weight hero typography (disabled on touch devices and `prefers-reduced-motion`).
  - Pinterest-style masonry project wall (3 columns on desktop, 2 columns on mobile) with an accessible detail modal / mobile bottom sheet.
  - Live Mumbai IST clock (`Asia/Kolkata`) in the About bento grid.
  - Interactive status filter chips for Research Papers (`All`, `Submitted`, `With editor`) and category filters for Projects (`All`, `AI & ML`, `Security`, `Systems`, `Creative`).
  - One-click **Copy email** button with toast notification.
  - **Visitor Counter**: Powered by `counterapi.dev` v2 REST API (`js/script.js` → `CONFIG.COUNTER_WORKSPACE` = `"premb2907-portfolio-hub"`, `CONFIG.COUNTER_KEY` = `"visits"`). Counts at most once per browser per day via `localStorage`, skips incrementing on `localhost`/`127.0.0.1`, uses a 4s `AbortController` timeout, and hides silently if the API is unreachable or the workspace hasn't been created yet. To change the workspace or counter key, edit `CONFIG` at the top of `js/script.js`.
- **Optimized Assets**: Lightweight `.webp` project thumbnails (~732 KB total in `assets/images/`) and direct static `resume.pdf` download.
- **GitHub Pages Native**: Strictly relative paths (`css/style.css`, `js/script.js`, `resume.pdf`, `assets/images/*`) for seamless subpath deployment.

---

## 📂 Repository Structure

```text
/
├── .github/workflows/      # GitHub Pages deployment workflow
├── index.html              # Complete portfolio, research, writing, experience & resume representation
├── css/
│   └── style.css           # Custom creative dark design system, bento grids, doodles & responsive styles
├── js/
│   └── script.js           # Vanilla JS: spotlight, magnetic CTAs, IST clock, filters, copy toast & scroll-spy
├── assets/
│   └── images/             # Optimized WebP project visuals, opengraph.jpg & passport pfp.png
├── resume.pdf              # Official 3-page Resume PDF for direct download
├── favicon.svg             # Vector monogram favicon
├── robots.txt              # Search engine crawler directives (GitHub Pages)
└── sitemap.xml             # XML sitemap (GitHub Pages)
```

---

## 🚀 GitHub Pages Deployment

1. Go to your repository on GitHub: **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**: Select **Deploy from a branch** (or **GitHub Actions**).
3. Branch: `main` and folder `/(root)`.
4. Live site: **[https://premb2907.github.io/Portfolio-Hub/](https://premb2907.github.io/Portfolio-Hub/)**

---

## 🔗 Official Social Links & Writing

- **LinkedIn**: [linkedin.com/in/prem-baraskar-a155b2327/](https://www.linkedin.com/in/prem-baraskar-a155b2327/)
- **GitHub**: [github.com/PremB2907](https://github.com/PremB2907)
- **Instagram**: [instagram.com/bandu_scribbles](https://www.instagram.com/bandu_scribbles) (`@bandu_scribbles`)
- **X / Twitter**: [x.com/PremB2907](https://x.com/PremB2907) (`@PremB2907`)
- **YouTube**: [youtube.com/@Khodkarbandya](https://www.youtube.com/@Khodkarbandya) (`@Khodkarbandya`)
- **Substack**: [premb2907.substack.com](https://premb2907.substack.com/)
- **Blogspot**: [banduscribblesreviews.blogspot.com](https://banduscribblesreviews.blogspot.com/)
- **Book (India)**: [Pothi.com](https://store.pothi.com/book/prem-sudesh-baraskar-after-all-we%E2%80%99re-here-only-once/)
- **Book (International)**: [Amazon.sg](https://www.amazon.sg/After-were-here-Only-Once/dp/B0H6M52M8S)
- **Direct Email**: [prem.baraskar24@sakec.ac.in](mailto:prem.baraskar24@sakec.ac.in)
- **Direct Phone**: +91-8692070513
