import { ArrowUp, FileText, Phone } from 'lucide-react';
import { SocialLinks } from './SocialIcon';
import { scrollToSection } from '../hooks/usePortfolioEffects';

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ personal, socials }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top-glow" aria-hidden="true" />
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <a
              href="/"
              className="brand"
              onClick={(e) => scrollToSection('top', e)}
            >
              <span className="brand-mark">{personal.initials}</span>
              <span>{personal.name}</span>
            </a>
            <p className="footer-tagline">
              B.E CSE · Software Developer at Flattrade Broking Pvt. Ltd. · {personal.location}
            </p>
            <div className="footer-status">
              <span className="status-dot" aria-hidden="true" />
              <span>{personal.availability}</span>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links-list">
              {FOOTER_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="footer-link"
                  onClick={(e) => scrollToSection(item.id, e)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="footer-connect-col">
            <div className="footer-col-title">Connect</div>
            <SocialLinks socials={socials} className="footer-socials">
              <a
                href={`tel:+91${personal.phone}`}
                className="icon-btn"
                aria-label="Call phone"
                title={`+91 ${personal.phone}`}
              >
                <Phone size={17} />
              </a>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="icon-btn"
                aria-label="View resume PDF"
                title="View Resume"
              >
                <FileText size={17} />
              </a>
            </SocialLinks>

            <button
              type="button"
              className="btn btn-ghost footer-top-btn"
              onClick={(e) => scrollToSection('top', e)}
            >
              Back to top
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} {personal.name}. Open to Software Developer roles.
          </span>
          <span className="footer-built">Built with React · {personal.location}</span>
        </div>
      </div>
    </footer>
  );
}
