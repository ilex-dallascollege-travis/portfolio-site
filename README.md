# Personal Engineering Portfolio
### Custom-Built Web Portfolio | Front-End Engineering | Responsive Design

<p align="center">
  <strong>Software Engineering • Web Development • UI/UX • Independent Development</strong>
</p>

---

## Project Overview

A custom-built, responsive personal engineering portfolio and business landing page developed entirely from scratch using semantic HTML5, modern CSS3, and vanilla JavaScript.

Designed to showcase technical projects, engineering interests, and professional experience through a clean, responsive, and interactive web interface.

The project emphasizes lightweight architecture, performance-conscious development, maintainable code, and modern front-end engineering principles without relying on external frameworks or UI libraries.

**Live Website:** [ilextravis.pages.dev](https://ilextravis.pages.dev)

---

## Architecture & Technical Highlights

### 1. Zero-Framework Architecture
- Developed entirely with hand-written HTML5, CSS3, and ES6+ JavaScript.
- No front-end frameworks or external UI libraries.
- Lightweight implementation without requiring a JavaScript build system.
- Clear separation of markup, styling, and application logic.

### 2. Centralized Design System
- CSS custom properties organized through `:root` design tokens.
- Fluid typography using CSS `clamp()`.
- Consistent spacing, sizing, and visual styling.
- Frosted-glass sticky navigation for a modern interface.

### 3. Responsive Layout Architecture
- CSS Grid using `auto-fit` and `minmax()` for adaptive layouts.
- Flexbox for component alignment and content distribution.
- Responsive mobile breakpoints.
- Accessible, toggleable mobile navigation drawer.

### 4. Interactive JavaScript Functionality
- `IntersectionObserver` for scroll-based navigation highlighting.
- Clipboard API integration for one-click email copying.
- Asynchronous `fetch()` handling for contact form submissions.
- Dynamic mobile navigation interactions.

---

## Project Structure

portfolio-site/
├── index.html          # Semantic HTML5 (Hero, About, 3-Resume Hub, Projects, Capabilities, Contact)
├── styles.css          # Design tokens, responsive grids, resume tabs, and lightbox styling
├── script.js           # Mobile nav, scroll spy, resume tabs, photo lightbox, clipboard copy, async form
├── _headers            # Cloudflare Pages security headers (CSP, HSTS, X-Frame-Options)
└── assets/
    ├── docs/           # 3 track-specific PDF resumes (Aerospace/Mech, Machining, General)
    └── images/
        ├── headshot.svg
        └── projects/   # Engineering plots and hardware build photography

---

## Technology Stack

| Technology | Implementation |
|---|---|
| HTML5 | Semantic markup and document structure |
| CSS3 | Responsive layouts, design tokens, and visual styling |
| JavaScript ES6+ | Interactive functionality and application logic |
| CSS Grid | Adaptive content layouts |
| Flexbox | Component alignment and positioning |
| IntersectionObserver | Scroll-based navigation tracking |
| Clipboard API | One-click email copying |
| Fetch API | Asynchronous contact form handling |
| Cloudflare Pages | Website deployment |

---

## Running Locally

The project requires Python for the simplest local development server.

**1. Clone the repository**

```bash
git clone https://github.com/ilex-dallascollege-travis/portfolio-site.git
```

**2. Navigate into the project directory**

```bash
cd portfolio-site
```

**3. Start the local development server**

```bash
python -m http.server 8000
```

**4. Open the website**

Navigate to:

```text
http://localhost:8000
```

---

## Engineering Objectives

This project was developed to demonstrate practical front-end engineering capabilities through an independently designed and implemented web application.

Key objectives include:

- Building a complete website without relying on external frameworks.
- Applying semantic HTML and maintainable CSS architecture.
- Implementing responsive interfaces across different screen sizes.
- Developing interactive functionality using native browser APIs.
- Establishing a reusable and centralized design system.
- Deploying a functional website to a public hosting environment.

---

## Future Development

Planned areas of continued development include:

- Enhanced website security and request protection.
- Additional performance optimization.
- Expanded project documentation and technical demonstrations.
- Improved accessibility and cross-browser validation.
- Additional interactive engineering project showcases.

---

## Project Information

**Project:** Personal Engineering Portfolio  
**Category:** Front-End Development / Software Engineering  
**Architecture:** Zero-Framework  
**Languages:** HTML5, CSS3, JavaScript  
**Deployment:** Cloudflare Pages  
**Status:** Deployed / Ongoing Development

---

*Independently designed, developed, and maintained by Ilex Travis.*
