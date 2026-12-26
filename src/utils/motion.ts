import { animate, type JSAnimation } from 'animejs';

let activeScrollAnim: JSAnimation | null = null;

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Silky Anime.js eased viewport scroll with cancellation on manual wheel/touch.
 */
export function smoothScrollTo(
  targetY: number,
  options?: { duration?: number; onComplete?: () => void }
) {
  if (activeScrollAnim) {
    activeScrollAnim.pause();
    activeScrollAnim = null;
  }

  const clampedTarget = Math.max(
    0,
    Math.min(targetY, document.documentElement.scrollHeight - window.innerHeight)
  );

  if (prefersReducedMotion()) {
    window.scrollTo(0, clampedTarget);
    options?.onComplete?.();
    return;
  }

  const startY = window.scrollY;
  const distance = Math.abs(clampedTarget - startY);

  if (distance < 4) {
    window.scrollTo(0, clampedTarget);
    options?.onComplete?.();
    return;
  }

  // Adaptive duration feels snappy for short jumps and graceful for full-page Back to Top
  const duration =
    options?.duration ?? Math.min(920, Math.max(460, Math.round(distance * 0.42)));

  const state = { y: startY };

  const cancelOnUserInput = () => {
    if (activeScrollAnim) {
      activeScrollAnim.pause();
      activeScrollAnim = null;
    }
    cleanup();
    options?.onComplete?.();
  };

  const cleanup = () => {
    window.removeEventListener('wheel', cancelOnUserInput);
    window.removeEventListener('touchstart', cancelOnUserInput);
    window.removeEventListener('keydown', cancelOnUserInput);
  };

  window.addEventListener('wheel', cancelOnUserInput, { passive: true });
  window.addEventListener('touchstart', cancelOnUserInput, { passive: true });
  window.addEventListener('keydown', cancelOnUserInput, { passive: true });

  activeScrollAnim = animate(state, {
    y: clampedTarget,
    duration,
    ease: 'inOutQuart',
    onUpdate: () => {
      window.scrollTo(0, state.y);
    },
    onComplete: () => {
      activeScrollAnim = null;
      cleanup();
      options?.onComplete?.();
    },
  });
}

/**
 * Subtle tactile pulse on button / icon interactions.
 */
export function pulseElement(el: HTMLElement | null) {
  if (!el || prefersReducedMotion()) return;
  animate(el, {
    scale: [0.96, 1.02, 1],
    duration: 360,
    ease: 'outQuad',
  });
}

/**
 * Crisp upward arrow nudge when pressing Back to Top.
 */
export function nudgeTopIcon(buttonEl: HTMLElement | null) {
  if (!buttonEl || prefersReducedMotion()) return;
  const icon = buttonEl.querySelector('svg');
  if (icon) {
    animate(icon, {
      y: [0, -6, 0],
      duration: 460,
      ease: 'outBack(2)',
    });
  }
}
