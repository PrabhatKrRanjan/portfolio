import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { stats, aboutBio } from '../data/portfolioData';
import profileImg from '../assets/prabhat.png';

function CountUp({ target, suffix, isActive }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    let start = 0;
    const step = 16;
    const increment = target / (1600 / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [isActive, target]);
  return <span className="about__stat-value">{count}{suffix}</span>;
}

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

export default function About() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setStatsVisible(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">About Me</motion.span>
        <motion.h2 {...anim(0.08)} className="section-title">The Engineer Behind the Code</motion.h2>

        <div className="about__grid">
          <div className="about__bio-col">
            <motion.p {...anim(0.15)} className="about__bio">{aboutBio}</motion.p>
          </div>

          <div ref={statsRef} className="about__stats-col">
            <motion.div 
              {...anim(0.2)} 
              className="about__stat-card glass-card flex-center"
            >
              <div className="about__stat-inner">
                <motion.div className="hero__avatar-container">
                  <img src={profileImg} alt="Prabhat Kumar Ranjan" className="hero__avatar-img" />
                </motion.div>
                <CountUp target={stats[0].value} suffix={stats[0].suffix} isActive={statsVisible} />
                <span className="about__stat-label">{stats[0].label}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
