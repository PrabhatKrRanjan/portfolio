import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiHeart } from 'react-icons/fi';

const year = new Date().getFullYear();

const footerSocials = [
  { Icon: FiGithub,   href: "https://github.com/PrabhatKrRanjan",                            label: "GitHub" },
  { Icon: FiLinkedin, href: "https://www.linkedin.com/in/prabhat-kumar-ranjan-27369b141/",   label: "LinkedIn" },
  { Icon: FiTwitter,  href: "https://twitter.com/Prabhatkrumar",                             label: "Twitter" },
  { Icon: FiMail,     href: "mailto:prabhatkrranjan95@gmail.com",                            label: "Email" },
];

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
