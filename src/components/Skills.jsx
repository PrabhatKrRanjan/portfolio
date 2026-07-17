import { motion } from 'framer-motion';
import {
  SiJavascript, SiTypescript, SiHtml5, SiCss, SiPostgresql,
  SiReact, SiRedux, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiPostman, SiKubernetes, SiSocketdotio,
  SiMongodb, SiMysql,
  SiDocker, SiGithubactions, SiCircleci, SiGooglecloud,
} from 'react-icons/si';
import { FiLock, FiZap, FiCpu, FiCode, FiCloud, FiBox } from 'react-icons/fi';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  SiJavascript, SiTypescript, SiHtml5, SiCss, SiPostgresql,
  SiReact, SiRedux, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiPostman, SiKubernetes, SiSocketdotio,
  SiMongodb, SiMysql,
  SiDocker, SiGithubactions, SiCircleci, SiGooglecloud,
  FiLock, FiZap, FiCpu, FiCode, FiCloud, FiBox,
};

const titleAnim = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: 'easeOut' },
};

const cardAnim = (index) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: 'easeOut', delay: index * 0.08 },
});

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.span {...titleAnim} className="section-label">Tech Stack</motion.span>
        <motion.h2 {...titleAnim} className="section-title">Skills & Expertise</motion.h2>
        <motion.p {...titleAnim} className="section-sub">
          A structured roadmap of tools, architectures, and technologies I utilize to build scalable end-to-end applications.
        </motion.p>

        <div className="skills__grid">
          {skillCategories.map(({ category, items }, i) => (
            <motion.div
              key={category}
              {...cardAnim(i)}
              whileHover={{ 
                scale: 1.025,
                y: -6,
                rotateX: 1.5,
                rotateY: -1.5,
                transition: { duration: 0.2, ease: 'easeOut' }
              }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              className="skills__card glass-card interactive-card"
            >
              <h3 className="skills__category" style={{ transform: 'translateZ(15px)' }}>
                {category}
              </h3>
              
              <div className="skills__items" style={{ transform: 'translateZ(10px)' }}>
                {items.map(({ name, icon }) => {
                  const Icon = iconMap[icon] || FiCode;
                  return (
                    <div key={name} className="skills__item">
                      <div className="skills__icon-wrapper flex-center">
                        <Icon className="skills__icon" aria-hidden="true" />
                      </div>
                      <span className="skills__item-name">{name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
