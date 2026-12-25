import React, { useState, useEffect, useRef } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SocialIcon } from './Icons';

export default function Hero() {
  const [greetIdx, setGreetIdx] = useState(0);
  const tiltRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setGreetIdx((prev) => (prev + 1) % PROFILE.greetings.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia('(max-width: 960px)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  };

  const handleMouseLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__floor" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span key={greetIdx} className="hero__greeting">
              {PROFILE.greetings[greetIdx]}
            </span>
            <span>— {PROFILE.roleLabel}</span>
          </div>

          <h1 className="hero__title">
            <span>{PROFILE.firstName}</span>
            <span className="is-accent">{PROFILE.lastName}</span>
          </h1>

          <p className="hero__lead">{PROFILE.lead}</p>
          <p className="hero__bio">{PROFILE.bio}</p>

          <div className="hero__ctas">
            <a href="#projects" className="btn btn--primary">
              View projects <ArrowDownRight size={17} />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
            >
              <FileText size={16} /> Resume
            </a>
          </div>

          <div className="hero__facts">
            {PROFILE.heroFacts.map((fact) => (
              <div key={fact.label}>
                <div className="hero__fact-label">{fact.label}</div>
                <div className={`hero__fact-value tone-${fact.tone}`}>{fact.value}</div>
              </div>
            ))}
          </div>

          <div className="hero__socials" aria-label="Social links">
            {PROFILE.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle"
                aria-label={s.name}
                title={`${s.name} (${s.handle})`}
              >
                <SocialIcon name={s.icon} size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div
            className="hero-card-stack"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="float-badge float-badge--top">
              <span className="float-badge__dot is-violet" aria-hidden="true" />
              {PROFILE.heroCard.badgeTop}
            </div>

            <div className="hero-card-backdrop" aria-hidden="true" />

            <div className="hero-card-wrap" ref={tiltRef}>
              <div className="hero-card">
                <div className="hero-card__eyebrow">{PROFILE.heroCard.eyebrow}</div>
                <h2 className="hero-card__title">{PROFILE.heroCard.title}</h2>
                <p className="hero-card__sub">{PROFILE.heroCard.subtitle}</p>
                <ul className="hero-card__list">
                  {PROFILE.heroCard.milestones.map((m) => (
                    <li key={m.label}>
                      <strong>{m.label}</strong>
                      <span>{m.meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="float-badge float-badge--bottom">
              <span className="float-badge__dot is-coral" aria-hidden="true" />
              {PROFILE.heroCard.badgeBottom}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
