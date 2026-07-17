import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';
import { personal } from '../data/portfolioData';
import profileImg from '../assets/prabhat.png';

const socials = [
  { label: 'GitHub',     url: 'https://github.com/PrabhatKrRanjan',                           Icon: FiGithub },
  { label: 'LinkedIn',   url: 'https://www.linkedin.com/in/prabhat-kumar-ranjan-27369b141/',  Icon: FiLinkedin },
  { label: 'Twitter',    url: 'https://twitter.com/Prabhatkrumar',                            Icon: FiTwitter },
  { label: 'HackerRank', url: 'https://www.hackerrank.com/PrabhatKrRanjan',                   Icon: SiHackerrank },
  { label: 'Email',      url: `mailto:${personal.email}`,                                     Icon: FiMail },
];

const carouselTitles = [
  "Full Stack Software Engineer",
  "React & Frontend Architect",
  "Node.js & API Developer",
];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (subIndex === carouselTitles[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % carouselTitles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setText(carouselTitles[index].substring(0, subIndex));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <span className="hero__typewriter">
      {text}
      <span className="hero__typewriter-cursor">|</span>
    </span>
  );
}

const itemVariants = (delay = 0) => ({
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Ambient backgrounds */}
      <div className="hero__grid-mesh" aria-hidden="true" />
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__content">
          <motion.div {...itemVariants(0.05)} className="hero__avatar-container">
            <img src={profileImg} alt="Prabhat Kumar Ranjan" className="hero__avatar-img" />
          </motion.div>

          <motion.div {...itemVariants(0.1)} className="hero__badge">
            <span className="hero__badge-dot" />
            Available for new opportunities
          </motion.div>

          <motion.h1 {...itemVariants(0.2)} className="hero__name">
            Prabhat Kumar <span className="hero__name-accent gradient-text">Ranjan</span>
          </motion.h1>

          <motion.div {...itemVariants(0.3)} className="hero__title">
            <Typewriter />
          </motion.div>

          <motion.p {...itemVariants(0.35)} className="hero__tagline">
            I craft configuration-driven platforms, build scalable RESTful backend services, 
            and design clean, modular React frontends optimized for real-world performance.
          </motion.p>

          <motion.div {...itemVariants(0.4)} className="hero__location">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {personal.location}
          </motion.div>

          <motion.div {...itemVariants(0.45)} className="hero__ctas">
            <a
              href="#projects"
              className="btn-primary flex-center"
              onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Explore Projects <FiArrowDown size={14} />
            </a>
            <a href={personal.resumeUrl} download className="btn-outline flex-center">
              <FiDownload size={14} /> Download Resume
            </a>
          </motion.div>

          <motion.div {...itemVariants(0.5)} className="hero__socials">
            {socials.map(({ label, url, Icon }) => (
              <a
                key={label}
                href={url}
                target={url.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="hero__social-link flex-center"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Interactive floating code viewer */}
        <motion.div
          className="hero__code-card glass-card"
          initial={{ opacity: 0, x: 25, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.45, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <div className="hero__code-dots"><span /><span /><span /></div>
          <pre className="hero__code-body"><code>{`const developer = {
            name: "Prabhat Kumar Ranjan",
            role: "Full Stack Engineer",
            experience: "5+ Years",
  
            stack: {
              frontend: ["React.js", "TypeScript", "Redux"],
              backend:  ["Node.js", "Express", "REST APIs"],
              database: ["MongoDB", "PostgreSQL", "SQL"],
              cloud:    ["AWS EC2/S3/Lambda"]
            },
 
            motto: () => "Translate complex requirements into
                          clean, high-performance web apps.",

            openToOpportunities: true, // 🚀
        };`}</code></pre>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FiArrowDown size={15} />
        </motion.div>
        <span>Scroll Down</span>
      </motion.div>
    </section>
  );
}
