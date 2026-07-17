import { motion } from 'framer-motion';
import { education } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Background</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">Education</motion.h2>

        <motion.div {...anim(0.16)} className="education__card glass-card interactive-card">
          <div className="education__icon flex-center" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <div className="education__details">
            <h3 className="education__degree">{education.degree}</h3>
            <p className="education__institution">{education.institution}</p>
            <span className="education__year">{education.year}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
