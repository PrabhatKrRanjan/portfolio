import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCheck, FiGlobe } from 'react-icons/fi';
import { otherProjects } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: 'easeOut', delay },
});

export default function OtherProjects() {
  return (
    <section id="other-projects" className="section other-projects">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Personal Projects</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">Other Projects</motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          Full-stack applications architected end-to-end and deployed live.
        </motion.p>

        <div className="other__grid">
          {otherProjects.map((project, i) => (
            <motion.article key={project.title} {...anim(0.08 + i * 0.1)} className="other__card glass-card interactive-card">
              <div className="other__card-top">
                <span className="other__status">
                  <span className="other__status-dot" aria-hidden="true" />
                  {project.status}
                </span>
                <div className="other__links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="other__action-link"
                  >
                    <FiGithub size={14} /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="other__action-link other__action-link--primary"
                  >
                    <FiExternalLink size={14} /> Live
                  </a>
                </div>
              </div>

              <div className="other__header">
                <h3 className="other__title">{project.title}</h3>
                {project.tagline && <p className="other__tagline">{project.tagline}</p>}
              </div>

              <p className="other__desc">{project.description}</p>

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
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
