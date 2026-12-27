import { useState } from 'react';
import { Briefcase, Code2, Cpu, GraduationCap, Layers, Mail, MapPin } from 'lucide-react';
import { scrollToSection, useReveal } from '../hooks/usePortfolioEffects';

const PILLAR_ICONS = [Layers, Code2, Cpu, Briefcase];

export function About({ personal, about }) {
  const [selectedPillar, setSelectedPillar] = useState(null);
  const [ref, isVisible] = useReveal();

  return (
    <section id="about" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">01 / About Me</span>
          <h2 className="section-title">{about.title}</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}

            <div className="about-meta">
              <button
                type="button"
                className="meta-chip meta-chip-btn"
                onClick={(e) => scrollToSection('experience', e)}
              >
                <GraduationCap size={16} />
                <span>B.E CSE</span>
              </button>
              <button
                type="button"
                className="meta-chip meta-chip-btn"
                onClick={(e) => scrollToSection('experience', e)}
              >
                <Briefcase size={16} />
                <span>Flattrade Broking Pvt. Ltd.</span>
              </button>
              <button
                type="button"
                className="meta-chip meta-chip-btn"
                onClick={(e) => scrollToSection('contact', e)}
              >
                <MapPin size={16} />
                <span>{personal.location}</span>
              </button>
              <a href={`mailto:${personal.email}`} className="meta-chip">
                <Mail size={16} />
                <span>{personal.email}</span>
              </a>
            </div>
          </div>

          <div className="pillars-grid">
            {about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              const isActive = selectedPillar === index;
              return (
                <button
                  key={pillar.title}
                  type="button"
                  className={`pillar-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedPillar((prev) => (prev === index ? null : index))}
                  aria-pressed={isActive}
                >
                  <div className="pillar-icon">
                    <Icon size={18} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  {isActive && pillar.tags && (
                    <div className="pillar-tags">
                      {pillar.tags.map((tag) => (
                        <span key={tag} className="pillar-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
