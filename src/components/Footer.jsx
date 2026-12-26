import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiHeart } from 'react-icons/fi';
import { socials } from '../data/portfolioData';

const year = new Date().getFullYear();
const iconMap = { FiGithub, FiLinkedin, FiTwitter, FiMail };
const footerSocials = socials
  .filter(s => iconMap[s.icon])
  .map(({ label, url, icon }) => ({ Icon: iconMap[icon], href: url, label }));

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__logo logo-text">
          <span className="logo-bracket">&lt;</span>
          <span>PKR</span>
          <span className="logo-bracket">/&gt;</span>
        </div>

        <p className="footer__copy font-body">
          © {year} Prabhat Kumar Ranjan — Built with{' '}
          <FiHeart size={12} className="footer__heart" aria-label="love" />
          {' '}in React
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
