import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { stats, aboutBio } from '../data/portfolioData';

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
            <motion.p {...anim(0.22)} className="about__bio about__bio--extra">
              When I'm not shipping features, I'm sharpening skills on HackerRank, contributing to open source, and exploring cloud-native architecture. I write code that's as maintainable as it is functional.
            </motion.p>
          </div>

          <div ref={statsRef} className="about__stats-col">
            {stats.map(({ value, suffix, label }, i) => (
              <motion.div key={label} {...anim(0.15 + i * 0.08)} className="about__stat glass-card interactive-card">
                <CountUp target={value} suffix={suffix} isActive={statsVisible} />
                <span className="about__stat-label">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
