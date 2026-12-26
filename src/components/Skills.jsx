import { motion } from 'framer-motion';
import {
  SiJavascript, SiTypescript, SiHtml5, SiCss, SiPostgresql,
  SiReact, SiRedux, SiTailwindcss, SiBootstrap, SiVite,
  SiNodedotjs, SiExpress, SiPostman, SiSocketdotio, SiGooglegemini, SiZod,
  SiMongodb, SiMysql, SiCloudinary,
  SiDocker, SiGithubactions, SiCircleci, SiCloudflare, SiRender, SiVitest,
} from 'react-icons/si';
import { FiLock, FiZap, FiCpu, FiCode, FiCloud, FiBox, FiLayers } from 'react-icons/fi';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  SiJavascript, SiTypescript, SiHtml5, SiCss, SiPostgresql,
  SiReact, SiRedux, SiTailwindcss, SiBootstrap, SiVite,
  SiNodedotjs, SiExpress, SiPostman, SiSocketdotio, SiGooglegemini, SiZod,
  SiMongodb, SiMysql, SiCloudinary,
  SiDocker, SiGithubactions, SiCircleci, SiCloudflare, SiRender, SiVitest,
  FiLock, FiZap, FiCpu, FiCode, FiCloud, FiBox, FiLayers,
};

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.42, ease: 'easeOut', delay },
});

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Capabilities</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">Skills &amp; Tech Stack</motion.h2>
            <motion.p {...anim(0.1)} className="section-sub">
              Core languages, frameworks, and infrastructure tools used across production systems.
            </motion.p>
          </div>
          <span className="section-meta">06 DOMAINS</span>
        </div>

        <div className="skills__grid">
          {skillCategories.map(({ category, items }, i) => (
            <motion.div
              key={category}
              {...anim(0.04 + i * 0.04)}
              className="skills__card bento-card bento-card--hover"
            >
              <div className="skills__category-row">
                <span className="skills__category-index">0{i + 1}</span>
                <h3 className="skills__category">{category}</h3>
              </div>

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
