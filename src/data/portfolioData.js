// ============================================================
// portfolioData.js — All portfolio content in one place
// ============================================================

import resumePdf from '../assets/Prabhat-Resume.pdf';

export const personal = {
  name: "Prabhat Kumar Ranjan",
  title: "Senior Full-Stack Engineer",
  titleSub: "React · TypeScript · Node.js · AWS",
  location: "Patna, India",
  experienceYears: "6+",
  tagline:
    "I architect config-driven platforms, scalable Node.js APIs, and high-performance React applications — translating complex product requirements into reliable, maintainable systems.",
  email: "prabhatkrranjan95@gmail.com",
  resumeUrl: resumePdf,
};

export const socials = [
  { label: "GitHub",      url: "https://github.com/PrabhatKrRanjan",                              icon: "FiGithub" },
  { label: "LinkedIn",    url: "https://www.linkedin.com/in/prabhat-kumar-ranjan-27369b141/",     icon: "FiLinkedin" },
  { label: "Twitter",     url: "https://twitter.com/Prabhatkrumar",                               icon: "FiTwitter" },
  { label: "HackerRank",  url: "https://www.hackerrank.com/PrabhatKrRanjan",                      icon: "SiHackerrank" },
  { label: "Email",       url: "mailto:prabhatkrranjan95@gmail.com",                              icon: "FiMail" },
];

export const stats = [
  { value: 6,   suffix: "+", label: "Years Experience" },
  { value: 70,  suffix: "%", label: "Faster Onboarding" },
];

export const aboutBio = `I'm a Senior Full-Stack Engineer with 6+ years of experience designing, building, and scaling web applications end-to-end. At Symbo Insurance and Provakil, I turned complex insurance and legal workflows into config-driven platforms, real-time dashboards, and optimized Node.js APIs — cutting client onboarding time by 70% and reducing redundant network load. Beyond work, I ship live production systems like the QR-Based Complaint Management System for Indira Paryavaran Bhawan, PocketCart, and AI Learning Assistant — combining strict architecture, real-time workflows, and practical AI deployed across AWS and Cloudflare.`;

export const skillCategories = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: "SiJavascript" },
      { name: "TypeScript",        icon: "SiTypescript" },
      { name: "HTML5",             icon: "SiHtml5" },
      { name: "CSS3",              icon: "SiCss" },
      { name: "SQL",               icon: "SiPostgresql" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js",                   icon: "SiReact" },
      { name: "Redux Toolkit / RTK Query",  icon: "SiRedux" },
      { name: "Redux-Saga",                 icon: "SiRedux" },
      { name: "React Hooks",                icon: "SiReact" },
      { name: "Tailwind CSS",               icon: "SiTailwindcss" },
      { name: "Vite",                       icon: "SiVite" },
      { name: "Bootstrap",                  icon: "SiBootstrap" },
    ],
  },
  {
    category: "Backend & AI",
    items: [
      { name: "Node.js",                icon: "SiNodedotjs" },
      { name: "Express.js",             icon: "SiExpress" },
      { name: "REST APIs",              icon: "SiPostman" },
      { name: "Socket.IO / WebSockets", icon: "SiSocketdotio" },
      { name: "Google Gemini API",      icon: "SiGooglegemini" },
      { name: "Zod Validation",         icon: "SiZod" },
      { name: "JWT / Argon2 / OAuth",   icon: "FiLock" },
    ],
  },
  {
    category: "Databases & Storage",
    items: [
      { name: "MongoDB",    icon: "SiMongodb" },
      { name: "Mongoose",   icon: "SiMongodb" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MySQL",      icon: "SiMysql" },
      { name: "Cloudinary", icon: "SiCloudinary" },
    ],
  },
  {
    category: "Cloud, DevOps & Testing",
    items: [
      { name: "AWS (EC2/S3/Lambda)", icon: "FiCloud" },
      { name: "Cloudflare Pages",    icon: "SiCloudflare" },
      { name: "Render",              icon: "SiRender" },
      { name: "Docker",              icon: "SiDocker" },
      { name: "GitHub Actions",      icon: "SiGithubactions" },
      { name: "CI/CD",               icon: "SiCircleci" },
      { name: "Vitest / Supertest",  icon: "SiVitest" },
    ],
  },
  {
    category: "Architecture",
    items: [
      { name: "Config-Driven Systems",    icon: "FiCode" },
      { name: "Layered DI Architecture",  icon: "FiLayers" },
      { name: "Microservices",            icon: "FiCpu" },
      { name: "Modular Design",           icon: "FiBox" },
      { name: "Performance Optimization", icon: "FiZap" },
    ],
  },
];

export const experiences = [
  {
    role: "Software Engineer",
    company: "Symbo Insurance",
    location: "Mumbai",
    period: "2022 – Present",
    bullets: [
      "Architected a config-driven platform with a Node.js/Express service layer and REST APIs to dynamically generate UI, workflows, and third-party integrations — cutting client onboarding time by 70%.",
      "Designed and built a scalable claim tracking system end-to-end: MongoDB schema design, REST API development, and React-based dashboards, improving claim visibility across the org.",
      "Built and optimized backend REST APIs using Node.js and Express, including query optimization and indexing in MongoDB, improving response times for high-volume requests.",
      "Deployed and maintained services on AWS (EC2, S3, Lambda) and configured CloudFront for static asset delivery, improving load times and reliability.",
      "Built modular, reusable frontend architecture using React, Redux, and TypeScript, accelerating feature delivery across multiple product lines.",
      "Improved performance through memoization, lazy loading, and backend response caching, reducing redundant API calls and re-renders.",
      "Led development of dynamic dashboards for claim and agent workflows, integrating real-time backend data feeds.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "Provakil",
    location: "Pune",
    period: "2020 – 2022",
    bullets: [
      "Developed responsive web applications using React, Redux, and JavaScript, backed by RESTful APIs built with Node.js and Express.",
      "Built configurable UI and backend logic for role-based feature personalization, supported by access control on the API layer.",
      "Implemented real-time dashboards to track court proceedings, powered by backend services that aggregated and served data efficiently.",
      "Designed bulk action workflows supporting multi-entity updates via batched API calls, increasing user productivity.",
      "Refactored legacy frontend and backend code, improving API response times and module maintainability.",
      "Integrated third-party APIs to extend platform functionality and improve data accessibility.",
    ],
  },
];

export const featuredProjects = [
  {
    index: "01",
    context: "Symbo Insurance · 2022–Present",
    title: "Config-Driven Platform Engine",
    tagline: "Zero-code client onboarding at scale",
    description:
      "Architected a reusable configuration-driven system with a Node.js/Express service layer to dynamically control UI rendering, API orchestration, and workflow logic. Enabled zero-code client onboarding via versioned REST APIs and reduced network requests through caching and state optimization.",
    tags: ["Node.js", "Express", "React", "AWS EC2/S3/CF", "MongoDB"],
    metrics: ["70% faster onboarding", "20–30% fewer network requests", "AWS EC2 + S3 + CloudFront"],
    bars: [
      { label: "Onboarding Time", value: "−70%", pct: 70, accent: true },
      { label: "Network Calls", value: "−25%", pct: 28, accent: false },
    ],
  },
  {
    index: "02",
    context: "Symbo Insurance · Production",
    title: "Real-Time Claim Tracking System",
    tagline: "Full lifecycle claim visibility",
    description:
      "Designed end-to-end backend services and indexed MongoDB schemas to track the full claim lifecycle via REST APIs. Built a React-based dashboard consuming real-time updates, improving claim transparency and operational visibility across the organization.",
    tags: ["React", "Node.js", "MongoDB", "REST API", "WebSockets", "TypeScript"],
    metrics: ["Real-time claim visibility", "End-to-end system design", "Indexed data pipeline"],
    pipeline: ["MongoDB Schema", "REST + Cache", "Live Dashboard"],
  },
];

export const otherProjects = [
  {
    index: "03",
    featured: true,
    title: "QR-Based Complaint Management System",
    tagline: "Indira Paryavaran Bhawan · MoEFCC, Govt. of India",
    status: "Live · Production",
    description:
      "Enterprise QR-driven facility complaint lodging, tracking, and resolution platform built for Indira Paryavaran Bhawan (Ministry of Environment, Forest and Climate Change). Enables staff to report department-specific issues via a geofenced 3-step wizard with no login required, while giving admins and supervisors an RBAC-scoped portal for end-to-end ticket resolution.",
    highlights: [
      "Public 3-step complaint wizard with 2 km premises location check, mandatory before-photos (up to 3), and daily sequential ticket IDs (T<YYYYMMDD><seq>).",
      "Real-time tracking by Ticket ID, Name, or Intercom across a 5-stage audit lifecycle (OPEN → ASSIGNED → IN-PROGRESS → RESOLVED → CLOSED) with supervisor resolution uploads.",
      "Unified 2-collection MongoDB schema with 3-tier RBAC (Super Admin, Admin, Supervisor), single-pass $facet KPI dashboard, ReDoS-safe search, and printable wing/floor QR generator.",
      "Automated daily 2:00 AM cron job purging 30-day closed tickets and remote Cloudinary assets, paired with centralized error handling and confidential log redaction.",
    ],
    readout: { label: "Lifecycle & Roles", value: "5-Stage · 3-Tier RBAC" },
    tags: ["React 18", "Node.js", "Express", "MongoDB", "Cloudinary", "Tailwind CSS", "JWT / RBAC", "QR & Cron"],
    deployment: "Indira Paryavaran Bhawan · Powered by Suvidha Payments",
    demo: "https://cmsnbcc.com/",
  },
  {
    index: "04",
    title: "PocketCart",
    tagline: "Multi-seller full-stack e-commerce marketplace",
    status: "Live",
    description:
      "Production-grade e-commerce marketplace inspired by Myntra × Flipkart with a strict layered Express 5/TypeScript backend, config-driven React 19/RTK Query frontend, multi-seller price comparison, and real-time Socket.IO chat and order tracking.",
    highlights: [
      "Layered DI architecture (Routes → Controllers → Services → Repositories) across 12 domain modules with Zod validation and Vitest/Supertest tests.",
      "Real-time Socket.IO product chat rooms, live order status tracking, and atomic stock-decrementing checkout with coupons & multi-currency pricing (9 currencies).",
      "Role-guarded Seller & Admin Portal for catalog CRUD, order management, external product import, and PIN/postal code address auto-fill.",
      "Argon2 hashing, rotated HTTP-only refresh cookies, and a single-flight 401 refresh mutex in RTK Query.",
    ],
    readout: { label: "12 Domain Modules", value: "Vitest · Socket.IO" },
    tags: ["TypeScript", "React 19", "Express 5", "MongoDB", "RTK Query", "Socket.IO", "Tailwind CSS"],
    deployment: "Cloudflare Pages · Render · MongoDB Atlas",
    github: "https://github.com/PrabhatKrRanjan/pocket-cart",
    demo: "https://pocket-cart.pages.dev/",
  },
  {
    index: "05",
    title: "AI Learning Assistant",
    tagline: "Gemini-powered multimodal study workspace",
    status: "Live",
    description:
      "Full-stack MERN study platform that transforms PDFs, handwritten note photos (Vision OCR), or any topic into structured chapter-wise study notes, interactive Mermaid diagrams, grounded Q&A chat, flashcards, and graded quizzes.",
    highlights: [
      "3-mode study set ingestion: async per-page PDF parsing, batched Gemini Vision OCR for up to 10 note photos (with Cloudinary rollback cleanup), and Topic Study Packs.",
      "Two-pass chapter notes cached in MongoDB with self-healing Mermaid diagrams, zoom modal, and PDF / offline HTML (embedded SVGs) / Markdown export.",
      "Grounded Q&A chat with hyphenation-aware chunk retrieval & Page/Photo citations, persistent AI Actions history, flashcards, quizzes, and a 10-week study heatmap.",
      "HTTPS transactional email (Brevo/Resend port 443) for Render compatibility, rate limiting, XSS hardening, and route-level code splitting (~85 KB gzipped initial bundle).",
    ],
    readout: { label: "Initial Bundle", value: "~85 KB gzip" },
    tags: ["React 19", "Express 5", "MongoDB", "Gemini AI", "Cloudinary", "Mermaid", "Tailwind CSS"],
    deployment: "Cloudflare Pages · Render · MongoDB Atlas · Cloudinary",
    github: "https://github.com/PrabhatKrRanjan/Ai-Learning-Assistant",
    demo: "https://ai-learning-assistant.pages.dev/",
  },
];

export const education = {
  degree: "B.E., Computer Science",
  institution: "SKN Sinhgad Institute of Technology & Science",
  year: "2019",
};

export const githubUsername = "PrabhatKrRanjan";
