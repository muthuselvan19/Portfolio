import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
};

export function SocialIcon({ name, size = 18 }) {
  const Icon = ICON_MAP[name] || Mail;
  return <Icon size={size} />;
}

export function SocialLinks({ socials, className = 'hero-socials', children }) {
  return (
    <div className={className} aria-label="Social links">
      {socials
        .filter((item) => Boolean(item.href))
        .map((item) => {
          const isExternal = item.href.startsWith('http');
          return (
            <a
              key={item.label}
              href={item.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer noopener' : undefined}
              className="icon-btn"
              aria-label={item.label}
              title={item.label}
            >
              <SocialIcon name={item.icon} />
            </a>
          );
        })}
      {children}
    </div>
  );
}
