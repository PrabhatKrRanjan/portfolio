import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';
import { personal } from '../data/portfolioData';

const socials = [
  { label: 'GitHub',     url: 'https://github.com/PrabhatKrRanjan',                           Icon: FiGithub },
  { label: 'LinkedIn',   url: 'https://www.linkedin.com/in/prabhat-kumar-ranjan-27369b141/',  Icon: FiLinkedin },
  { label: 'Twitter',    url: 'https://twitter.com/Prabhatkrumar',                            Icon: FiTwitter },
  { label: 'HackerRank', url: 'https://www.hackerrank.com/PrabhatKrRanjan',                   Icon: SiHackerrank },
  { label: 'Email',      url: `mailto:${personal.email}`,                                     Icon: FiMail },
];

const v = (delay = 0) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: 'easeOut', delay },
});

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__content">
          <motion.div {...v(0.1)} className="hero__badge">
            <span className="hero__badge-dot" />
            Available for opportunities
          </motion.div>

          <motion.h1 {...v(0.2)} className="hero__name">
            Prabhat Kumar{' '}
            <span className="hero__name-accent">Ranjan</span>
          </motion.h1>

          <motion.div {...v(0.3)} className="hero__title">
            <span className="gradient-text">{personal.title}</span>
            <span className="hero__title-sep">·</span>
            <span className="hero__title-sub">{personal.titleSub}</span>
          </motion.div>

          <motion.p {...v(0.35)} className="hero__tagline">
            {personal.tagline}
          </motion.p>

          <motion.div {...v(0.4)} className="hero__location">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {personal.location}
          </motion.div>

          <motion.div {...v(0.45)} className="hero__ctas">
            <a
              href="#projects"
              className="btn-primary flex-center"
              onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              View Projects <FiArrowDown size={14} />
            </a>
            <a href={personal.resumeUrl} download className="btn-outline flex-center">
              <FiDownload size={14} /> Download Resume
            </a>
          </motion.div>

          <motion.div {...v(0.5)} className="hero__socials">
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

        {/* Decorative code card */}
        <motion.div
          className="hero__code-card glass-card"
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.5, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <div className="hero__code-dots"><span /><span /><span /></div>
          <pre className="hero__code-body"><code>{`const engineer = {
  name: "Prabhat Kr Ranjan",
  stack: ["React", "Node.js", "AWS"],
  experience: "5+ years",

  passion: "Crafting scalable
            systems that matter",

  at: "Symbo Insurance",
  open: true, // to opportunities 🚀
};`}</code></pre>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} />
        </motion.div>
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
