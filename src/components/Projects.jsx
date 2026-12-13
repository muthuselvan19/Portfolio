import { useState } from 'react';
import { ArrowRight, Bus, ChevronDown, FolderGit2, Utensils } from 'lucide-react';
import { scrollToSection, useReveal } from '../hooks/usePortfolioEffects';

const PROJECT_ICONS = {
  bus: Bus,
  food: Utensils,
};

export function Projects({ projects }) {
  const [expandedId, setExpandedId] = useState(projects[0]?.id || '');
  const [ref, isVisible] = useReveal();

  const toggleProject = (id) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">03 / Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Applications built with modern frontend and backend technologies. Click a card to explore its stack details.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = PROJECT_ICONS[project.icon] || Bus;
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                className={`project-card ${isExpanded ? 'is-active' : ''}`}
              >
                <div className="project-simple-banner" data-accent={project.accent}>
                  <div className="project-icon-badge" aria-hidden="true">
                    <Icon size={24} />
                  </div>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="project-meta-badge project-repo-link"
                    >
                      <FolderGit2 size={14} />
                      GitHub
                    </a>
                  )}
                </div>

                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p className="project-tagline">{project.description}</p>

                  {isExpanded && project.highlights && (
                    <ul className="project-highlights">
                      {project.highlights.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}

                  <div className="project-tools">
                    <div className="project-tools-label">Tools Used</div>
                    <div className="project-tech">
                      {project.tech.map((item) => (
                        <span key={item} className="tech-chip">
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-ghost project-toggle-btn"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Stack Details'}</span>
                        <ChevronDown
                          size={15}
                          className={`skill-chevron ${isExpanded ? 'is-open' : ''}`}
                        />
                      </button>

                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={(e) => scrollToSection('contact', e)}
                      >
                        <span>Ask About This</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
