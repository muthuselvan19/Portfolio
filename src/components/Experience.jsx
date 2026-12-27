import { useRef, useState } from 'react';
import { Briefcase, Building2, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { useReveal, useTimelineProgress } from '../hooks/usePortfolioEffects';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
];

export function Experience({ items }) {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState('');
  const [ref, isVisible] = useReveal();
  const timelineRef = useRef(null);

  const visibleItems =
    filter === 'all' ? items : items.filter((item) => item.type === filter);

  useTimelineProgress(timelineRef, visibleItems.length);

  return (
    <section id="experience" className="section section-tinted">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="skills-toolbar">
          <div className="section-header">
            <span className="section-eyebrow">04 / Experience & Education</span>
            <h2 className="section-title">Career & Academic Journey</h2>
            <p className="section-subtitle">
              Combining Computer Science foundations with real-world software engineering experience.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter experience">
            {FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-pill ${filter === tab.id ? 'active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={timelineRef} className="timeline">
          <div className="timeline-progress-line" aria-hidden="true" />
          {visibleItems.map((item) => {
            const isWork = item.type === 'work';
            const isActive = activeId === item.id;
            const Icon = isWork ? Briefcase : GraduationCap;

            return (
              <article
                key={item.id}
                className={`timeline-item ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId((prev) => (prev === item.id ? '' : item.id))}
              >
                <span
                  className={`timeline-dot ${isWork ? 'is-live' : ''}`}
                  aria-hidden="true"
                />

                <div className="timeline-head">
                  <div className="timeline-role-wrap">
                    <div className={`timeline-icon ${isWork ? 'is-work' : ''}`} aria-hidden="true">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h3>{item.role}</h3>
                      <div className="timeline-org">
                        <span className="timeline-meta-inline">
                          <Building2 size={14} />
                          {item.organization}
                        </span>
                        <span className="timeline-meta-inline">
                          <MapPin size={14} />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className={`timeline-badge ${isWork ? 'is-live' : ''}`}>
                    {isWork && <span className="timeline-badge-dot" aria-hidden="true" />}
                    {item.badge} · {item.period}
                  </span>
                </div>

                <ul className="timeline-points">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="timeline-point-row">
                      <CheckCircle2 size={16} className="timeline-check" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {item.tags && (
                  <div className="timeline-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
