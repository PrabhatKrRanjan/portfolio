import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { otherProjects } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: 'easeOut', delay },
});

export default function OtherProjects() {
  return (
    <section id="projects" className="section other-projects">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Open Source</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">Other Projects</motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          Side projects built with curiosity and shipped for fun.
        </motion.p>

        <div className="other__grid">
          {otherProjects.map((project, i) => (
            <motion.div key={i} {...anim(0.08 + i * 0.07)} className="other__card glass-card interactive-card">
              <div className="other__card-top">
                <div className="other__folder flex-center" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
                <div className="other__links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="other__link flex-center"><FiGithub size={17} /></a>
                  <a href={project.demo}   target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="other__link flex-center"><FiExternalLink size={17} /></a>
                </div>
              </div>
              <h3 className="other__title">{project.title}</h3>
              <p className="other__desc">{project.description}</p>
              <div className="other__tags">
                {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
