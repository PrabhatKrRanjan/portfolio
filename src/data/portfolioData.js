// ============================================================
// portfolioData.js — All portfolio content in one place
// ============================================================

import resumePdf from '../assets/Prabhat-Resume.pdf';

export const personal = {
  name: "Prabhat Kumar Ranjan",
  title: "Full Stack Software Engineer",
  titleSub: "React · Node.js · AWS",
  location: "Patna, India",
  tagline:
    "I architect and ship scalable web applications — from cloud-deployed Node.js APIs to high-performance React frontends — with 5+ years turning complex requirements into clean, maintainable systems.",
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
  { value: 5,   suffix: "+", label: "Years Experience" },
];

export const aboutBio = `I'm a Full Stack Software Engineer with 5+ years of experience designing and building scalable web applications across the MERN stack. From architecting configuration-driven platforms that slashed client onboarding time by 70%, to optimizing MongoDB queries that dramatically cut API response times — I thrive at the intersection of elegant code and real business impact. I'm equally at home in a React component tree, an Express route handler, or an AWS console.`;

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
      { name: "React.js",      icon: "SiReact" },
      { name: "Redux",         icon: "SiRedux" },
      { name: "Redux-Saga",    icon: "SiRedux" },
      { name: "React Hooks",   icon: "SiReact" },
      { name: "Tailwind CSS",  icon: "SiTailwindcss" },
      { name: "Bootstrap",     icon: "SiBootstrap" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js",       icon: "SiNodedotjs" },
      { name: "Express.js",    icon: "SiExpress" },
      { name: "REST APIs",     icon: "SiPostman" },
      { name: "JWT / OAuth",   icon: "FiLock" },
      { name: "Microservices", icon: "FiCpu" },
      { name: "WebSockets",    icon: "SiSocketdotio" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MongoDB",    icon: "SiMongodb" },
      { name: "MySQL",      icon: "SiMysql" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "Mongoose",   icon: "SiMongodb" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS (EC2/S3/Lambda)", icon: "FiCloud" },
      { name: "Docker",              icon: "SiDocker" },
      { name: "GitHub Actions",      icon: "SiGithubactions" },
      { name: "CI/CD",               icon: "SiCircleci" },
    ],
  },
  {
    category: "Architecture",
    items: [
      { name: "Config-Driven Systems",    icon: "FiCode" },
      { name: "Modular Design",           icon: "FiBox" },
      { name: "Performance Optimization", icon: "FiZap" },
      { name: "Scalable Systems",         icon: "SiGooglecloud" },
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
    title: "Config-Driven Platform Engine",
    tagline: "Zero-code client onboarding at scale",
    description:
      "Designed a reusable configuration-based system, with a Node.js/Express backend, to control UI rendering, API orchestration, and workflow logic. Enabled zero-code client onboarding via versioned REST APIs, drastically reducing engineering effort and deployment time. Deployed on AWS (EC2 + S3 + CloudFront), reducing network requests by 20–30% through caching and optimized state management.",
    tags: ["Node.js", "Express", "React", "AWS", "MongoDB", "Config-Driven"],
    metrics: ["70% less onboarding time", "20–30% fewer network requests", "AWS EC2 + S3 + CloudFront"],
  },
  {
    title: "Real-Time Claim Tracking System",
    tagline: "Full lifecycle claim visibility",
    description:
      "Designed backend services and MongoDB data models to track the full claim lifecycle, exposed via REST APIs. Built a React-based visualization layer consuming real-time backend updates, improving transparency and trust. Optimized both API and frontend performance to ensure seamless real-time updates.",
    tags: ["React", "Node.js", "MongoDB", "REST API", "WebSockets", "TypeScript"],
    metrics: ["Real-time claim visibility", "End-to-end system design", "Optimized data pipeline"],
  },
];

export const otherProjects = [
  {
    title: "PocketCart",
    tagline: "Multi-seller full-stack e-commerce marketplace",
    status: "Full-Stack · Live",
    description:
      "Production-grade e-commerce marketplace inspired by Myntra × Flipkart with a strict layered Express 5/TypeScript backend, config-driven React 19/RTK Query frontend, multi-seller price comparison, and real-time Socket.IO chat and order tracking.",
    highlights: [
      "Layered DI architecture (Routes → Controllers → Services → Repositories) across 12 domain modules with Zod validation and Vitest/Supertest tests.",
      "Real-time Socket.IO product chat rooms, live order status tracking, and atomic stock-decrementing checkout with coupons & multi-currency pricing (9 currencies).",
      "Role-guarded Seller & Admin Portal for catalog CRUD, order management, external product import, and PIN/postal code address auto-fill.",
      "Argon2 hashing, rotated HTTP-only refresh cookies, and a single-flight 401 refresh mutex in RTK Query.",
    ],
    tags: ["TypeScript", "React 19", "Node.js", "Express 5", "MongoDB", "Redux Toolkit", "Socket.IO", "Tailwind CSS"],
    deployment: "Cloudflare Pages · Render · MongoDB Atlas",
    github: "https://github.com/PrabhatKrRanjan/pocket-cart",
    demo: "https://pocket-cart.pages.dev/",
  },
  {
    title: "AI Learning Assistant",
    tagline: "Gemini-powered multimodal study workspace",
    status: "Full-Stack · AI · Live",
    description:
      "Full-stack MERN study platform that transforms PDFs, handwritten note photos (Vision OCR), or any topic into structured chapter-wise study notes, interactive Mermaid diagrams, grounded Q&A chat, flashcards, and graded quizzes.",
    highlights: [
      "3-mode study set ingestion: async per-page PDF parsing, batched Gemini Vision OCR for up to 10 note photos (with Cloudinary rollback cleanup), and Topic Study Packs.",
      "Two-pass chapter notes cached in MongoDB with self-healing Mermaid diagrams, zoom modal, and PDF / offline HTML (embedded SVGs) / Markdown export.",
      "Grounded Q&A chat with hyphenation-aware chunk retrieval & Page/Photo citations, persistent AI Actions history, flashcards, quizzes, and a 10-week study heatmap.",
      "HTTPS transactional email (Brevo/Resend port 443) for Render compatibility, rate limiting, XSS hardening, and route-level code splitting (~85 KB gzipped initial bundle).",
    ],
    tags: ["React 19", "Node.js", "Express 5", "MongoDB", "Google Gemini", "Cloudinary", "Mermaid", "Tailwind CSS"],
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
