import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { stats, aboutBio, personal } from '../data/portfolioData';
import profileImg from '../assets/prabhat.png';

function CountUp({ target, suffix, isActive }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    let start = 0;
    const step = 16;
    const increment = target / (900 / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [isActive, target]);
  return (
    <span className="about__stat-value tabular-nums">
      {count}
      <span className="about__stat-suffix">{suffix}</span>
    </span>
  );
}

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

export default function About() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">About</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">The Engineer Behind the Code</motion.h2>
          </div>
          <span className="section-meta">{personal.location.toUpperCase()}</span>
        </div>

        <div className="about__grid" ref={statsRef}>
          <motion.div {...anim(0.08)} className="about__bio-card bento-card">
            <p className="about__bio">{aboutBio}</p>
            <div className="about__stats-row">
              {stats.map(item => (
                <div key={item.label} className="about__stat-item">
                  <CountUp target={item.value} suffix={item.suffix} isActive={statsVisible} />
                  <span className="about__stat-label">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...anim(0.14)} className="about__portrait-card bento-card">
            <img src={profileImg} alt={personal.name} className="about__portrait-img" />
            <div className="about__portrait-meta">
              <div className="about__portrait-name">{personal.name}</div>
              <div className="about__portrait-role">{personal.title}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
