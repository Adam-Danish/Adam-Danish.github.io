import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowLeft, ArrowUp, ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import {
  EMPLOYER_EVIDENCE,
  EMPLOYER_HABITS,
  EMPLOYER_LOGISTICS,
  EMPLOYER_PILLARS,
  PROFILE,
} from '../data/portfolio';
import {
  nudgeTopIcon,
  prefersReducedMotion,
  pulseElement,
  smoothScrollTo,
} from '../utils/motion';

interface ForEmployersPageProps {
  onBackHome: () => void;
  onSelectProject: (slug: string) => void;
}

export function ForEmployersPage({ onBackHome, onSelectProject }: ForEmployersPageProps) {
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Internship Opportunity - Adam Danish'
  )}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const heroItems = root.querySelectorAll('[data-emp-hero]');
    if (heroItems.length > 0) {
      animate(heroItems, {
        y: [16, 0],
        opacity: [0, 1],
        duration: 620,
        delay: stagger(55),
        ease: 'outExpo',
      });
    }

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-emp-section]'));
    const seen = new WeakSet<HTMLElement>();

    const reveal = (section: HTMLElement) => {
      if (seen.has(section)) return;
      seen.add(section);
      const items = section.querySelectorAll<HTMLElement>('[data-emp-item]');
      if (items.length > 0) {
        animate(items, {
          y: [18, 0],
          opacity: [0, 1],
          duration: 580,
          delay: stagger(65),
          ease: 'outExpo',
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top < window.innerHeight * 0.92) {
        reveal(sec);
      } else {
        sec.querySelectorAll<HTMLElement>('[data-emp-item]').forEach((el) => {
          el.style.opacity = '0';
        });
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleCopy = async (btn: HTMLButtonElement) => {
    pulseElement(btn);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoHref;
    }
  };

  return (
    <main ref={rootRef} className="emp-page">
      {/* Top Recruiter Brief + Logistics */}
      <section className="emp-hero">
        <div className="container">
          <a
            href="#/"
            className="back-btn"
            data-emp-hero
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
          >
            <ArrowLeft size={15} /> Back to overview
          </a>

          <div className="emp-hero-grid">
            <div>
              <div className="hero-eyebrow mono" data-emp-hero>
                For Employers / Internship Brief
              </div>
              <h1 className="emp-title" data-emp-hero>
                Looking for an engineering team where I can ship real features.
              </h1>
              <p className="emp-lead" data-emp-hero>
                I&apos;m a final-year Software Engineering student at GMI seeking an 18-week
                internship from <strong>11 January to 14 May 2027</strong>. I&apos;ve built and
                tested applications across Flutter, Laravel, React, and Python, and I&apos;m happy
                to complete a practical take-home task or technical walkthrough.
              </p>

              <div className="hero-actions" data-emp-hero>
                <a href={mailtoHref} className="btn btn-primary">
                  <Mail size={15} /> Email for internship
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <FileText size={15} /> View Resume
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={(e) => handleCopy(e.currentTarget)}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
              </div>
            </div>

            <div className="emp-logistics-card" data-emp-hero>
              <div className="emp-logistics-title mono">Internship Details</div>
              <div className="emp-logistics-list">
                {EMPLOYER_LOGISTICS.map((row) => (
                  <div key={row.label} className="emp-logistics-row">
                    <span className="emp-logistics-label">{row.label}</span>
                    <span className="emp-logistics-val">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where I Can Contribute */}
      <section className="section" data-emp-section>
        <div className="container">
          <div className="section-top" data-emp-item>
            <h2 className="section-title">What I Can Help With</h2>
          </div>

          <div className="emp-pillars-grid">
            {EMPLOYER_PILLARS.map((pillar) => (
              <div key={pillar.num} className="emp-pillar-card" data-emp-item>
                <div className="mono project-num">{pillar.num}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                <div className="emp-pillar-tools mono">{pillar.tools}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Proof from Shipped Work */}
      <section className="section" data-emp-section>
        <div className="container">
          <div className="section-top" data-emp-item>
            <h2 className="section-title">Project Highlights</h2>
          </div>

          <div className="emp-proof-list">
            {EMPLOYER_EVIDENCE.map((item) => (
              <div key={item.slug} className="emp-proof-row" data-emp-item>
                <div className="emp-proof-head">
                  <h3>{item.title}</h3>
                  <span className="emp-proof-badge mono">{item.badge}</span>
                </div>
                <p className="emp-proof-body">{item.proof}</p>
                <div className="emp-proof-links">
                  <a
                    href={`#/work/${item.slug}`}
                    className="project-cta"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProject(item.slug);
                    }}
                  >
                    Read case study <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={item.externalHref}
                    target="_blank"
                    rel="noreferrer"
                    className="project-ext-link"
                  >
                    {item.externalLabel} <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="section" style={{ borderBottom: 0 }} data-emp-section>
        <div className="container">
          <div className="section-top" data-emp-item>
            <h2 className="section-title">Working Style</h2>
          </div>

          <div className="emp-habits-grid">
            {EMPLOYER_HABITS.map((habit) => (
              <div key={habit.title} className="emp-habit-item" data-emp-item>
                <h3>{habit.title}</h3>
                <p>{habit.body}</p>
              </div>
            ))}
          </div>

          <div className="case-bottom-actions" data-emp-item>
            <a
              href="#/"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
            >
              <ArrowLeft size={15} /> Back to portfolio
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={(e) => {
                nudgeTopIcon(e.currentTarget);
                smoothScrollTo(0);
              }}
            >
              Back to top <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
