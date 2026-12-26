import { useCallback, useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS } from './data/portfolio';
import { Navbar, type HomeSection } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ForEmployersPage } from './components/ForEmployersPage';
import { Footer } from './components/Footer';
import { smoothScrollTo } from './utils/motion';

const VALID_SECTIONS: HomeSection[] = ['top', 'work', 'about', 'credentials', 'contact'];

interface ParsedRoute {
  view: 'home' | 'project' | 'employers';
  projectSlug: string | null;
  section: HomeSection;
}

function parseRouteFromHash(): ParsedRoute {
  const hash = window.location.hash || '#/';

  if (/^#\/for-employers\/?$/.test(hash)) {
    return { view: 'employers', projectSlug: null, section: 'top' };
  }

  const projectMatch = hash.match(/^#\/work\/([^/?#]+)/);
  if (projectMatch) {
    return { view: 'project', projectSlug: projectMatch[1], section: 'work' };
  }

  const sectionMatch = hash.match(/^#\/?(work|about|credentials|contact)\/?$/);
  if (sectionMatch && VALID_SECTIONS.includes(sectionMatch[1] as HomeSection)) {
    return {
      view: 'home',
      projectSlug: null,
      section: sectionMatch[1] as HomeSection,
    };
  }

  return { view: 'home', projectSlug: null, section: 'top' };
}

function hashForSection(section: HomeSection): string {
  return section === 'top' ? '#/' : `#/${section}`;
}

export function App() {
  const initial = parseRouteFromHash();
  const [view, setView] = useState<'home' | 'project' | 'employers'>(initial.view);
  const [activeSlug, setActiveSlug] = useState<string | null>(initial.projectSlug);
  const [activeSection, setActiveSection] = useState<HomeSection>(initial.section);
  const isProgrammaticScroll = useRef(false);

  const activeProject =
    view === 'project' && activeSlug
      ? FEATURED_PROJECTS.find((p) => p.slug === activeSlug) ?? null
      : null;

  const scrollToSection = useCallback((section: HomeSection, instant = false) => {
    isProgrammaticScroll.current = true;
    const finish = () => {
      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 80);
    };

    if (section === 'top') {
      if (instant) {
        window.scrollTo(0, 0);
        finish();
      } else {
        smoothScrollTo(0, { onComplete: finish });
      }
      return;
    }

    const el = document.getElementById(section);
    if (el) {
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
      if (instant) {
        window.scrollTo(0, y);
        finish();
      } else {
        smoothScrollTo(y, { onComplete: finish });
      }
    } else {
      finish();
    }
  }, []);

  useEffect(() => {
    if (initial.view === 'home' && initial.section !== 'top') {
      window.setTimeout(() => scrollToSection(initial.section, true), 30);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseRouteFromHash();
      setView(parsed.view);
      setActiveSlug(parsed.projectSlug);
      setActiveSection(parsed.section);

      if (parsed.view !== 'home') {
        window.scrollTo(0, 0);
      } else {
        window.setTimeout(() => scrollToSection(parsed.section, false), 20);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToSection]);

  useEffect(() => {
    if (view !== 'home') return;

    const sectionOrder: HomeSection[] = ['top', 'work', 'about', 'credentials', 'contact'];

    const updateVisibleSection = () => {
      if (isProgrammaticScroll.current) return;

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        if (window.location.hash !== '#/contact') {
          window.history.replaceState(null, '', '#/contact');
        }
        return;
      }

      const scrollLine = window.scrollY + 140;
      let current: HomeSection = 'top';

      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollLine) {
          current = id;
        }
      }

      setActiveSection(current);
      const targetHash = hashForSection(current);
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    };

    window.addEventListener('scroll', updateVisibleSection, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibleSection);
  }, [view]);

  useEffect(() => {
    if (view === 'employers') {
      document.title = 'For Employers | Adam Danish';
    } else if (activeProject) {
      document.title = `${activeProject.title} | Adam Danish`;
    } else if (activeSection !== 'top') {
      const label = activeSection.charAt(0).toUpperCase() + activeSection.slice(1);
      document.title = `${label} | Adam Danish`;
    } else {
      document.title = 'Adam Danish | Software Engineering Portfolio';
    }
  }, [view, activeProject, activeSection]);

  const handleSelectProject = useCallback((slug: string) => {
    const nextHash = `#/work/${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setView('project');
    setActiveSlug(slug);
    setActiveSection('work');
    window.scrollTo(0, 0);
  }, []);

  const handleNavigateForEmployers = useCallback(() => {
    if (window.location.hash !== '#/for-employers') {
      window.location.hash = '#/for-employers';
    }
    setView('employers');
    setActiveSlug(null);
    window.scrollTo(0, 0);
  }, []);

  const handleNavigateSection = useCallback(
    (section: HomeSection) => {
      const leavingSubpage = view !== 'home';
      const nextHash = hashForSection(section);

      setView('home');
      setActiveSlug(null);
      setActiveSection(section);

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      window.setTimeout(
        () => scrollToSection(section, leavingSubpage),
        leavingSubpage ? 30 : 0
      );
    },
    [view, scrollToSection]
  );

  return (
    <div>
      <Navbar
        activeSection={activeSection}
        isCaseStudy={Boolean(activeProject)}
        isForEmployers={view === 'employers'}
        onNavigateSection={handleNavigateSection}
        onNavigateForEmployers={handleNavigateForEmployers}
      />
      {view === 'employers' ? (
        <ForEmployersPage
          onBackHome={() => handleNavigateSection('top')}
          onSelectProject={handleSelectProject}
        />
      ) : activeProject ? (
        <CaseStudyPage
          project={activeProject}
          onBack={() => handleNavigateSection('work')}
          onSelectProject={handleSelectProject}
        />
      ) : (
        <HomePage
          onSelectProject={handleSelectProject}
          onNavigateSection={handleNavigateSection}
          onNavigateForEmployers={handleNavigateForEmployers}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;
