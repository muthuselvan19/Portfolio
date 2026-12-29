import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { scrollToSection } from '../hooks/usePortfolioEffects';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  name,
  role,
  initials,
  theme,
  activeSection,
  isScrolled,
  showRole,
  onToggleTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (id, event) => {
    scrollToSection(id, event);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>

      <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="/"
            className="brand"
            aria-label={`${name} home`}
            onClick={(e) => handleNavigate('top', e)}
          >
            <span className="brand-mark">{initials}</span>
            <span className="brand-text">
              <span className="brand-name">{name}</span>
              <span className={`brand-role ${showRole ? 'is-visible' : ''}`}>{role}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => handleNavigate(item.id, e)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              className="btn btn-primary nav-cta-desktop"
              onClick={(e) => handleNavigate('contact', e)}
            >
              Open to Hire
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-drawer-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={(e) => handleNavigate(item.id, e)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-primary mobile-drawer-cta"
              onClick={(e) => handleNavigate('contact', e)}
            >
              Open to Hire
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
