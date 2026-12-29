import { useState } from 'react';
import { Check, CheckCircle2, Copy, Download, FileText, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SocialLinks } from './SocialIcon';
import { useReveal } from '../hooks/usePortfolioEffects';

export function Contact({ personal, socials }) {
  const [copiedValue, setCopiedValue] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [ref, isVisible] = useReveal();

  const handleCopy = async (value, fallbackHref) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      setTimeout(() => setCopiedValue(''), 2400);
    } catch {
      if (fallbackHref) window.location.href = fallbackHref;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section section-tinted">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">06 / Get In Touch</span>
          <h2 className="section-title">Let&apos;s Work Together</h2>
          <p className="section-subtitle">
            I&apos;m available for Software Developer opportunities. Reach me out directly if you&apos;d like to discuss a role on your team.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${personal.email}`} className="contact-value">
                    {personal.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => handleCopy(personal.email, `mailto:${personal.email}`)}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copiedValue === personal.email ? (
                  <Check size={17} color="var(--success)" />
                ) : (
                  <Copy size={17} />
                )}
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="contact-label">Phone</div>
                  <a href={`tel:+91${personal.phone}`} className="contact-value">
                    +91 {personal.phone}
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => handleCopy(personal.phone, `tel:+91${personal.phone}`)}
                aria-label="Copy phone number"
                title="Copy phone number"
              >
                {copiedValue === personal.phone ? (
                  <Check size={17} color="var(--success)" />
                ) : (
                  <Copy size={17} />
                )}
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{personal.location}</div>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon">
                  <FileText size={19} />
                </div>
                <div>
                  <div className="contact-label">Resume</div>
                  <a
                    href={personal.resumeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="contact-value"
                  >
                    View Resume (PDF)
                  </a>
                </div>
              </div>

              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="icon-btn"
                aria-label="Download resume PDF"
                title="Download resume PDF"
              >
                <Download size={17} />
              </a>
            </div>

            <div className="contact-card contact-card-socials">
              <div className="contact-card-left">
                <div>
                  <div className="contact-label">Social Profiles</div>
                  <div className="contact-value">Connect online</div>
                </div>
              </div>

              <SocialLinks socials={socials} />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Work or Personal Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Share details about an opportunity, team role, or project..."
                value={formState.message}
                onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              <Send size={16} />
              Send Email
            </button>

            {submitted && (
              <div className="form-feedback" role="status">
                Your email app was opened to send a message to {personal.email}.
              </div>
            )}
          </form>
        </div>
      </div>

      {copiedValue && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="var(--success)" />
          <span>Copied {copiedValue}</span>
        </div>
      )}
    </section>
  );
}
