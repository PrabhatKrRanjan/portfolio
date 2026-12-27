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
      "Onboarding a new insurance client used to mean changing frontend screens, workflow logic, and backend integrations every single time. I built a config-driven platform where those rules live in configuration and are served through Node.js/Express APIs, so new clients go live with minimal code changes.",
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
      "Operations teams and agents lacked a single clear view of where a claim stood from filing to payout. I built the tracking flow from the database up to the dashboard so everyone sees live status changes without chasing updates manually.",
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
      "Facility complaints at Indira Paryavaran Bhawan (Ministry of Environment, Forest and Climate Change) are much easier to resolve when staff can report them right from the spot. I built a web app where anyone inside the building scans a wing/floor QR code, uploads photos in under a minute with no login, and tracks the ticket until a supervisor fixes it and an admin closes it.",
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
      "Most sample e-commerce repos stop at a product grid and cart. I built PocketCart to tackle the harder parts of real commerce: comparing multiple sellers on the same product, live order tracking, seller inventory management, and clean auth handling.",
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
      "I wanted a study tool that works with whatever material someone already has: a dense PDF, photos of handwritten notebook pages, or just a topic name. It turns that input into structured notes, diagrams, flashcards, and quizzes you can actually revise from.",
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
