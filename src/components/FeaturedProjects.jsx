import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { featuredProjects } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section featured-projects">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Selected Work</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">Production Case Studies</motion.h2>
            <motion.p {...anim(0.1)} className="section-sub">
              Core systems I designed and built at Symbo Insurance.
            </motion.p>
          </div>
          <span className="section-meta">02 CASE STUDIES</span>
        </div>

        <div className="featured__stack">
          {featuredProjects.map((project, i) => (
            <motion.article
              key={project.title}
              {...anim(0.08 + i * 0.08)}
              className="featured__card bento-card bento-card--hover"
            >
              <div className="featured__main">
                <div className="featured__meta-line">
                  <span className="featured__index">{project.index}</span>
                  <span className="featured__sep" aria-hidden="true">·</span>
                  <span className="featured__context">{project.context}</span>
                </div>

                <h3 className="featured__title">{project.title}</h3>
                {project.tagline && <p className="featured__tagline">{project.tagline}</p>}
                <p className="featured__desc">{project.description}</p>

                {project.highlights?.length > 0 && (
                  <ul className="featured__highlights">
                    {project.highlights.map((item, hi) => (
                      <li key={hi} className="other__highlight">
                        <FiCheck className="other__highlight-icon" size={13} aria-hidden="true" />
                        <span>
                          {typeof item === 'string' ? (
                            item
                          ) : (
                            <>
                              <strong className="highlight-label">{item.label}:</strong> {item.text}
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="featured__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="featured__panel">
                {project.bars ? (
                  <div className="featured__bars">
                    <span className="featured__panel-label">JSON CONFIG → RUNTIME UI</span>
                    {project.bars.map(bar => (
                      <div key={bar.label} className="featured__bar-group">
                        <div className="featured__bar-track">
                          <div
                            className={`featured__bar-fill ${bar.accent ? 'featured__bar-fill--accent' : ''}`}
                            style={{ width: `${bar.pct}%` }}
                          />
                        </div>
                        <div className="featured__bar-caption">
                          <span>{bar.label}</span>
                          <strong className="tabular-nums">{bar.value}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="featured__pipeline">
                    <span className="featured__panel-label">END-TO-END PIPELINE</span>
                    <div className="featured__pipeline-steps">
                      {project.pipeline?.map((step, si) => (
                        <div key={step} className="featured__pipeline-step">
                          <span className="featured__pipeline-num">0{si + 1}</span>
                          <span className="featured__pipeline-name">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
