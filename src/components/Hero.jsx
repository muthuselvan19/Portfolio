import { useState } from 'react';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { SocialLinks } from './SocialIcon';
import { scrollToSection, useCardTilt, useRotatingText } from '../hooks/usePortfolioEffects';

const TAB_DATA = [
  { id: 'profile', label: 'profile.json' },
  { id: 'stack', label: 'stack.go' },
];

export function Hero({ personal, socials }) {
  const [activeTab, setActiveTab] = useState('profile');
  const currentRole = useRotatingText(personal.roles, 2600);
  const [devWindowRef, isCardHovered] = useCardTilt(9);

  return (
    <section id="top" className="hero">
      <div className="hero-backdrop" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill hero-enter" style={{ '--enter-delay': '40ms' }}>
            <span className="status-dot" aria-hidden="true" />
            <span>{personal.availability}</span>
          </div>

          <p className="hero-greeting hero-enter" style={{ '--enter-delay': '110ms' }}>
            &gt;_ Hello, I&apos;m
          </p>

          <h1 className="hero-title hero-enter" style={{ '--enter-delay': '180ms' }}>
            <span className="gradient-text">{personal.name}</span>
          </h1>

          <div
            className="hero-role-line hero-enter"
            style={{ '--enter-delay': '250ms' }}
            aria-live="polite"
          >
            <span key={currentRole} className="rotating-role">
              {currentRole}
            </span>
            <span className="caret" aria-hidden="true" />
          </div>

          <p className="hero-summary hero-enter" style={{ '--enter-delay': '320ms' }}>
            {personal.summary}
          </p>

          <div className="hero-cta-row hero-enter" style={{ '--enter-delay': '390ms' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={(e) => scrollToSection('projects', e)}
            >
              Explore Projects
              <ArrowRight size={17} />
            </button>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-secondary"
            >
              <FileText size={17} />
              Resume
            </a>

            <a href={`mailto:${personal.email}`} className="btn btn-secondary">
              <Mail size={17} />
              Email Me
            </a>

            <SocialLinks socials={socials} />
          </div>
        </div>

        <div className="dev-window-stage hero-enter-card">
          <aside
            ref={devWindowRef}
            className={`dev-window${isCardHovered ? ' is-hovered' : ''}`}
            aria-label="Interactive developer profile card"
          >
            <div className="dev-window-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="window-tabs" role="tablist" aria-label="Developer card tabs">
                {TAB_DATA.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`window-tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="dev-window-body">
              <div className="dev-profile-head">
                <div className="dev-avatar">{personal.initials}</div>
                <div>
                  <h3>{personal.name}</h3>
                  <p>
                    {personal.location} · B.E CSE
                  </p>
                </div>
              </div>

              {activeTab === 'profile' ? (
                <pre className="code-block">
                  <code>
                    {'{\n'}
                    {'  '}
                    <span className="code-key">&quot;role&quot;</span>:{' '}
                    <span className="code-str">&quot;Software Developer&quot;</span>,{'\n'}
                    {'  '}
                    <span className="code-key">&quot;company&quot;</span>:{' '}
                    <span className="code-str">&quot;Flattrade Broking Pvt. Ltd.&quot;</span>,{'\n'}
                    {'  '}
                    <span className="code-key">&quot;since&quot;</span>:{' '}
                    <span className="code-str">&quot;June 2026 — Present&quot;</span>,{'\n'}
                    {'  '}
                    <span className="code-key">&quot;location&quot;</span>:{' '}
                    <span className="code-str">&quot;{personal.location}&quot;</span>,{'\n'}
                    {'  '}
                    <span className="code-key">&quot;degree&quot;</span>:{' '}
                    <span className="code-str">&quot;B.E. CSE&quot;</span>
                    {'\n}'}
                  </code>
                </pre>
              ) : (
                <pre className="code-block">
                  <code>
                    {'type TechStack struct {\n  '}
                    <span className="code-key">Frontend</span>  string{' '}
                    <span className="code-str">// &quot;Vue.js, React.js&quot;</span>
                    {'\n  '}
                    <span className="code-key">Backend</span>   string{' '}
                    <span className="code-str">// &quot;Golang, Node.js, REST&quot;</span>
                    {'\n  '}
                    <span className="code-key">Database</span>  string{' '}
                    <span className="code-str">// &quot;MariaDB, MySQL, MongoDB&quot;</span>
                    {'\n  '}
                    <span className="code-key">Projects</span>  []string{' '}
                    <span className="code-str">// Bus &amp; Food Booking</span>
                    {'\n}'}
                  </code>
                </pre>
              )}

              <div className="dev-quick-tags">
                <span className="dev-quick-tag">Vue.js</span>
                <span className="dev-quick-tag">Golang</span>
                <span className="dev-quick-tag">React</span>
                <span className="dev-quick-tag">Node.js</span>
                <span className="dev-quick-tag">MariaDB / MySQL</span>
                <span className="dev-quick-tag">MongoDB</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
