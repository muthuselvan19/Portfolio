import {
  ArrowRight,
  ArrowUpRight,
  Bus,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Utensils,
} from 'lucide-react';
import { scrollToSection, useReveal } from '../hooks/usePortfolioEffects';

const PROJECT_ICONS = {
  bus: Bus,
  food: Utensils,
};

function formatHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function Projects({ projects }) {
  const [ref, isVisible] = useReveal();

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">03 / Projects</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Selected applications I&apos;ve built — explore the key highlights, tech stack, source code, and live deployments.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = PROJECT_ICONS[project.icon] || Bus;
            const number = project.number || String(index + 1).padStart(2, '0');
            const liveHost = project.liveUrl ? formatHost(project.liveUrl) : '';

            return (
              <article
                key={project.id}
                className="project-card"
                data-accent={project.accent}
              >
                <div className="project-stage" data-accent={project.accent}>
                  <div className="project-stage-head">
                    <span className="project-index-chip">
                      <span>{number}</span>
                      {project.category && (
                        <>
                          <span className="project-dot-sep" aria-hidden="true">·</span>
                          <span>{project.category}</span>
                        </>
                      )}
                    </span>

                    {project.status && (
                      <span
                        className={`project-status-badge ${
                          project.liveUrl
                            ? 'is-live'
                            : project.statusTone === 'building'
                              ? 'is-building'
                              : ''
                        }`}
                      >
                        {(project.liveUrl || project.statusTone === 'building') && (
                          <span
                            className={`timeline-badge-dot ${
                              project.statusTone === 'building' ? 'is-amber' : ''
                            }`}
                            aria-hidden="true"
                          />
                        )}
                        {project.status}
                      </span>
                    )}
                  </div>

                  <div className="project-stage-hero">
                    <div
                      className="project-icon-badge"
                      data-accent={project.accent}
                      aria-hidden="true"
                    >
                      <Icon size={24} />
                    </div>

                    <div className="project-stage-title-wrap">
                      <h3>{project.title}</h3>
                      {project.liveUrl && liveHost ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="project-domain-link"
                        >
                          <span>{liveHost}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="project-domain-muted">
                          {project.category || 'Portfolio Project'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="project-body">
                  <p className="project-tagline">{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="project-highlights-list">
                      {project.highlights.map((line) => (
                        <li key={line}>
                          <CheckCircle2
                            size={15}
                            className="project-check-icon"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="project-tools">
                    <div className="project-tools-label">Stack &amp; Tools</div>
                    <div className="project-tech">
                      {project.tech.map((item) => (
                        <span key={item} className="tech-chip">
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="btn btn-primary project-action-btn"
                        >
                          <ExternalLink size={15} />
                          Live Demo
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="btn btn-secondary project-action-btn"
                        >
                          <FolderGit2 size={15} />
                          GitHub
                        </a>
                      )}

                      <button
                        type="button"
                        className={`btn ${
                          project.liveUrl || project.repoUrl ? 'btn-ghost' : 'btn-secondary'
                        } project-action-btn project-ask-btn`}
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
