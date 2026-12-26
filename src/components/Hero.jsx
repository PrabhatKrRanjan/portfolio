import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiDownload, FiArrowRight, FiCopy, FiCheck } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';
import { personal, socials as socialData } from '../data/portfolioData';

const iconMap = { FiGithub, FiLinkedin, FiTwitter, SiHackerrank, FiMail };
const socials = socialData.map(item => ({ ...item, Icon: iconMap[item.icon] || FiMail }));

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.42, ease: 'easeOut', delay },
});

const stackFlow = ['React 19 / TS', 'Express 5', 'MongoDB', 'AWS / CF'];

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__left">
          <motion.div {...fadeUp(0.04)} className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>{personal.title.toUpperCase()} · {personal.experienceYears} YEARS</span>
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} className="hero__name">
            Prabhat Kumar<br />Ranjan<span className="hero__period">.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="hero__tagline">
            {personal.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.22)} className="hero__ctas">
            <a
              href="#projects"
              className="btn-primary"
              onClick={e => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Case Studies <FiArrowRight size={14} />
            </a>
            <a href={personal.resumeUrl} download className="btn-outline">
              <FiDownload size={14} /> Download Resume
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hero__copy-btn"
              aria-label="Copy email address"
            >
              {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
              <span>{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
          </motion.div>

          <motion.div {...fadeUp(0.28)} className="hero__meta-row">
            <div className="hero__meta-text">
              <span>{personal.location}</span>
              <span className="hero__meta-sep" aria-hidden="true">·</span>
              <span>{personal.titleSub}</span>
            </div>
            <div className="hero__socials">
              {socials.map(({ label, url, Icon }) => (
                <a
                  key={label}
                  href={url}
                  target={url.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hero__social-link flex-center"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Bento KPI & Systems Footprint Panel */}
        <motion.div
          className="hero__bento"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.18 }}
        >
          <div className="bento-card hero__kpi">
            <span className="hero__kpi-label">EXPERIENCE</span>
            <div className="hero__kpi-value tabular-nums">
              6<span className="hero__kpi-accent">+</span>
            </div>
            <p className="hero__kpi-desc">Years shipping web systems</p>
          </div>

          <div className="bento-card hero__kpi">
            <span className="hero__kpi-label">IMPACT</span>
            <div className="hero__kpi-value tabular-nums">
              70<span className="hero__kpi-accent">%</span>
            </div>
            <p className="hero__kpi-desc">Faster client onboarding</p>
          </div>

          <div className="bento-card hero__footprint">
            <div className="hero__footprint-top">
              <span className="hero__kpi-label">SYSTEMS FOOTPRINT</span>
              <span className="hero__footprint-badge">
                <span className="hero__live-dot" aria-hidden="true" /> PROD
              </span>
            </div>

            <div className="hero__flow" aria-label="Primary technical stack flow">
              {stackFlow.map((item, idx) => (
                <span key={item} className="hero__flow-group">
                  <span className="hero__flow-node">{item}</span>
                  {idx < stackFlow.length - 1 && (
                    <span className="hero__flow-arrow" aria-hidden="true">→</span>
                  )}
                </span>
              ))}
            </div>

            <p className="hero__kpi-desc">
              Live deployments across Symbo Insurance, PocketCart &amp; AI Learning Assistant.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
