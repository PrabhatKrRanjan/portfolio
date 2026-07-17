import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiTwitter, FiSend } from 'react-icons/fi';
import { SiHackerrank } from 'react-icons/si';
import { personal } from '../data/portfolioData';

const anim = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut', delay },
});

const contactLinks = [
  { Icon: FiMail,       label: personal.email,   href: `mailto:${personal.email}` },
  { Icon: FiGithub,     label: "GitHub",         href: "https://github.com/PrabhatKrRanjan" },
  { Icon: FiLinkedin,   label: "LinkedIn",       href: "https://www.linkedin.com/in/prabhat-kumar-ranjan-27369b141/" },
  { Icon: FiTwitter,    label: "Twitter / X",    href: "https://twitter.com/Prabhatkrumar" },
  { Icon: SiHackerrank, label: "HackerRank",     href: "https://www.hackerrank.com/PrabhatKrRanjan" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'sent' | 'error'

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:${personal.email}?subject=${subject}&body=${body}`);
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.span {...anim(0)} className="section-label">Get In Touch</motion.span>
        <motion.h2 {...anim(0.08)} className="contact__heading">
          Let's build something<br />
          <span className="gradient-text">great together.</span>
        </motion.h2>
        <motion.p {...anim(0.14)} className="section-sub">
          Whether you have a project in mind, a role to fill, or just want to chat about technology — I'm always open to a conversation.
        </motion.p>

        <div className="contact__grid">
          {/* Form */}
          <motion.form
            {...anim(0.2)}
            onSubmit={handleSubmit}
            className="contact__form glass-card"
            noValidate
          >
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
                placeholder="your@email.com"
                required
                className="contact__input"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                required
                rows={5}
                className="contact__input contact__textarea"
              />
            </div>

            <button type="submit" className="btn-primary contact__submit flex-center" disabled={status === 'sending'}>
              <FiSend size={14} />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p className="contact__feedback contact__feedback--success">
                ✓ Your email client has been opened. Talk soon!
              </p>
            )}
          </motion.form>

          {/* Contact info */}
          <motion.div {...anim(0.25)} className="contact__info">
            <h3 className="contact__info-heading">Direct Contact</h3>
            <p className="contact__info-sub">
              Prefer to reach out directly? Here are all the ways to find me.
            </p>
            <div className="contact__links">
              {contactLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') || href.startsWith('tel') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="contact__link glass-card interactive-card"
                >
                  <span className="contact__link-icon flex-center">
                    <Icon size={16} />
                  </span>
                  <span className="contact__link-label">{label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
