# Prabhat Kumar Ranjan — Portfolio

Personal portfolio website for **Prabhat Kumar Ranjan**, Senior Full-Stack Engineer with **6+ years** of experience building config-driven platforms, scalable Node.js APIs, and production React applications.

**[Live Demo → https://portfolio.prabhatkrranjan95.workers.dev/](https://portfolio.prabhatkrranjan95.workers.dev/)**

---

## Highlights & Design

- **Obsidian Bento Design System** — Clean hairline borders (`1px`), tight display typography (`Inter` + `JetBrains Mono`), tabular numerals, and a single disciplined amber accent (`#D97706` in Light, `#F59E0B` in Dark).
- **Dual Theme (Light Default + Dark Mode)** — Inline pre-paint script in `index.html` prevents flash of unstyled content (FOUC) and persists user preference via `localStorage` (`portfolio-theme`).
- **Recruiter-First Flow** — Leads directly with impact (`6+` years, `70%` faster client onboarding), production case studies, and live full-stack builds before experience, capabilities, background, and contact.
- **Responsive & Accessible** — Mobile navigation drawer, `focus-visible` states, semantic landmarks, inline contact form validation, and one-click **Copy email** actions.

---

## Page Sections

| Section | Description |
| :--- | :--- |
| **Hero** | Role & experience summary (`6+` years), CTAs, one-click Copy Email, social links, and a Bento KPI & Systems Footprint panel (`React 19 / TS → Express 5 → MongoDB → AWS / CF`). |
| **Production Case Studies** | Symbo Insurance systems: *Config-Driven Platform Engine* (`−70%` onboarding time, `−25%` network calls) and *Real-Time Claim Tracking System* pipeline. |
| **Projects** | Live production & full-stack builds: **[QR-Based Complaint Management System (IPB CMS)](https://cmsnbcc.com/)** for Indira Paryavaran Bhawan (MoEFCC), **[PocketCart](https://pocket-cart.pages.dev/)** ([source](https://github.com/PrabhatKrRanjan/pocket-cart)), and **[AI Learning Assistant](https://ai-learning-assistant.pages.dev/)** ([source](https://github.com/PrabhatKrRanjan/Ai-Learning-Assistant)). |
| **Experience** | Scannable timeline for **Symbo Insurance** (`2022 – Present`) and **Provakil** (`2020 – 2022`). |
| **Skills & Tech Stack** | 6 numbered capability domains (`Languages`, `Frontend`, `Backend & AI`, `Databases & Storage`, `Cloud, DevOps & Testing`, `Architecture`) synced with production and live projects. |
| **About & Education** | Concise engineering bio, animated `CountUp` highlights, portrait, and B.E. Computer Science background. |
| **GitHub Activity** | Theme-aware contribution calendar for `@PrabhatKrRanjan` using `react-github-calendar`. |
| **Contact & Footer** | Validated `mailto:` contact form, one-click Copy Email pill, and direct social channels. |

---

## Tech Stack

- **Framework & Build**: React 19, Vite 8
- **Animation**: Framer Motion
- **Icons & Data Viz**: `react-icons`, `react-github-calendar`
- **Styling**: Custom CSS variables & utility system (`Inter` + `JetBrains Mono`)
- **Linting**: ESLint 10 (flat config with `eslint-plugin-react-hooks` & `eslint-plugin-react-refresh`)

---

## Project Structure

```text
portfolio/
├── index.html                    # Meta tags, Open Graph & FOUC-prevention theme script
├── package.json                  # Dependencies and npm scripts
├── vite.config.js                # Vite configuration
├── eslint.config.js              # ESLint flat configuration
├── public/
│   └── icons.svg
└── src/
    ├── main.jsx                  # React root mount
    ├── App.jsx                   # Page layout & section composition
    ├── index.css                 # Fonts, Light/Dark CSS variables & base resets
    ├── App.css                   # Shared Bento layout, header, button & tag utilities
    ├── assets/
    │   ├── Prabhat-Resume.pdf    # Downloadable resume
    │   ├── prabhat.png           # Profile portrait
    │   └── pletter.png           # Favicon
    ├── context/
    │   └── ThemeContext.jsx      # Light (default) / Dark theme provider & hook
    ├── data/
    │   └── portfolioData.js      # Centralized profile, skills, experience & project data
    └── components/
        ├── Navbar.jsx
        ├── ThemeToggle.jsx
        ├── Hero.jsx
        ├── FeaturedProjects.jsx
        ├── OtherProjects.jsx
        ├── Experience.jsx
        ├── Skills.jsx
        ├── About.jsx
        ├── Education.jsx
        ├── GithubCalendar.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── components.css        # Component & responsive styles
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Lint codebase
npm run lint

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Featured Links

- **Live Portfolio**: [https://portfolio.prabhatkrranjan95.workers.dev/](https://portfolio.prabhatkrranjan95.workers.dev/)
- **IPB Complaint Management System**: [Live Website](https://cmsnbcc.com/)
- **PocketCart**: [Live Demo](https://pocket-cart.pages.dev/) · [GitHub](https://github.com/PrabhatKrRanjan/pocket-cart)
- **AI Learning Assistant**: [Live Demo](https://ai-learning-assistant.pages.dev/) · [GitHub](https://github.com/PrabhatKrRanjan/Ai-Learning-Assistant)

---

## Author

**Prabhat Kumar Ranjan**
- Email: `prabhatkrranjan95@gmail.com`
- GitHub: [@PrabhatKrRanjan](https://github.com/PrabhatKrRanjan)
- LinkedIn: [Prabhat Kumar Ranjan](https://www.linkedin.com/in/prabhat-kumar-ranjan-27369b141/)
- Twitter / X: [@Prabhatkrumar](https://twitter.com/Prabhatkrumar)
