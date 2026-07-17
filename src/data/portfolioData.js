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
  { value: 20,  suffix: "+", label: "Projects Completed" },
  { value: 350, suffix: "+", label: "Git Commits" },
  { value: 260, suffix: "+", label: "HackerRank Problems" },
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
    title: "Meal DB",
    description: "API-driven app that fetches food item data; search by full name or character.",
    tags: ["JavaScript", "REST API", "HTML/CSS"],
    github: "https://github.com/PrabhatKrRanjan/masai-sprint-3",
    demo: "https://prabhatkrranjan.github.io/masai-sprint-3/",
  },
  {
    title: "Guitar",
    description: "Informational site about guitars with a picture gallery and video gallery; fully responsive.",
    tags: ["HTML", "CSS", "Media Queries"],
    github: "https://github.com/PrabhatKrRanjan/masai-sprint-1",
    demo: "https://prabhatkrranjan.github.io/masai-sprint-1/",
  },
  {
    title: "Restaurant Bill Generator",
    description: "Calculates restaurant bills; add/delete/update food items, apply tax and discounts.",
    tags: ["JavaScript", "DOM", "HTML/CSS"],
    github: "https://github.com/PrabhatKrRanjan/masai-sprint-2",
    demo: "https://prabhatkrranjan.github.io/masai-sprint-2/",
  },
  {
    title: "Create Job",
    description: "Job posting app — add company/location, then role and seat details in an editable table.",
    tags: ["JavaScript", "HTML/CSS", "Netlify"],
    github: "https://github.com/PrabhatKrRanjan/masai-sprint-4",
    demo: "https://createjob.netlify.com",
  },
  {
    title: "Stock Watch",
    description: "Search stocks with autosuggest and view interactive stock charts.",
    tags: ["JavaScript", "Charts", "API"],
    github: "https://github.com/PrabhatKrRanjan/stock-watch",
    demo: "https://angry-newton-2c7ac5.netlify.com/",
  },
  {
    title: "Book Management",
    description: "Add books with title/body/category/user details, filter by category, sort by title/date, and comment.",
    tags: ["React", "Node.js", "Netlify"],
    github: "https://github.com/PrabhatKrRanjan/masai-sprint-5",
    demo: "https://add-author-details.netlify.com/login",
  },
];

export const education = {
  degree: "B.E., Computer Science",
  institution: "SKN Sinhgad Institute of Technology & Science",
  year: "2019",
};

export const githubUsername = "PrabhatKrRanjan";
