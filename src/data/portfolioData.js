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
    "I build full-stack web applications with React, TypeScript, Node.js, and AWS. Most of my work is turning tricky business workflows into systems that are easy to configure, fast to use, and simple to maintain.",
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

export const aboutBio = `I'm a Full-Stack Software Engineer with 6+ years of experience building web applications from database to UI. At Symbo Insurance and Provakil, I worked on insurance and legal platforms where small rule changes used to require heavy code updates. Moving those workflows into config-driven APIs cut client onboarding time by 70% and reduced unnecessary network requests. Outside of my day job, I enjoy taking full projects all the way to production — like the QR complaint portal used at Indira Paryavaran Bhawan, a multi-seller marketplace (PocketCart), and a Gemini-powered study app (AI Learning Assistant).`;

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
    tagline: "Go live with new clients using config instead of code changes",
    description:
      "A configuration-driven insurance platform where client screens, forms, workflow steps, and third-party integrations are all driven by config served through Node.js and Express APIs. It lets the team onboard new insurance partners and adjust product rules quickly without rewriting frontend or backend code for every client.",
    highlights: [
      {
        label: "Dynamic UI",
        text: "React reads product and workflow configs from versioned REST APIs to render forms, steps, and screen logic automatically instead of hardcoding each client flow.",
      },
      {
        label: "Backend & caching",
        text: "Built the Node.js and Express service layer that validates configs, connects third-party integrations, and caches common responses to avoid repeat lookups.",
      },
      {
        label: "Deployment",
        text: "Hosted on AWS (EC2, S3, and CloudFront) so static assets load fast from the edge while API traffic stays dependable.",
      },
      {
        label: "Outcome",
        text: "Cut client onboarding time by 70% and reduced redundant network requests by 20–30%.",
      },
    ],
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
    tagline: "One live view of a claim from filing to closure",
    description:
      "An internal claim tracking application built to give agents and operations teams one clear view of every claim from filing to closure. It connects MongoDB data models, Node.js REST APIs, and a React dashboard so teams can filter claims, check progress, and see status updates live without manual follow-ups.",
    highlights: [
      {
        label: "Data model",
        text: "Designed the MongoDB schema and indexes to store the full claim lifecycle and keep status lookups fast as ticket volume grew.",
      },
      {
        label: "API & live updates",
        text: "Built Node.js and Express APIs that feed real-time status changes to the frontend instead of relying on manual refreshes.",
      },
      {
        label: "Dashboard",
        text: "Created modular React and TypeScript views where agents and ops teams can filter, inspect, and act on claims in one place.",
      },
      {
        label: "Performance",
        text: "Added memoization, lazy loading, and response caching to cut down unnecessary re-renders and duplicate API calls.",
      },
    ],
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "REST API", "WebSockets"],
    metrics: ["Real-time claim visibility", "Indexed MongoDB schema", "Modular React UI"],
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
      "A QR-based complaint management web app built for Indira Paryavaran Bhawan (Ministry of Environment, Forest and Climate Change). Staff scan a QR code on their wing or floor to report housekeeping, maintenance, or horticulture issues with photos in under a minute, and no login is needed. Admins and supervisors manage the full ticket lifecycle in a role-based portal until each issue is resolved and closed.",
    highlights: [
      {
        label: "Public reporting",
        text: "A 3-step form collects name and intercom, department/wing/floor details, and 1–3 before-photos. It checks that the user is within a 2 km premises radius and issues a daily sequential ticket ID (like T202609070001).",
      },
      {
        label: "Tracking & resolution",
        text: "Anyone can search by Ticket ID, name, or intercom to see a 5-stage history (OPEN → ASSIGNED → IN-PROGRESS → RESOLVED → CLOSED). Assigned supervisors verify their intercom to upload after-photos once fixed.",
      },
      {
        label: "Admin portal & QR tool",
        text: "Uses a 2-collection MongoDB setup (users, complaints) with 3 roles (super_admin, admin, supervisor), a single $facet query for dashboard KPIs, and a built-in generator for printable wing/floor QR codes.",
      },
      {
        label: "Storage & cleanup",
        text: "Uploads photos to Cloudinary from memory, masks sensitive fields in logs, and runs a daily 2 AM cron job that deletes closed tickets older than 30 days along with their remote images.",
      },
    ],
    readout: { label: "Lifecycle & Roles", value: "5-Stage · 3-Tier RBAC" },
    tags: ["React 18", "Node.js", "Express", "MongoDB", "Cloudinary", "Tailwind CSS", "JWT / RBAC", "QR & Cron"],
    deployment: "Indira Paryavaran Bhawan · Powered by Suvidha Payments",
    demo: "https://cmsnbcc.com/",
  },
  {
    index: "04",
    title: "PocketCart",
    tagline: "Multi-seller marketplace modeled on Myntra & Flipkart",
    status: "Live",
    description:
      "PocketCart is a full-stack multi-seller e-commerce marketplace inspired by Myntra and Flipkart. Shoppers can browse departments, compare prices and delivery times across sellers for the same product, chat live on product pages, apply coupons, and track orders in real time. It also includes a separate Seller and Admin portal for managing products, inventory, categories, and order fulfillment.",
    highlights: [
      {
        label: "Shopping flow",
        text: "Department mega-menus, debounced search autocomplete, multi-seller price comparison, PIN/postal code address auto-fill, coupons, and 9-currency display (stored in USD cents, shown in INR by default).",
      },
      {
        label: "Real-time features",
        text: "Socket.IO rooms power live product-page chat with typing indicators and instant order status updates from PLACED through DELIVERED.",
      },
      {
        label: "Backend structure",
        text: "Built with Express 5 and TypeScript across 12 feature modules split into Routes, Controllers, Services, and Repositories. Zod checks inputs, stock updates atomically at checkout, and Vitest/Supertest cover core flows.",
      },
      {
        label: "Auth & seller portal",
        text: "Uses Argon2 password hashing, rotated HTTP-only refresh cookies, and a single-flight 401 refresh lock in RTK Query so parallel calls never log users out. Includes a role-guarded Seller & Admin portal.",
      },
    ],
    readout: { label: "12 Feature Modules", value: "Vitest · Socket.IO" },
    tags: ["TypeScript", "React 19", "Express 5", "MongoDB", "RTK Query", "Socket.IO", "Tailwind CSS"],
    deployment: "Cloudflare Pages · Render · MongoDB Atlas",
    github: "https://github.com/PrabhatKrRanjan/pocket-cart",
    demo: "https://pocket-cart.pages.dev/",
  },
  {
    index: "05",
    title: "AI Learning Assistant",
    tagline: "Turn PDFs, note photos, or topics into study guides",
    status: "Live",
    description:
      "AI Learning Assistant is a full-stack study app that helps learners turn their own material into structured revision guides. You can upload a PDF, snap photos of handwritten notes, or enter a topic name, and the app builds chapter-wise notes, visual diagrams, flashcards, and quizzes, along with a chat assistant that cites the exact page or photo behind each answer.",
    highlights: [
      {
        label: "3 input modes",
        text: "Accepts PDFs (parsed page-by-page in the background), up to 10 note photos (transcribed in batches with Gemini Vision OCR, rolling back Cloudinary uploads on error), or Topic Packs built from scratch.",
      },
      {
        label: "Notes & diagrams",
        text: "A two-pass Gemini pipeline maps chapters first, then generates detailed or quick-revision notes cached in MongoDB so quota is not spent twice. Includes auto-repaired Mermaid diagrams and exports to PDF, offline HTML, or Markdown.",
      },
      {
        label: "Grounded Q&A & practice",
        text: "Chat pulls matching chunks with Page/Photo citations (using hyphen-aware keyword search instead of a costly vector DB). Saves summaries and explanations, creates flashcards and graded quizzes, and tracks a 10-week study heatmap.",
      },
      {
        label: "Hosting trade-offs",
        text: "Because Render free tier blocks SMTP ports (25/465/587), emails go over HTTPS via Brevo/Resend (port 443). Lazy-loaded routes keep the initial JS bundle around 85 KB gzipped, with rate limiting and XSS escaping.",
      },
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
