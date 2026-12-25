import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Send,
  ExternalLink,
  Code2,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatCounter from './components/StatCounter';
import ResumeModal from './components/ResumeModal';
import { BrandMark, SocialIcon } from './components/Icons';
import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  STATS,
  TOOLKIT_GROUPS,
} from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('rk-theme') || 'light';
    } catch {
      return 'light';
    }
  });
  const [preloaderCount, setPreloaderCount] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [localTime, setLocalTime] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formNotice, setFormNotice] = useState('');

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b0e13' : '#fbf9f4');
    }
    try {
      localStorage.setItem('rk-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Preloader 0 -> 100
  useEffect(() => {
    let val = 0;
    const timer = setInterval(() => {
      val += Math.floor(Math.random() * 14) + 8;
      if (val >= 100) {
        setPreloaderCount(100);
        clearInterval(timer);
        setTimeout(() => setPreloaderDone(true), 220);
      } else {
        setPreloaderCount(val);
      }
    }, 38);
    return () => clearInterval(timer);
  }, []);

  // Scroll progress + active section spy
  useEffect(() => {
    const ids = ['home', 'projects', 'toolkit', 'showcase', 'experience', 'about', 'contact'];
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);

      const spyPoint = scrollTop + 180;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= spyPoint) {
          current = id === 'showcase' ? 'projects' : id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Custom desktop cursor
  useEffect(() => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');

      const interactive = e.target.closest('a, button, input, textarea, [data-hoverable]');
      ring.classList.toggle('is-hover', Boolean(interactive));
    };

    const onLeave = () => {
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Live IST clock
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: PROFILE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date());
      setLocalTime(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formState;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Rudraksha,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with this message ready to send.');
    setFormState({ name: '', email: '', message: '' });
  };

  const marqueeLoop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      {/* Preloader */}
      <div className={`preloader ${preloaderDone ? 'is-done' : ''}`} aria-hidden={preloaderDone}>
        <div className="preloader__name">{PROFILE.fullName}</div>
        <div className="preloader__count">{String(preloaderCount).padStart(2, '0')}</div>
        <div className="preloader__bar">
          <span style={{ width: `${preloaderCount}%` }} />
        </div>
      </div>

      {/* Scroll Progress */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Custom Cursor */}
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />

      {/* Navbar */}
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} activeSection={activeSection} />

      <main>
        {/* Hero */}
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* Full-Bleed Neon Lime Marquee */}
        <div className="marquee" aria-label="Technologies marquee">
          <div className="marquee__track">
            {marqueeLoop.map((item, idx) => (
              <span className="marquee__item" key={`${item}-${idx}`}>
                <span>{item}</span>
                <span className={`marquee__dot c-${idx % 3}`} aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        {/* 01 — Selected Work */}
        <section id="projects" className="section-card section--projects">
          <div className="section-card__watermark" aria-hidden="true">
            01
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— Selected Work</div>
                <h2 className="section__title">Projects &amp; builds</h2>
              </div>
              <p className="section__lead">
                Hands-on systems spanning AI-assisted blockchain forensics, real-time computer vision,
                and live API dashboards.
              </p>
            </div>

            <div className="project-list" data-reveal="delay-1">
              {PROJECTS.map((project) => (
                <article key={project.id} className="project-row" data-hoverable="true">
                  <div className="project-row__idx">{project.id}</div>
                  <div>
                    <h3 className="project-row__title">{project.title}</h3>
                    <p className="project-row__desc">{project.description}</p>
                    <div className="project-row__tags">
                      {project.shortTech.map((tag) => (
                        <span key={tag} className="tech-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="project-row__media">
                    <img src={project.image} alt={`${project.title} interface preview`} loading="lazy" />
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-row__action"
                  >
                    {project.linkLabel} <ArrowUpRight size={15} />
                  </a>
                </article>
              ))}
            </div>

            <div className="subhead-row" data-reveal="">
              <h3>Featured Snapshots</h3>
              <p>Quick-glance cards for each build on GitHub</p>
            </div>

            <div className="work-bento" data-reveal="delay-1">
              {PROJECTS.map((project) => (
                <article key={`card-${project.id}`} className="work-card">
                  <div className="work-card__media">
                    <img src={project.image} alt={`${project.shortTitle} showcase`} loading="lazy" />
                    <span className="work-card__badge">{project.category}</span>
                  </div>
                  <div className="work-card__body">
                    <h4 className="work-card__title">{project.shortTitle}</h4>
                    <p className="work-card__desc">{project.highlights[0]}</p>
                    <div className="work-card__tags">
                      {project.shortTech.map((t) => (
                        <span key={t} className="tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="work-card__footer">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary"
                      >
                        <ExternalLink size={14} /> {project.slug === 'metatrace' ? 'Live demo' : 'GitHub'}
                      </a>
                      <a href="#showcase" className="btn btn--ghost">
                        <Code2 size={14} /> Details
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02 — Toolkit (Warm Peach) */}
        <section id="toolkit" className="section-card section--toolkit">
          <div className="section-card__watermark" aria-hidden="true">
            02
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— Tech Ecosystem</div>
                <h2 className="section__title">Stack &amp; tools I build with</h2>
              </div>
              <p className="section__lead">
                Practical languages, frameworks, cloud platforms, and Web3 primitives from my
                engineering coursework and project builds.
              </p>
            </div>

            {TOOLKIT_GROUPS.map((group) => (
              <div key={group.heading} className="toolkit-group" data-reveal="delay-1">
                <div className="toolkit-group__label">{group.heading}</div>
                <div className={`toolkit-grid cols-${group.columns}`}>
                  {group.items.map((item) => (
                    <div key={item.name} className="toolkit-pill">
                      <span
                        className="toolkit-pill__badge"
                        style={{ background: item.color }}
                        aria-hidden="true"
                      >
                        {item.badge}
                      </span>
                      <div>
                        <div className="toolkit-pill__name">{item.name}</div>
                        <div className="toolkit-pill__cat">{item.category}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 — Case Studies / Deep Dives (Soft Lavender) */}
        <section id="showcase" className="section-card section--cases">
          <div className="section-card__watermark" aria-hidden="true">
            03
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— Architecture Deep Dives</div>
                <h2 className="section__title">Three builds, start to finish</h2>
              </div>
              <p className="section__lead">
                How each project combines clean interface design with underlying machine learning,
                APIs, or decentralized verification.
              </p>
            </div>

            <div className="cases-bento" data-reveal="delay-1">
              {PROJECTS.map((project, index) => (
                <article
                  key={`case-${project.id}`}
                  className={`case-card ${index === 0 ? 'case-card--wide' : ''}`}
                >
                  <div className="case-card__media">
                    <img src={project.image} alt={`${project.title} detailed preview`} loading="lazy" />
                  </div>
                  <div className="case-card__body">
                    <div className="case-card__eyebrow">{project.eyebrow}</div>
                    <h3 className="case-card__title">{project.title}</h3>
                    <ul className="case-card__points">
                      {project.highlights.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                    <div className="case-card__meta">
                      <span className="case-card__role">{project.roleLabel}</span>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-card__link"
                      >
                        {project.slug === 'metatrace' ? 'View live' : 'GitHub'} <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — Impact / Academic & Engineering Snapshot (Purple Gradient) */}
        <section className="section-card section--stats">
          <div className="section-card__watermark" aria-hidden="true">
            04
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— By The Numbers</div>
                <h2 className="section__title">Engineering snapshot</h2>
              </div>
              <p className="section__lead">
                Key milestones from my Computer Engineering degree, internships, and shipped project
                work.
              </p>
            </div>

            <div className="stats-grid" data-reveal="delay-1">
              {STATS.map((stat) => (
                <div key={stat.label} className="stat-tile">
                  <div className="stat-tile__num">
                    <StatCounter
                      value={stat.value}
                      decimals={stat.decimals || 0}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="stat-tile__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 — Experience & Education (Ice Mint) */}
        <section id="experience" className="section-card section--experience">
          <div className="section-card__watermark" aria-hidden="true">
            05
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— Career &amp; Academics</div>
                <h2 className="section__title">Work history</h2>
                <div className="exp-header-cta">
                  <button type="button" className="btn btn--ghost" onClick={() => setResumeOpen(true)}>
                    <FileText size={16} /> View printable resume
                  </button>
                </div>
              </div>
              <p className="section__lead">
                Two remote front-end and web development internships focused on responsive interfaces,
                reusable components, and debugging.
              </p>
            </div>

            <div className="exp-list" data-reveal="delay-1">
              {EXPERIENCE.map((item) => (
                <article key={item.company} className="exp-item">
                  <div>
                    <div className="exp-item__period">{item.period}</div>
                    <div className="exp-item__loc">{item.location}</div>
                  </div>
                  <div>
                    <h3 className="exp-item__role">
                      {item.role} <span>· {item.company}</span>
                    </h3>
                    <ul className="exp-item__bullets">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <div className="exp-item__tags">
                      {item.tech.map((t) => (
                        <span key={t} className="tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="exp-bottom-grid" data-reveal="delay-2">
              <div className="exp-subcard">
                <div className="exp-subcard__label">Selected Projects (Resume)</div>
                <div className="exp-mini-projects">
                  {PROJECTS.map((proj) => (
                    <div key={`mini-${proj.id}`} className="exp-mini-project">
                      <div className="exp-mini-project__title">{proj.title}</div>
                      <p className="exp-mini-project__desc">{proj.highlights[0]}</p>
                      <div className="exp-item__tags">
                        {proj.shortTech.map((t) => (
                          <span key={t} className="tech-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="exp-subcard">
                <div className="exp-subcard__label">Education</div>
                <h3 className="edu-degree">{EDUCATION.degree}</h3>
                <div className="edu-school">{EDUCATION.school}</div>
                <div className="edu-meta">
                  {EDUCATION.location} · {EDUCATION.period}
                </div>
                <div className="edu-cgpa-box">
                  <strong>{EDUCATION.cgpa}</strong>
                  <span>CGPA</span>
                </div>
                <div className="exp-subcard__label" style={{ marginTop: 8 }}>
                  Soft Skills
                </div>
                <div className="exp-item__tags">
                  {EDUCATION.softSkills.map((skill) => (
                    <span key={skill} className="tech-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 — About (Warm Blush) */}
        <section id="about" className="section-card section--about">
          <div className="section-card__watermark" aria-hidden="true">
            06
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— About Me</div>
                <h2 className="section__title">How I work</h2>
              </div>
              <p className="section__lead">
                Curious by default, detail-oriented in the UI, and comfortable moving between frontend
                craft and backend systems.
              </p>
            </div>

            <div className="about-grid" data-reveal="delay-1">
              <div>
                <div className="about-copy">
                  {ABOUT.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="about-pillars">
                  {ABOUT.pillars.map((pillar) => (
                    <div key={pillar.title} className="about-pillar">
                      <h3>{pillar.title}</h3>
                      <p>{pillar.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="about-tech__title">Technologies</h3>
                <div className="about-tech-grid">
                  {ABOUT.techGrid.map((tech) => (
                    <div key={tech.name} className="about-tech-pill">
                      <span
                        className="about-tech-pill__dot"
                        style={{ background: tech.color }}
                        aria-hidden="true"
                      >
                        {tech.short}
                      </span>
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — Contact & Footer (Always Dark) */}
        <section id="contact" className="section-card section--contact">
          <div className="section-card__watermark" aria-hidden="true">
            07
          </div>
          <div className="container">
            <div className="section__header" data-reveal="">
              <div>
                <div className="section__eyebrow">— Contact</div>
                <h2 className="section__title">Start a conversation</h2>
              </div>
              <p className="section__lead">
                Open to full-time software engineering roles, internships, freelance web builds, and
                collaborations in AI or Web3.
              </p>
            </div>

            <div className="contact-grid" data-reveal="delay-1">
              <div className="contact-card">
                <form onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@email.com"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      placeholder="What are you building?"
                      required
                      value={formState.message}
                      onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    />
                  </div>
                  <button type="submit" className="btn btn--lime contact-form-submit">
                    <Send size={16} /> Send message
                  </button>
                  {formNotice && (
                    <div className="form-feedback" role="status">
                      <CheckCircle2 size={16} /> {formNotice}
                    </div>
                  )}
                </form>
              </div>

              <div className="contact-card">
                <div className="contact-info-group">
                  <div className="contact-info-label">Email</div>
                  <a href={`mailto:${PROFILE.email}`} className="contact-info-value is-lime">
                    {PROFILE.email}
                  </a>
                </div>

                <div className="contact-info-group">
                  <div className="contact-info-label">Phone</div>
                  <a href={PROFILE.phoneHref} className="contact-info-value">
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="contact-info-group">
                  <div className="contact-info-label">Based in</div>
                  <div className="contact-info-value">{PROFILE.location}</div>
                </div>

                <div className="contact-info-group">
                  <div className="contact-info-label">Local time</div>
                  <div className="contact-info-value is-lime">{localTime || 'Loading...'}</div>
                </div>

                <div className="contact-info-group">
                  <div className="contact-info-label">Social</div>
                  <div className="contact-socials">
                    {PROFILE.socials.map((s) => (
                      <a
                        key={`footer-${s.name}`}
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
              </div>
            </div>

            <footer className="site-footer">
              <div className="site-footer__brand">
                <BrandMark size={30} />
                <span>© 2026 {PROFILE.fullName}</span>
              </div>
              <div>{PROFILE.location}</div>
              <div>Built with React · Vite · Syne &amp; Archivo</div>
            </footer>
          </div>
        </section>
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
