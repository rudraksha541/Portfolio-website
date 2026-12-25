import React, { useEffect } from 'react';
import { Printer, X, Mail, Phone, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ fontSize: '1.7rem', marginBottom: 6 }}>{PROFILE.fullName}</h3>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                fontSize: '0.84rem',
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Phone size={13} /> {PROFILE.phone}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Mail size={13} /> {PROFILE.email}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={13} /> {PROFILE.shortLocation}
              </span>
            </div>
          </div>

          <div className="no-print" style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn--primary"
              style={{ padding: '9px 15px', fontSize: '0.82rem' }}
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print / PDF
            </button>
            <button type="button" className="modal-close" onClick={onClose} aria-label="Close resume">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-section">
          <h4>Education</h4>
          <p style={{ fontWeight: 700 }}>{EDUCATION.school}</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {EDUCATION.degree} · CGPA: {EDUCATION.cgpa} · {EDUCATION.period}
          </p>
        </div>

        <div className="modal-section">
          <h4>Skills Summary</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
            <strong style={{ color: 'var(--text)' }}>Languages:</strong> Java, JavaScript, SQL, Python
            <br />
            <strong style={{ color: 'var(--text)' }}>Frameworks:</strong> ReactJS, Express.js, Node.js, FastAPI
            <br />
            <strong style={{ color: 'var(--text)' }}>Tools &amp; Platforms:</strong> Git, GitHub, AWS, Vercel, Android Studio, IPFS, VS Code, IntelliJ IDEA, Postman
            <br />
            <strong style={{ color: 'var(--text)' }}>Concepts:</strong> OOP, DSA, REST APIs, Blockchain (Polkadot), Smart Contracts
            <br />
            <strong style={{ color: 'var(--text)' }}>Soft Skills:</strong> Communication, Teamwork, Adaptability
          </p>
        </div>

        <div className="modal-section">
          <h4>Work Experience</h4>
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                  fontWeight: 700,
                }}
              >
                <span>
                  {exp.role} · {exp.company} ({exp.location})
                </span>
                <span style={{ fontSize: '0.84rem', color: 'var(--accent)' }}>{exp.period}</span>
              </div>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="modal-section" style={{ marginBottom: 0 }}>
          <h4>Projects</h4>
          {PROJECTS.map((proj) => (
            <div key={proj.id} style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 700 }}>
                {proj.title}{' '}
                <span style={{ fontWeight: 500, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  | {proj.shortTech.join(', ')}
                </span>
              </div>
              <ul style={{ margin: '5px 0 0', paddingLeft: 18, fontSize: '0.87rem', color: 'var(--text-muted)' }}>
                {proj.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
