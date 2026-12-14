import { useEffect, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  MapPin,
  X,
} from 'lucide-react';
import { useReveal } from '../hooks/usePortfolioEffects';

export function Resume({ personal, resume }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [ref, isVisible] = useReveal();

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  return (
    <section id="resume" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">05 / Resume</span>
          <h2 className="section-title">Recruiter Quick-Scan &amp; CV</h2>
          <p className="section-subtitle">
            Key qualifications tailored for hiring teams — review my snapshot at a glance, preview the PDF inline, or download a copy.
          </p>
        </div>

        <div className="resume-showcase">
          <div className="resume-main">
            <div className="resume-top-row">
              <span className="timeline-badge is-live">
                <span className="timeline-badge-dot" aria-hidden="true" />
                {resume.badge}
              </span>
              <span className="resume-meta-pill">
                <MapPin size={14} />
                {personal.location}
              </span>
            </div>

            <div className="resume-identity">
              <h3>{personal.name}</h3>
              <p>{resume.headline}</p>
            </div>

            <div className="resume-snapshot-grid">
              <div className="resume-snapshot-item">
                <div className="resume-snapshot-icon">
                  <Briefcase size={17} />
                </div>
                <div>
                  <div className="resume-snapshot-label">Experience</div>
                  <div className="resume-snapshot-value">{resume.experience}</div>
                </div>
              </div>

              <div className="resume-snapshot-item">
                <div className="resume-snapshot-icon">
                  <GraduationCap size={17} />
                </div>
                <div>
                  <div className="resume-snapshot-label">Education</div>
                  <div className="resume-snapshot-value">
                    {Array.isArray(resume.education) ? (
                      resume.education.map((line, index) => (
                        <div key={line} className={index > 0 ? 'resume-snapshot-sub' : undefined}>
                          {line}
                        </div>
                      ))
                    ) : (
                      resume.education
                    )}
                  </div>
                </div>
              </div>

              <div className="resume-snapshot-item">
                <div className="resume-snapshot-icon">
                  <Code2 size={17} />
                </div>
                <div>
                  <div className="resume-snapshot-label">Core Stack</div>
                  <div className="resume-snapshot-value">{resume.coreStack}</div>
                </div>
              </div>

              <div className="resume-snapshot-item">
                <div className="resume-snapshot-icon">
                  <Database size={17} />
                </div>
                <div>
                  <div className="resume-snapshot-label">Databases &amp; Tools</div>
                  <div className="resume-snapshot-value">{resume.databases}</div>
                </div>
              </div>
            </div>

            <ul className="resume-highlights">
              {resume.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="timeline-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="resume-actions">
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="btn btn-primary"
              >
                <Download size={17} />
                Download Resume (PDF)
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setPreviewOpen(true)}
              >
                <Eye size={17} />
                Preview Inline
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost"
              >
                <ExternalLink size={16} />
                Open in New Tab
              </a>
            </div>
          </div>

          <button
            type="button"
            className="resume-sheet-preview"
            onClick={() => setPreviewOpen(true)}
            aria-label="Preview full resume PDF"
          >
            <div className="resume-sheet-header">
              <div className="resume-sheet-title-row">
                <FileText size={16} />
                <span>{personal.resumeFileName}</span>
              </div>
              <span className="resume-sheet-tag">1-Page PDF</span>
            </div>

            <div className="resume-sheet-body">
              <div className="resume-sheet-name">{personal.name}</div>
              <div className="resume-sheet-sub">
                {personal.location} · {personal.email}
              </div>

              <div className="resume-sheet-section">
                <div className="resume-sheet-heading">Experience</div>
                <div className="resume-sheet-line strong">Flattrade Broking Pvt. Ltd. — Software Developer</div>
                <div className="resume-sheet-line">Golang REST APIs · Vue.js UI · MariaDB / MySQL</div>
              </div>

              <div className="resume-sheet-section">
                <div className="resume-sheet-heading">Projects</div>
                <div className="resume-sheet-line strong">Bus Ticket Booking Platform · Food Ordering Platform</div>
                <div className="resume-sheet-line">Full-stack workflows with Golang, Vue.js, React &amp; Node.js</div>
              </div>

              <div className="resume-sheet-section">
                <div className="resume-sheet-heading">Education</div>
                <div className="resume-sheet-line strong">B.E. CSE (2022 – 2026)</div>
                <div className="resume-sheet-line">St. Joseph&apos;s College of Engineering and Technology · CGPA 7.3 / 10</div>
                <div className="resume-sheet-line strong">Higher Secondary Certificate (HSC) · 2020 – 2022</div>
                <div className="resume-sheet-line">Bana Durai Higher Secondary School, Kumbakonam · 69.17%</div>
              </div>
            </div>

            <div className="resume-sheet-overlay">
              <span className="resume-sheet-cta">
                <Eye size={16} />
                Click to Preview Full PDF
              </span>
            </div>
          </button>
        </div>
      </div>

      {previewOpen && (
        <div
          className="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewOpen(false);
          }}
        >
          <div className="resume-modal">
            <div className="resume-modal-bar">
              <div className="resume-modal-title">
                <FileText size={17} />
                <span>{personal.resumeFileName}</span>
              </div>

              <div className="resume-modal-actions">
                <a
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                  className="btn btn-primary resume-modal-btn"
                >
                  <Download size={15} />
                  Download
                </a>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-secondary resume-modal-btn"
                >
                  <ExternalLink size={15} />
                  New Tab
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <iframe
              src={`${personal.resumeUrl}#view=FitH`}
              title="MUTHUSELVAN Resume PDF"
              className="resume-modal-frame"
            />
          </div>
        </div>
      )}
    </section>
  );
}
