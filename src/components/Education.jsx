import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { education } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.42, ease: 'easeOut', delay },
});

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Background</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">Education</motion.h2>
          </div>
          <span className="section-meta">CLASS OF {education.year}</span>
        </div>

        <motion.div {...anim(0.08)} className="education__card bento-card bento-card--hover">
          <div className="education__icon flex-center" aria-hidden="true">
            <FiAward size={22} />
          </div>
          <div className="education__details">
            <h3 className="education__degree">{education.degree}</h3>
            <p className="education__institution">{education.institution}</p>
          </div>
          <span className="education__year tabular-nums">{education.year}</span>
        </motion.div>
      </div>
    </section>
  );
}
