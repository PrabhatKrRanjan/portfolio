// ============================================================
// portfolioData.js — All portfolio content in one place
// ============================================================

import resumePdf from '../assets/Prabhat-Resume.pdf';

export const personal = {
  name: "Prabhat Kumar Ranjan",
  title: "Full-Stack Software Engineer",
  titleSub: "React · Node.js · TypeScript · MongoDB",
  location: "Patna, India",
  experienceYears: "6+",
  tagline:
    "I build full-stack web apps end-to-end, from fast, reusable React interfaces to clean Node.js APIs and MongoDB data models that stay simple to maintain.",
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

export const aboutBio = `Full-Stack Software Engineer with 6+ years of experience building production web apps using React, TypeScript, Node.js, and MongoDB. At Symbo Insurance, built a config-driven platform that enables zero-code onboarding for standard partners, cutting overall onboarding time by 70%. Reduced redundant network requests by 20–30% by caching API responses in localStorage and reusing them on back navigation. Previously built live High Court, Supreme Court, and District Court hearing dashboards at Provakil.`;

export const skillCategories = [
  {
    category: "Frontend",
    items: [
      { name: "React.js",                  icon: "SiReact" },
      { name: "React Query",               icon: "SiReact" },
      { name: "Redux Toolkit",             icon: "SiRedux" },
      { name: "Redux-Saga",                icon: "SiRedux" },
      { name: "React Hooks",               icon: "SiReact" },
      { name: "Tailwind CSS",              icon: "SiTailwindcss" },
      { name: "Vite",                      icon: "SiVite" },
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      { name: "Node.js",                icon: "SiNodedotjs" },
      { name: "Express.js",             icon: "SiExpress" },
      { name: "REST APIs",              icon: "SiPostman" },
      { name: "Socket.IO / WebSockets", icon: "SiSocketdotio" },
      { name: "Zod Validation",         icon: "SiZod" },
      { name: "JWT / bcrypt / OAuth",   icon: "FiLock" },
      { name: "Google Gemini API",      icon: "SiGooglegemini" },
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
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: "SiJavascript" },
      { name: "TypeScript",        icon: "SiTypescript" },
      { name: "SQL",               icon: "SiPostgresql" },
      { name: "HTML5",             icon: "SiHtml5" },
      { name: "CSS3",              icon: "SiCss" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "Cloudflare (Pages, Workers, DNS)", icon: "SiCloudflare" },
      { name: "Render",                           icon: "SiRender" },
      { name: "AWS (EC2, S3)",                    icon: "FiCloud" },
      { name: "Docker",                           icon: "SiDocker" },
      { name: "GitHub Actions",                   icon: "SiGithubactions" },
      { name: "CI/CD",                            icon: "SiCircleci" },
    ],
  },
  {
    category: "Architecture",
    items: [
      { name: "Config-Driven Systems", icon: "FiCode" },
      { name: "Layered Architecture",  icon: "FiLayers" },
      { name: "Microservices",         icon: "FiCpu" },
      { name: "Response Caching",      icon: "FiZap" },
      { name: "Scheduled Jobs",        icon: "FiBox" },
    ],
  },
];

export const experiences = [
  {
    role: "Software Engineer",
    company: "Symbo Insurance",
    location: "Mumbai",
    period: "Apr 2022 – Present",
    bullets: [
      "Built a config-driven platform combining a React frontend and a Node.js/Express backend so product forms, workflows, and partner integrations load from configuration, enabling zero-code onboarding for standard partners and cutting overall onboarding time by 70%.",
      "Designed and built a claim tracking system covering both backend APIs, MongoDB data models, and live React dashboards, giving teams clear visibility from filing to closure.",
      "Cut redundant network requests by 20–30% by caching API responses in localStorage using ls-cache with TTL (expiry) support, avoiding repeat calls on back navigation.",
      "Improved page and API performance through memoization, lazy loading, and MongoDB query indexing.",
      "Moved third-party API keys off the frontend and proxied external requests through the backend, keeping credentials out of browser network calls.",
      "Built reusable, config-based React, Redux, and TypeScript modules and journeys across motor, health, term, and embedded insurance, allowing new partners to go live quickly through configuration alone.",
      "Worked with AWS (EC2 and S3) for hosting application instances and storing files and static assets reliably.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "Provakil",
    location: "Pune",
    period: "Oct 2020 – Mar 2022",
    bullets: [
      "Designed and built a live courtroom hearings dashboard in React to track High Court, Supreme Court, and District Court sessions, showing courtroom numbers, sitting judges, and respondent vs. petitioner details in real time.",
      "Developed responsive web applications using React, Redux, and JavaScript, connected to Node.js and Express APIs.",
      "Built configurable UI flows for role-based feature access so different users saw only the tools relevant to their role.",
      "Built a bulk configuration tool letting teams create, copy, edit, and apply partner configurations across multiple records at once instead of updating them one by one.",
      "Refactored older frontend components to improve page speed and make modules easier to maintain.",
      "Integrated third-party APIs and handled light backend updates to keep case data accurate and up to date.",
    ],
  },
];

export const featuredProjects = [
  {
    index: "01",
    context: "Symbo Insurance · Apr 2022 – Present",
    title: "Config-Driven Platform Engine",
    tagline: "Zero-code onboarding for standard partners, faster config setup for custom ones",
    description:
      "A configuration-driven insurance platform combining a React frontend and a Node.js/Express backend. Product forms, workflow steps, and partner integrations load from configuration, letting standard partners go live with zero code changes while speeding up custom partner setups.",
    highlights: [
      {
        label: "Dynamic UI",
        text: "React reads product and workflow configs from versioned REST APIs to render forms, steps, and screen logic automatically instead of hardcoding each partner flow.",
      },
      {
        label: "Backend & caching",
        text: "Built the Node.js and Express service layer that validates configs, connects partner integrations, and caches common responses to avoid repeat lookups.",
      },
      {
        label: "API security",
        text: "Moved third-party API keys off the frontend and proxied external requests through the backend so sensitive credentials never appear in browser network calls.",
      },
      {
        label: "Outcome",
        text: "Cut overall partner onboarding time by 70% and reduced redundant network requests by 20–30%.",
      },
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "AWS (EC2, S3)"],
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
      "An internal claim tracking application built to give agents and operations teams one clear view of every claim from filing to closure. It connects MongoDB data models, Node.js REST APIs, and a React dashboard so teams can filter claims, check progress, and see status updates live.",
    highlights: [
      {
        label: "Data model",
        text: "Designed the MongoDB structure and indexes to store the full claim lifecycle and keep status lookups fast as ticket volume grew.",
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
    pipeline: ["MongoDB Data", "REST + Cache", "Live Dashboard"],
  },
];

export const otherProjects = [
  {
    index: "03",
    featured: true,
    title: "QR-Based Complaint Management System (IPB CMS)",
    tagline: "Indira Paryavaran Bhawan · MoEFCC, Govt. of India",
    status: "Live · Production",
    description:
      "A web app built for Indira Paryavaran Bhawan (Ministry of Environment, Forest and Climate Change) with two parts: a public portal where staff scan a QR code to report or track building complaints without logging in, and a role-based admin portal where teams assign, resolve, and close those tickets.",
    highlights: [
      {
        label: "Public reporting & location check",
        text: "Scanning a QR code opens a page with options to file or track a complaint. Before a complaint can be submitted, the app verifies the user is inside the building premises and blocks requests from outside.",
      },
      {
        label: "Simple 3-step form",
        text: "Inside the premises, users enter their name and intercom number, choose the department, describe the issue, and attach photos to raise a complaint and receive a ticket ID.",
      },
      {
        label: "Live tracking & feedback",
        text: "Users can check complaint status anytime using their ticket ID, name, or intercom number, and leave a review once the ticket is closed.",
      },
      {
        label: "Role-based resolution flow",
        text: "In the admin portal, admins assign open complaints to staff. Staff mark work in progress and resolve tickets with a resolution photo, after which admins review the work, add comments, and close the ticket.",
      },
    ],
    readout: { label: "Access Flow", value: "Public QR + Role-Based Portal" },
    tags: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "Tailwind CSS"],
    deployment: "Indira Paryavaran Bhawan · Powered by Suvidha Payments",
    demo: "https://cmsnbcc.com/",
  },
  {
    index: "04",
    title: "PocketCart",
    tagline: "Full-Stack E-Commerce Marketplace",
    status: "Live",
    description:
      "PocketCart is a full-stack online shopping marketplace covering the full order journey. Shoppers can browse by category or search with quick suggestions, compare prices and delivery times to pick the best seller, save favorites, add items to the cart, apply coupons, place orders, and track delivery status in real time.",
    highlights: [
      {
        label: "Categories & shopping flow",
        text: "Clean category navigation, product galleries with zoom, seller price and delivery comparison, wishlist, shopping cart, coupons, and address auto-fill using PIN codes.",
      },
      {
        label: "Live chat & order tracking",
        text: "Real-time chat on product pages lets buyers ask questions instantly, and order statuses update live from placement through delivery.",
      },
      {
        label: "Seller & admin tools",
        text: "Includes a separate portal to add or edit products, manage categories, update order progress, and review sales summaries, backed by a well-organized Node.js API and secure login.",
      },
    ],
    readout: { label: "Core Features", value: "Multi-Seller · Live Chat" },
    tags: ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Socket.IO", "Tailwind CSS"],
    deployment: "Cloudflare Pages · Render · MongoDB Atlas",
    github: "https://github.com/PrabhatKrRanjan/pocket-cart",
    demo: "https://pocket-cart.pages.dev/",
  },
  {
    index: "05",
    title: "AI Learning Assistant",
    tagline: "AI-Powered Study & Revision App",
    status: "Live",
    description:
      "A full-stack study app that helps students and developers turn their own learning material into clear revision guides. Users can upload a PDF, add photos of handwritten notes, or simply type a topic name to get structured notes, diagrams, flashcards, and practice quizzes.",
    highlights: [
      {
        label: "Three ways to start",
        text: "Works with uploaded PDFs, up to 10 photos of handwritten notes (converted to text using AI vision), or any topic name typed by the learner.",
      },
      {
        label: "Notes, diagrams & Q&A",
        text: "Creates chapter-by-chapter notes with easy visual diagrams, saves past summaries, and lets users ask questions with answers pointing back to the right page or photo.",
      },
      {
        label: "Practice & reliable hosting",
        text: "Generates flashcards and graded quizzes with a study activity tracker, exports notes to PDF or Markdown, saves generated notes to avoid repeat AI costs, and sends emails smoothly in production.",
      },
    ],
    readout: { label: "Study Modes", value: "PDF · Note Photos · Topic" },
    tags: ["React", "Node.js", "Express", "MongoDB", "Google Gemini AI", "Cloudinary", "Tailwind CSS"],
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
