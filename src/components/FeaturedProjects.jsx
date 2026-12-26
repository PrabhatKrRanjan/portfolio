import { motion } from 'framer-motion';
import { featuredProjects } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section featured-projects">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Case Studies</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">Featured Work</motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          Two production systems I architected and shipped end-to-end.
        </motion.p>

        <div className="featured__grid">
          {featuredProjects.map((project, i) => (
            <motion.div key={i} {...anim(0.12 + i * 0.1)} className="featured__card glass-card">
              <div className="featured__number">0{i + 1}</div>
              <div className="featured__content">
                <h3 className="featured__title">{project.title}</h3>
                <p className="featured__tagline">{project.tagline}</p>
                <p className="featured__desc">{project.description}</p>
                <div className="featured__metrics">
                  {project.metrics.map((m, mi) => (
                    <div key={mi} className="featured__metric">
                      <span className="featured__metric-dot" />{m}
                    </div>
                  ))}
                </div>
                <div className="featured__tags">
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
