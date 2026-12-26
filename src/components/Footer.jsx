import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';
import { personal, socials } from '../data/portfolioData';

const year = new Date().getFullYear();
const iconMap = { FiGithub, FiLinkedin, FiTwitter, FiMail };
const footerSocials = socials
  .filter(s => iconMap[s.icon])
  .map(({ label, url, icon }) => ({ Icon: iconMap[icon], href: url, label }));

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="logo-mark">
          <span className="logo-dot" aria-hidden="true" />
          <span>PKR</span>
        </div>

        <p className="footer__copy">
          © {year} {personal.name} · {personal.location}
        </p>

        <div className="footer__socials">
          {footerSocials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="footer__social flex-center"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
