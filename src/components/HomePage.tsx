import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_PROJECTS,
  LEADERSHIP_ATHLETICS,
  PROFILE,
  SKILL_GROUPS,
  TECH_EVENTS,
  type FeaturedProject,
} from '../data/portfolio';
import type { HomeSection } from './Navbar';
import { prefersReducedMotion, pulseElement } from '../utils/motion';

interface HomePageProps {
  onSelectProject: (slug: string) => void;
  onNavigateSection: (section: HomeSection) => void;
  onNavigateForEmployers: () => void;
}

function ProjectVisual({ project }: { project: FeaturedProject }) {
  const visual = project.heroVisual;
  const stageRef = useRef<HTMLDivElement | null>(null);

  if (visual.type === 'stallseeker-trio') {
    const animatePhones = (offsetY: number) => {
      if (prefersReducedMotion() || !stageRef.current) return;
      const phones = stageRef.current.querySelectorAll('.trio-phone');
      animate(phones, {
        y: offsetY,
        duration: 420,
        delay: stagger(55),
        ease: 'outExpo',
      });
    };

    return (
      <div
        ref={stageRef}
        className="trio-stage"
        onMouseEnter={() => animatePhones(-8)}
        onMouseLeave={() => animatePhones(0)}
      >
        {visual.screens.map((screen) => (
          <div key={screen.src} className="trio-phone" data-trio-phone>
            <img src={screen.src} alt={screen.alt} loading="eager" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`work-media-frame${
        visual.fit === 'contain' ? ' work-media-frame--contain' : ''
      }`}
    >
      <img src={visual.src} alt={visual.alt} loading="lazy" />
    </div>
  );
}

export function HomePage({
  onSelectProject,
  onNavigateSection,
  onNavigateForEmployers,
}: HomePageProps) {
  const [copied, setCopied] = useState(false);
  const [cgpaDisplay, setCgpaDisplay] = useState('3.82');
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // 1. Clean Hero staggered entrance + gentle CGPA count-up
    const heroTargets = root.querySelectorAll('[data-hero-stagger]');
    if (heroTargets.length > 0) {
      animate(heroTargets, {
        y: [16, 0],
        opacity: [0, 1],
        duration: 680,
        delay: stagger(65),
        ease: 'outExpo',
      });
    }

    const portraitEl = root.querySelector('[data-hero-portrait]');
    if (portraitEl) {
      animate(portraitEl, {
        y: [18, 0],
        scale: [0.97, 1],
        opacity: [0, 1],
        duration: 760,
        delay: 140,
        ease: 'outExpo',
      });
    }

    const counter = { value: 0 };
    const cgpaAnim = animate(counter, {
      value: 3.82,
      duration: 950,
      delay: 260,
      ease: 'outQuart',
      onUpdate: () => {
        setCgpaDisplay(counter.value.toFixed(2));
      },
    });

    // 2. Scroll-triggered subtle section reveals via IntersectionObserver + Anime.js
    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-section]'));
    const animated = new WeakSet<HTMLElement>();

    const revealSection = (section: HTMLElement) => {
      if (animated.has(section)) return;
      animated.add(section);

      const items = section.querySelectorAll<HTMLElement>('[data-reveal-item]');
      if (items.length > 0) {
        animate(items, {
          y: [18, 0],
          opacity: [0, 1],
          duration: 620,
          delay: stagger(75),
          ease: 'outExpo',
        });
      }

      const phones = section.querySelectorAll<HTMLElement>('[data-trio-phone]');
      if (phones.length > 0) {
        animate(phones, {
          y: [22, 0],
          opacity: [0, 1],
          duration: 640,
          delay: stagger(95, { start: 100 }),
          ease: 'outExpo',
        });
      }

      const tags = section.querySelectorAll<HTMLElement>('[data-reveal-tag]');
      if (tags.length > 0) {
        animate(tags, {
          y: [8, 0],
          opacity: [0, 1],
          duration: 420,
          delay: stagger(18, { start: 120 }),
          ease: 'outQuart',
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealSection(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        revealSection(section);
      } else {
        section
          .querySelectorAll<HTMLElement>('[data-reveal-item], [data-reveal-tag], [data-trio-phone]')
          .forEach((el) => {
            el.style.opacity = '0';
          });
        observer.observe(section);
      }
    });

    return () => {
      cgpaAnim.pause();
      observer.disconnect();
    };
  }, []);

  const handleCopyEmail = async (buttonEl: HTMLButtonElement) => {
    pulseElement(buttonEl);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <main ref={rootRef}>
      {/* Hero */}
      <section id="top" className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow mono" data-hero-stagger>
              {PROFILE.eyebrow}
            </div>

            <h1 className="hero-name" data-hero-stagger>
              {PROFILE.displayName}
            </h1>
            <p className="hero-bio" data-hero-stagger>
              {PROFILE.heroSummary}
            </p>

            <div className="hero-actions" data-hero-stagger>
              <a
                href="#/work"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('work');
                }}
              >
                View work <ArrowUpRight size={15} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={15} /> Resume
              </a>
              <span className="hero-inline-links">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  GitHub <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </span>
            </div>

            <div className="hero-facts" data-hero-stagger>
              <div>
                <div className="fact-value">{cgpaDisplay} / 4.00</div>
                <div className="fact-label">CGPA</div>
              </div>
              <div>
                <div className="fact-value">Mobile, Web &amp; AI</div>
                <div className="fact-label">Flutter, Laravel &amp; Python</div>
              </div>
              <div>
                <div className="fact-value">Jan - May 2027</div>
                <div className="fact-label">Internship window</div>
              </div>
            </div>
          </div>

          <figure className="portrait-figure" data-hero-portrait>
            <div className="portrait-box">
              <img src={PROFILE.portraitUrl} alt="Portrait of Adam Danish" />
            </div>
          </figure>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="section" data-reveal-section>
        <div className="container">
          <div className="section-top" data-reveal-item>
            <h2 className="section-title">Selected Work</h2>
          </div>

          <div className="work-stack">
            {FEATURED_PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="work-row"
                data-reveal-item
                onClick={() => onSelectProject(project.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project.slug);
                  }
                }}
                tabIndex={0}
                role="link"
                aria-label={`Read case study for ${project.title}`}
              >
                <div className="project-content">
                  <div className="project-meta-row mono">
                    <span className="project-num">0{index + 1}</span>
                    <span>{project.category}</span>
                    <span>/</span>
                    <span>{project.year}</span>
                  </div>

                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-subtitle">{project.subtitle}</div>
                  </div>

                  <p className="project-summary">{project.summary}</p>

                  <div className="flagship-highlights">
                    {project.highlights.map((item) => (
                      <div key={item.title}>
                        <strong>{item.title}</strong>
                        <span>{item.subtitle}</span>
                      </div>
                    ))}
                  </div>

                  <div className="project-stack mono">{project.stack.join(' · ')}</div>

                  <div className="project-actions-row">
                    <span className="project-cta">
                      Read case study <ArrowUpRight size={15} />
                    </span>
                    {project.links[0] && (
                      <a
                        href={project.links[0].href}
                        target="_blank"
                        rel="noreferrer"
                        className="project-ext-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.links[0].label} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <ProjectVisual project={project} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About & Skills */}
      <section id="about" className="section" data-reveal-section>
        <div className="container">
          <div className="section-top" data-reveal-item>
            <h2 className="section-title">About &amp; Skills</h2>
          </div>

          <div className="two-col">
            <div className="about-text">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} data-reveal-item>
                  {paragraph}
                </p>
              ))}

              <div className="edu-stack">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="edu-item" data-reveal-item>
                    <div className="edu-head">
                      <span className="edu-school">{edu.institution}</span>
                      <span className="mono edu-period">{edu.period}</span>
                    </div>
                    <div className="edu-subline">
                      <span className="edu-program">{edu.program}</span>
                      <span className="edu-meta">{edu.meta}</span>
                    </div>
                    {edu.coursework && (
                      <div className="edu-coursework">
                        <div className="edu-coursework-label mono">Relevant coursework</div>
                        <div className="tag-list">
                          {edu.coursework.map((course) => (
                            <span key={course} className="tag">
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="skill-stack">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className="skill-group" data-reveal-item>
                  <div className="skill-group-label">{group.label}</div>
                  <div className="tag-list">
                    {group.items.map((item) => (
                      <span key={item} className="tag" data-reveal-tag>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Extracurriculars */}
      <section id="credentials" className="section" data-reveal-section>
        <div className="container">
          <div className="section-top" data-reveal-item>
            <h2 className="section-title">Credentials &amp; Extracurriculars</h2>
          </div>

          <div className="credentials-grid">
            <div className="cred-sidebar">
              <div>
                <div className="cred-group-head" data-reveal-item>
                  <h3 className="cred-group-title">Tech &amp; Hackathons</h3>
                  <span className="mono cred-group-count">{TECH_EVENTS.length}</span>
                </div>
                <div className="cred-list">
                  {TECH_EVENTS.map((item) => (
                    <div key={item.title} className="cred-row" data-reveal-item>
                      <div>
                        <div className="cred-title">{item.title}</div>
                        <div className="cred-org">{item.detail}</div>
                      </div>
                      <span className="mono cred-date">{item.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="cred-group-head" data-reveal-item>
                  <h3 className="cred-group-title">Leadership &amp; Athletics</h3>
                  <span className="mono cred-group-count">{LEADERSHIP_ATHLETICS.length}</span>
                </div>
                <div className="cred-list">
                  {LEADERSHIP_ATHLETICS.map((item) => (
                    <div key={item.title} className="cred-row" data-reveal-item>
                      <div>
                        <div className="cred-title">{item.title}</div>
                        <div className="cred-org">{item.detail}</div>
                      </div>
                      <span className="mono cred-date">{item.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="cred-group-head" data-reveal-item>
                <h3 className="cred-group-title">Certifications</h3>
                <span className="mono cred-group-count">{CERTIFICATIONS.length}</span>
              </div>
              <div className="cred-list">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="cred-row" data-reveal-item>
                    <div>
                      <div className="cred-title">{cert.title}</div>
                      <div className="cred-org">{cert.org}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section" data-reveal-section>
        <div className="container">
          <div className="contact-card" data-reveal-item>
            <div>
              <h2>Get in touch</h2>
              <p>
                I am looking for a Software Engineering internship from{' '}
                <strong>11 January to 14 May 2027</strong>. Feel free to reach out for mobile,
                full-stack web, QA automation, or AI roles.
              </p>
              <div className="contact-actions">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    'Internship Opportunity - Adam Danish'
                  )}`}
                  className="btn btn-primary"
                >
                  <Mail size={15} /> Email me
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={(e) => handleCopyEmail(e.currentTarget)}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
                <a
                  href="#/for-employers"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateForEmployers();
                  }}
                >
                  For Employers <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`} className="contact-row">
                <span className="contact-row-label">Email</span>
                <span className="contact-row-val">
                  {PROFILE.email} <ArrowUpRight size={14} />
                </span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-row-label">LinkedIn</span>
                <span className="contact-row-val">
                  adamdanishmuhamadazizi <ArrowUpRight size={14} />
                </span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-row-label">GitHub</span>
                <span className="contact-row-val">
                  github.com/Adam-Danish <ArrowUpRight size={14} />
                </span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-row-label">Resume</span>
                <span className="contact-row-val">
                  View Resume <ArrowUpRight size={14} />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
