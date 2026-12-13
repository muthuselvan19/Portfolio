import { useState } from 'react';
import { ChevronDown, Terminal } from 'lucide-react';
import { useReveal } from '../hooks/usePortfolioEffects';

export function Skills({ skillGroups }) {
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [activeSkill, setActiveSkill] = useState('Vue.js');
  const [ref, isVisible] = useReveal();

  const visibleGroups =
    selectedGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroup);

  const toggleSkill = (name) => {
    setActiveSkill((prev) => (prev === name ? '' : name));
  };

  return (
    <section id="skills" className="section section-tinted">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="skills-toolbar">
          <div className="section-header">
            <span className="section-eyebrow">02 / Capabilities</span>
            <h2 className="section-title">Technical Toolkit</h2>
            <p className="section-subtitle">
              Technologies and engineering practices I use across frontend, backend, and databases. Click any skill to inspect.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter skills">
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              className={`filter-pill ${selectedGroup === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedGroup('all')}
            >
              All
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                className={`filter-pill ${selectedGroup === group.id ? 'active' : ''}`}
                onClick={() => setSelectedGroup(group.id)}
              >
                {group.category.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div
          className="skills-grid"
          style={
            visibleGroups.length === 1
              ? { gridTemplateColumns: 'minmax(0, 560px)', justifyContent: 'center' }
              : undefined
          }
        >
          {visibleGroups.map((group) => (
            <article key={group.id} className="skill-group">
              <div className="skill-group-header">
                <Terminal size={18} color="var(--accent-bright)" />
                <h3>{group.category}</h3>
              </div>
              <p className="skill-group-summary">{group.summary}</p>
              <div className="skill-list">
                {group.items.map((skill) => {
                  const isOpen = activeSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`skill-row ${isOpen ? 'is-active' : ''}`}
                      onClick={() => toggleSkill(skill.name)}
                      aria-expanded={isOpen}
                    >
                      <div className="skill-row-top">
                        <span>{skill.name}</span>
                        <span className="skill-row-right">
                          <span className="skill-level">{skill.level}</span>
                          <ChevronDown
                            size={14}
                            className={`skill-chevron ${isOpen ? 'is-open' : ''}`}
                          />
                        </span>
                      </div>
                      {isOpen && skill.detail && (
                        <div className="skill-detail">{skill.detail}</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
