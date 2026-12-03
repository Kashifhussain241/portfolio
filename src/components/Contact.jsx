import Section from './Section.jsx';
import { profile } from '../data.js';

export default function Contact() {
  const rows = [
    {
      label: 'GitHub',
      mark: 'GH',
      value: `github.com/${profile.github}`,
      href: `https://github.com/${profile.github}`,
      external: true,
    },
    {
      label: 'LinkedIn',
      mark: 'in',
      value: 'linkedin.com/in/kashif-hussain',
      href: profile.linkedin,
      external: true,
    },
  ];
  if (profile.email) {
    rows.push({
      label: 'Email',
      mark: '@',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    });
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Connect With Me">
      <p className="lead">{profile.openToWork}</p>
      <ul className="contact-list">
        {rows.map((r) => (
          <li key={r.label}>
            <a
              className="card contact-card"
              href={r.href}
              target={r.external ? '_blank' : undefined}
              rel={r.external ? 'noreferrer' : undefined}
            >
              <span className="contact-mark" aria-hidden="true">{r.mark}</span>
              <span className="contact-copy">
                <span className="contact-label">{r.label}</span>
                <span className="contact-value">{r.value}</span>
              </span>
              <span className="contact-arrow" aria-hidden="true">{r.external ? '↗' : '→'}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
