import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  type FeaturedProject,
  type ProjectScreenshot,
} from '../data/portfolio';
import { nudgeTopIcon, prefersReducedMotion, smoothScrollTo } from '../utils/motion';

interface CaseStudyPageProps {
  project: FeaturedProject;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

export function CaseStudyPage({
  project,
  onBack,
  onSelectProject,
}: CaseStudyPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState<number>(0);
  const pageRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);
  const { caseStudy } = project;
  const screenshots = caseStudy.screenshots;
  const activeShot: ProjectScreenshot | null =
    lightboxIndex !== null ? screenshots[lightboxIndex] ?? null : null;

  useEffect(() => {
    setLightboxIndex(null);
    setSlideDir(0);
  }, [project.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && screenshots.length > 1) {
        setSlideDir(1);
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
      } else if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        setSlideDir(-1);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, screenshots.length]);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || prefersReducedMotion()) return;

    const nodes = page.querySelectorAll('[data-case-stagger]');
    if (nodes.length > 0) {
      animate(nodes, {
        y: [16, 0],
        opacity: [0, 1],
        duration: 580,
        delay: stagger(48),
        ease: 'outExpo',
      });
    }

    const gallery = galleryRef.current;
    if (!gallery) return;

    const cards = gallery.querySelectorAll<HTMLElement>('[data-gallery-card]');
    if (cards.length === 0) return;

    const revealGallery = () => {
      animate(cards, {
        y: [22, 0],
        opacity: [0, 1],
        duration: 600,
        delay: stagger(85),
        ease: 'outExpo',
      });
    };

    const rect = gallery.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      revealGallery();
      return;
    }

    cards.forEach((c) => {
      c.style.opacity = '0';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealGallery();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(gallery);
    return () => observer.disconnect();
  }, [project.slug]);

  useEffect(() => {
    const box = lightboxRef.current;
    if (lightboxIndex === null || !box || prefersReducedMotion()) return;

    if (slideDir !== 0) {
      animate(box, {
        x: [slideDir * 28, 0],
        opacity: [0.4, 1],
        duration: 280,
        ease: 'outExpo',
      });
    } else {
      animate(box, {
        scale: [0.95, 1],
        opacity: [0, 1],
        duration: 260,
        ease: 'outExpo',
      });
    }
  }, [lightboxIndex, slideDir]);

  const scrollToBlock = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 84);
    smoothScrollTo(y);
  };

  const idx = FEATURED_PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    FEATURED_PROJECTS[(idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length];
  const nextProject = FEATURED_PROJECTS[(idx + 1) % FEATURED_PROJECTS.length];
  const leadScreenshot = screenshots[0];
  const hasPortraitGallery = screenshots.some((s) => s.aspect === 'portrait');

  return (
    <main ref={pageRef} className="case-page">
      <div className="container">
        <a
          href="#/work"
          className="back-btn"
          data-case-stagger
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          <ArrowLeft size={15} /> Back to projects
        </a>

        {/* Full-width balanced 2-column header */}
        <div className="case-hero-grid">
          <div data-case-stagger>
            <div className="case-kicker mono">
              {project.category} / {project.year}
            </div>
            <h1 className="case-headline">{caseStudy.headline}</h1>
            <p className="case-lead">{caseStudy.lead}</p>

            {project.links.length > 0 && (
              <div className="case-cta-row">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn ${link.primary ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {link.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {leadScreenshot && (
            <button
              type="button"
              className="case-hero-visual"
              data-case-stagger
              onClick={() => {
                setSlideDir(0);
                setLightboxIndex(0);
              }}
              aria-label={`Inspect preview: ${leadScreenshot.caption}`}
            >
              <img src={leadScreenshot.src} alt={leadScreenshot.caption} />
            </button>
          )}
        </div>

        <div className="case-meta-grid case-meta-grid--two" data-case-stagger>
          <div>
            <div className="case-meta-label mono">Project Type</div>
            <div className="case-meta-value">{project.context}</div>
          </div>
          <div>
            <div className="case-meta-label mono">Stack</div>
            <div className="case-meta-value">{project.stack.join(', ')}</div>
          </div>
        </div>

        {/* 2-Column Body: Sticky Key Metrics + TOC left, Narrative right */}
        <div className="case-layout">
          <aside className="case-sidebar" data-case-stagger>
            <div className="case-metrics-stack">
              {caseStudy.metrics.map((metric) => (
                <div key={metric.label} className="case-metric-card">
                  <div className="case-metric-val">{metric.value}</div>
                  <div className="case-metric-lbl">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="case-toc" aria-label="On this page">
              <div className="case-toc-label mono">Sections</div>
              <button
                type="button"
                className="case-toc-btn"
                onClick={() => scrollToBlock('case-problem')}
              >
                Overview
              </button>
              <button
                type="button"
                className="case-toc-btn"
                onClick={() => scrollToBlock('case-build')}
              >
                Features
              </button>
              <button
                type="button"
                className="case-toc-btn"
                onClick={() => scrollToBlock('case-challenge')}
              >
                How It Works
              </button>
              <button
                type="button"
                className="case-toc-btn"
                onClick={() => scrollToBlock('case-testing')}
              >
                Testing
              </button>
              <button
                type="button"
                className="case-toc-btn"
                onClick={() => scrollToBlock('case-gallery')}
              >
                Screenshots
              </button>
              <button
                type="button"
                className="case-toc-btn"
                onClick={() => scrollToBlock('case-outcome')}
              >
                Results
              </button>
            </div>
          </aside>

          <div className="case-article">
            <section id="case-problem" className="case-block" data-case-stagger>
              <h2>Overview</h2>
              {caseStudy.problem.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>

            <section id="case-build" className="case-block" data-case-stagger>
              <h2>Features</h2>
              <ul className="case-list">
                {caseStudy.build.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="case-challenge" className="case-block" data-case-stagger>
              <h2>How It Works</h2>
              <div className="challenge-box">
                <h3>{caseStudy.hardPartTitle}</h3>
                <p>{caseStudy.hardPart}</p>
              </div>
            </section>

            <section id="case-testing" className="case-block" data-case-stagger>
              <h2>Testing</h2>
              <ul className="case-list">
                {caseStudy.testingAndQuality.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="case-outcome" className="case-block" data-case-stagger>
              <h2>Results</h2>
              <p>{caseStudy.outcome}</p>
            </section>
          </div>
        </div>

        {/* Full-Width Screenshots Gallery */}
        {screenshots.length > 0 && (
          <section
            ref={galleryRef}
            id="case-gallery"
            className="case-gallery-section"
          >
            <h2>Screenshots</h2>
            <div
              className={`gallery-grid${!hasPortraitGallery ? ' gallery-grid--two' : ''}`}
            >
              {screenshots.map((shot, shotIndex) => (
                <figure
                  key={shot.src}
                  data-gallery-card
                  className={`gallery-item${
                    hasPortraitGallery && shot.aspect === 'wide' ? ' gallery-item--wide' : ''
                  }${shot.aspect === 'portrait' ? ' gallery-item--portrait' : ''}`}
                >
                  <button
                    type="button"
                    className="gallery-btn"
                    onClick={() => {
                      setSlideDir(0);
                      setLightboxIndex(shotIndex);
                    }}
                    aria-label={`View screenshot: ${shot.caption}`}
                  >
                    <img src={shot.src} alt={shot.caption} loading="lazy" />
                  </button>
                  <figcaption className="gallery-caption">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="case-bottom-actions" data-case-stagger>
          <a
            href="#/work"
            className="btn btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            <ArrowLeft size={15} /> Back to all projects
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

        <nav className="case-pager" aria-label="Adjacent projects" data-case-stagger>
          <a
            href={`#/work/${prevProject.slug}`}
            className="pager-card"
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(prevProject.slug);
            }}
          >
            <span className="pager-label">
              <ArrowLeft size={13} /> Previous project
            </span>
            <span className="pager-title">{prevProject.title}</span>
          </a>

          <a
            href={`#/work/${nextProject.slug}`}
            className="pager-card pager-card--next"
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(nextProject.slug);
            }}
          >
            <span className="pager-label">
              Next project <ArrowRight size={13} />
            </span>
            <span className="pager-title">{nextProject.title}</span>
          </a>
        </nav>
      </div>

      {activeShot && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            ref={lightboxRef}
            className="lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={activeShot.src} alt={activeShot.caption} />
            <div className="lightbox-bar">
              <span>
                ({lightboxIndex + 1}/{screenshots.length}) {activeShot.caption}
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                {screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lightbox-close"
                      aria-label="Previous screenshot"
                      onClick={() => {
                        setSlideDir(-1);
                        setLightboxIndex(
                          (lightboxIndex - 1 + screenshots.length) % screenshots.length
                        );
                      }}
                    >
                      <ArrowLeft size={14} /> Prev
                    </button>
                    <button
                      type="button"
                      className="lightbox-close"
                      aria-label="Next screenshot"
                      onClick={() => {
                        setSlideDir(1);
                        setLightboxIndex((lightboxIndex + 1) % screenshots.length);
                      }}
                    >
                      Next <ArrowRight size={14} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setLightboxIndex(null)}
                >
                  <X size={14} /> Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
