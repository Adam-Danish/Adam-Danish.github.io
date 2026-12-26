import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { nudgeTopIcon, smoothScrollTo } from '../utils/motion';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 {PROFILE.fullName}</span>
        <div className="footer-right">
          <span>{PROFILE.city}</span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={(e) => {
              nudgeTopIcon(e.currentTarget);
              smoothScrollTo(0);
            }}
          >
            Top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
