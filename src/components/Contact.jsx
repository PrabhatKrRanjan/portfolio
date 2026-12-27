import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiTwitter, FiSend, FiCopy, FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';
import { personal, socials } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: 'easeOut', delay },
});

const iconMap = { FiMail, FiGithub, FiLinkedin, FiTwitter, SiHackerrank };
const labelMap = { Email: personal.email, Twitter: 'Twitter / X' };
const contactLinks = [
  ...socials.filter(s => s.label === 'Email'),
  ...socials.filter(s => s.label !== 'Email'),
].map(({ label, url, icon }) => ({
  Icon: iconMap[icon] || FiMail,
  label: labelMap[label] || label,
  href: url,
}));

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'sent' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (status === 'error') {
      setStatus(null);
      setErrorMsg('');
    }
  };

  const handleSubmit = e => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`);
    setStatus('sent');
    setErrorMsg('');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header">
          <div className="section-header__left">
            <motion.span {...anim(0)} className="section-label">Contact</motion.span>
            <motion.h2 {...anim(0.05)} className="section-title">
              Let&apos;s build something solid.
            </motion.h2>
            <motion.p {...anim(0.1)} className="section-sub">
              Open to Full-Stack Software Engineer roles and product teams looking for someone who can own features across UI and API.
            </motion.p>
          </div>
          <span className="section-meta">AVAILABLE FOR ROLES</span>
        </div>

        <div className="contact__grid">
          <motion.form
            {...anim(0.1)}
            onSubmit={handleSubmit}
            className="contact__form bento-card"
            noValidate
          >
            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="contact__input"
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                  className="contact__input"
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Share a quick note about the role or project..."
                required
                rows={5}
                className="contact__input contact__textarea"
              />
            </div>

            <button type="submit" className="btn-primary contact__submit">
              <FiSend size={13} /> Send Message
            </button>

            {status === 'error' && (
              <p className="contact__feedback contact__feedback--error" role="alert">
                {errorMsg}
              </p>
            )}

            {status === 'sent' && (
              <p className="contact__feedback contact__feedback--success" role="status">
                ✓ Your email client has been opened. Talk soon!
              </p>
            )}
          </motion.form>

          <motion.div {...anim(0.15)} className="contact__info bento-card">
            <div className="contact__info-header">
              <h3 className="contact__info-heading">Direct Channels</h3>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="contact__copy-pill"
              >
                {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
            <p className="contact__info-sub">
              Prefer skipping the form? Reach me directly through email or any profile below.
            </p>
            <div className="contact__links">
              {contactLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  <span className="contact__link-left">
                    <span className="contact__link-icon flex-center">
                      <Icon size={15} />
                    </span>
                    <span className="contact__link-label">{label}</span>
                  </span>
                  <FiArrowUpRight size={14} className="contact__link-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
