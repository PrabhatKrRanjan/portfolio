import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';
import { experiences } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Experience</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">Work History</motion.h2>
            <motion.p {...anim(0.1)} className="section-sub">
              6+ years building, optimizing, and scaling production web applications.
            </motion.p>
          </div>
          <span className="section-meta">2020 — PRESENT</span>
        </div>

        <div className="experience__list">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.company}
              {...anim(0.06 + i * 0.08)}
              className="experience__row bento-card"
            >
              <div className="experience__aside">
                <span className="experience__period tabular-nums">{exp.period}</span>
                <span className="experience__location">
                  <FiMapPin size={12} aria-hidden="true" /> {exp.location}
                </span>
              </div>

              <div className="experience__content">
                <div className="experience__header">
                  <h3 className="experience__role">{exp.role}</h3>
                  <span className="experience__company">{exp.company}</span>
                </div>

                <ul className="experience__bullets">
                  {exp.bullets.map((bullet, bi) => (
                    <li key={bi} className="experience__bullet">
                      <span className="experience__bullet-dash" aria-hidden="true">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
