import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
import { personal } from '../data/portfolioData';

const navLinks = [
  { label: 'Work',       href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills' },
  { label: 'About',      href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled]    = useState(false);
  const [activeSection, setActive] = useState('');
  const [mobileOpen, setMobile]    = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...navLinks.map(l => l.href.slice(1)), 'contact'];
    const observers = sectionIds.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: '-35% 0px -60% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o && o.disconnect());
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMobile(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a href="#hero" className="logo-mark" onClick={e => go(e, '#hero')} aria-label="Prabhat Kumar Ranjan Home">
          <span className="logo-dot" aria-hidden="true" />
          <span>PKR</span>
        </a>

        <nav className="navbar__links" aria-label="Main navigation">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className={`navbar__link ${activeSection === link.href.slice(1) ? 'navbar__link--active' : ''}`}
              onClick={e => go(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <ThemeToggle />
          <a href={personal.resumeUrl} download className="btn-outline navbar__resume">
            <FiDownload size={13} /> Resume
          </a>
          <a href="#contact" className="btn-primary navbar__contact" onClick={e => go(e, '#contact')}>
            Contact
          </a>
          <button
            className="navbar__hamburger flex-center"
            onClick={() => setMobile(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
          >
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className={`navbar__mobile-link ${activeSection === link.href.slice(1) ? 'navbar__mobile-link--active' : ''}`}
                onClick={e => go(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`navbar__mobile-link ${activeSection === 'contact' ? 'navbar__mobile-link--active' : ''}`}
              onClick={e => go(e, '#contact')}
            >
              Contact
            </a>
            <a href={personal.resumeUrl} download className="btn-primary navbar__mobile-resume">
              <FiDownload size={14} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
