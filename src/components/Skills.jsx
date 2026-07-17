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

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: 'easeOut', delay },
});

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Tech Stack</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">Skills & Technologies</motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          The tools and technologies I use to craft end-to-end solutions.
        </motion.p>

        <div className="skills__grid">
          {skillCategories.map(({ category, items }, i) => (
            <motion.div key={category} {...anim(0.1 + i * 0.07)} className="skills__card glass-card interactive-card">
              <h3 className="skills__category">{category}</h3>
              <div className="skills__items">
                {items.map(({ name, icon }) => {
                  const Icon = iconMap[icon] || FiCode;
                  return (
                    <div key={name} className="skills__item">
                      <Icon className="skills__icon" aria-hidden="true" />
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
