\# Personal Engineering Portfolio



A fast, responsive, zero-framework personal portfolio and business landing page built from scratch with semantic HTML5, modern CSS3, and vanilla JavaScript.



\*\*Live Site:\*\* `https://your-live-url-here`



\## Architecture \& Technical Highlights

\- \*\*Zero-Framework Build:\*\* Hand-coded HTML, CSS, and ES6+ JavaScript with no build tools or external UI libraries.

\- \*\*Design System:\*\* Centralized CSS custom properties (`:root` tokens), fluid `clamp()` typography, and frosted-glass sticky navigation.

\- \*\*Responsive Layout:\*\* CSS Grid (`auto-fit` / `minmax`) and Flexbox paired with mobile breakpoints and an accessible toggleable navigation drawer.

\- \*\*Interactive Vanilla JS:\*\* `IntersectionObserver` scroll-spy nav highlighting, Clipboard API one-click email copy, and asynchronous `fetch()` contact form handling.



\## Project Structure

```text

portfolio-site/

├── index.html          # 5-section semantic markup

├── styles.css          # Design tokens, grid layouts, and responsive breakpoints

├── script.js           # Mobile nav, scroll spy, clipboard copy, async form

└── assets/

&#x20;   ├── images/         # Portrait and project visuals

&#x20;   └── docs/           # Downloadable PDF resume

```



\## Run Locally

```powershell

python -m http.server 8000

```

Open `http://localhost:8000` in your browser.

