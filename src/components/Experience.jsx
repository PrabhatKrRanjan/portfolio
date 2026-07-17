import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiCheck } from 'react-icons/fi';
import { experiences } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Work History</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">Experience</motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          Where I've built, shipped, and scaled real-world products.
        </motion.p>

        <div className="experience__timeline">
          <div className="experience__line" aria-hidden="true" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              {...anim(0.1 + i * 0.12)}
              className={`experience__item ${i % 2 === 0 ? 'experience__item--left' : 'experience__item--right'}`}
            >
              <div className="experience__dot" aria-hidden="true">
                <div className="experience__dot-inner" />
              </div>

              <div className="experience__card glass-card interactive-card">
                <div className="experience__card-header">
                  <div>
                    <h3 className="experience__role">{exp.role}</h3>
                    <div className="experience__company">{exp.company}</div>
                  </div>
                  <div className="experience__meta">
                    <span className="experience__meta-item"><FiMapPin size={11} />{exp.location}</span>
                    <span className="experience__meta-item experience__meta-item--period"><FiCalendar size={11} />{exp.period}</span>
                  </div>
                </div>
                <ul className="experience__bullets">
                  {exp.bullets.map((bullet, bi) => (
                    <li key={bi} className="experience__bullet">
                      <FiCheck className="experience__bullet-icon" size={13} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
