import { motion } from 'framer-motion';
import { FiArrowUpRight, FiCheck, FiGlobe } from 'react-icons/fi';
import { otherProjects } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

export default function OtherProjects() {
  return (
    <section id="other-projects" className="section other-projects">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Full-Stack Builds</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">Projects</motion.h2>
            <motion.p {...anim(0.1)} className="section-sub">
              Independent full-stack applications built with production architecture and deployed live.
            </motion.p>
          </div>
          <span className="section-meta">02 LIVE APPS</span>
        </div>

        <div className="other__grid">
          {otherProjects.map((project, i) => (
            <motion.article
              key={project.title}
              {...anim(0.08 + i * 0.08)}
              className="other__card bento-card bento-card--hover"
            >
              <div className="other__card-top">
                <div className="other__status">
                  <span className="other__index">{project.index}</span>
                  <span className="featured__sep" aria-hidden="true">·</span>
                  <span className="other__live-dot" aria-hidden="true" />
                  <span>{project.status.toUpperCase()}</span>
                </div>

                <div className="other__links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="other__action-link"
                  >
                    Code <FiArrowUpRight size={13} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="other__action-link other__action-link--primary"
                  >
                    Live <FiArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="other__header">
                <h3 className="other__title">{project.title}</h3>
                {project.tagline && <p className="other__tagline">{project.tagline}</p>}
              </div>

              <p className="other__desc">{project.description}</p>

              {project.readout && (
                <div className="other__readout">
                  <span className="other__readout-label">{project.readout.label}</span>
                  <span className="other__readout-value">{project.readout.value}</span>
                </div>
              )}

              {project.highlights?.length > 0 && (
                <ul className="other__highlights">
                  {project.highlights.map((item, hi) => (
                    <li key={hi} className="other__highlight">
                      <FiCheck className="other__highlight-icon" size={13} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="other__footer">
                {project.deployment && (
                  <div className="other__deployment">
                    <FiGlobe size={12} aria-hidden="true" />
                    <span>{project.deployment}</span>
                  </div>
                )}
                <div className="other__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
