import { ArrowUp, Briefcase, FileText, GraduationCap, Heart, MapPin, Phone } from 'lucide-react';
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
  const linkedinUrl = socials.find((item) => item.icon === 'linkedin')?.href;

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
              Software Developer building full-stack web applications and reliable trading software with Golang, Vue.js, and React.
            </p>
            <div className="footer-meta-list" aria-label="Quick profile details">
              <span className="footer-meta-item">
                <Briefcase size={13} aria-hidden="true" />
                Flattrade Broking Pvt. Ltd.
              </span>
              <span className="footer-meta-item">
                <GraduationCap size={13} aria-hidden="true" />
                B.E. CSE
              </span>
              <span className="footer-meta-item">
                <MapPin size={13} aria-hidden="true" />
                {personal.location}
              </span>
            </div>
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
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="footer-built-link"
            aria-label="Built with love by Muthu — open LinkedIn profile"
          >
            <span>Built with</span>
            <Heart size={14} className="footer-heart" aria-hidden="true" />
            <span>by</span>
            <span className="footer-built-name">
              <svg
                className="footer-linkedin-icon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              Muthu
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
