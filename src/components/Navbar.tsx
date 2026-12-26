import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export type HomeSection = 'top' | 'work' | 'about' | 'credentials' | 'contact';

interface NavbarProps {
  activeSection: HomeSection;
  isCaseStudy: boolean;
  isForEmployers: boolean;
  onNavigateSection: (section: HomeSection) => void;
  onNavigateForEmployers: () => void;
}

const SECTION_ITEMS: { id: Exclude<HomeSection, 'top'>; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activeSection,
  isCaseStudy,
  isForEmployers,
  onNavigateSection,
  onNavigateForEmployers,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const goSection = (section: HomeSection) => {
    setMenuOpen(false);
    onNavigateSection(section);
  };

  const goEmployers = () => {
    setMenuOpen(false);
    onNavigateForEmployers();
  };

  const activeNavId = isForEmployers
    ? 'for-employers'
    : isCaseStudy
      ? 'work'
      : activeSection === 'top'
        ? null
        : activeSection;

  useEffect(() => {
    const syncIndicator = (instant = false) => {
      const indicator = indicatorRef.current;
      const navEl = navRef.current;
      if (!indicator || !navEl) return;

      const reducedMotion =
        instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const activeLink = activeNavId ? linkRefs.current[activeNavId] : null;

      if (!activeLink) {
        animate(indicator, {
          opacity: 0,
          duration: reducedMotion ? 0 : 180,
          ease: 'outQuad',
        });
        return;
      }

      const navRect = navEl.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const left = linkRect.left - navRect.left;
      const width = linkRect.width;

      animate(indicator, {
        x: left,
        width,
        opacity: 1,
        duration: reducedMotion ? 0 : 340,
        ease: 'outExpo',
      });
    };

    syncIndicator();
    const onResize = () => syncIndicator(true);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeNavId]);

  return (
    <header className="header">
      <div className="container header-inner">
        <a
          href="#/"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            goSection('top');
          }}
        >
          {PROFILE.displayName}
        </a>

        <nav ref={navRef} className="nav-links" aria-label="Primary">
          {SECTION_ITEMS.slice(0, 3).map((item) => (
            <a
              key={item.id}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              href={`#/${item.id}`}
              className={`nav-link${activeNavId === item.id ? ' active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                goSection(item.id);
              }}
            >
              {item.label}
            </a>
          ))}

          <a
            ref={(el) => {
              linkRefs.current['for-employers'] = el;
            }}
            href="#/for-employers"
            className={`nav-link${activeNavId === 'for-employers' ? ' active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              goEmployers();
            }}
          >
            For Employers
          </a>

          <a
            ref={(el) => {
              linkRefs.current.contact = el;
            }}
            href="#/contact"
            className={`nav-link${activeNavId === 'contact' ? ' active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              goSection('contact');
            }}
          >
            Contact
          </a>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
          >
            Resume
          </a>
          <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div className={`nav-mobile${menuOpen ? ' open' : ''}`}>
        {SECTION_ITEMS.slice(0, 3).map((item) => (
          <a
            key={item.id}
            href={`#/${item.id}`}
            className={`nav-link${activeNavId === item.id ? ' active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              goSection(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#/for-employers"
          className={`nav-link${activeNavId === 'for-employers' ? ' active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            goEmployers();
          }}
        >
          For Employers
        </a>
        <a
          href="#/contact"
          className={`nav-link${activeNavId === 'contact' ? ' active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            goSection('contact');
          }}
        >
          Contact
        </a>
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Resume
        </a>
      </div>
    </header>
  );
}
