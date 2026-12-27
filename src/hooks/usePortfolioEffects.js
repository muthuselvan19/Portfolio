import { useEffect, useRef, useState } from 'react';

let activeScrollFrame = 0;
let cancelScrollListeners = null;

function cancelAnimatedScroll() {
  if (activeScrollFrame) {
    window.cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = 0;
  }
  if (cancelScrollListeners) {
    cancelScrollListeners();
    cancelScrollListeners = null;
  }
}

function easeOutQuint(t) {
  return 1 - Math.pow(1 - t, 5);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function scrollToSection(sectionId, event) {
  if (event) {
    event.preventDefault();
  }

  if (window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }

  let targetY = 0;
  if (sectionId !== 'top') {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const navOffset = 82;
    targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
  }

  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  targetY = Math.min(maxScroll, targetY);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    return;
  }

  cancelAnimatedScroll();

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) {
    return;
  }

  const duration = Math.min(920, Math.max(460, Math.abs(distance) * 0.42));
  const startTime = performance.now();

  const onUserInterrupt = () => cancelAnimatedScroll();
  const onKeyInterrupt = (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(e.code)) {
      cancelAnimatedScroll();
    }
  };

  window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true });
  window.addEventListener('keydown', onKeyInterrupt, { passive: true });
  cancelScrollListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
    window.removeEventListener('keydown', onKeyInterrupt);
  };

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = Math.abs(distance) > 900 ? easeInOutCubic(progress) : easeOutQuint(progress);
    const nextY = startY + distance * eased;

    window.scrollTo({ top: nextY, behavior: 'instant' });

    if (progress < 1) {
      activeScrollFrame = window.requestAnimationFrame(step);
    } else {
      cancelAnimatedScroll();
    }
  };

  activeScrollFrame = window.requestAnimationFrame(step);
}

export function useScrollMotion() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let targetScrollY = window.scrollY;
    let currentScrollY = window.scrollY;
    let lastIsScrolled = false;
    let lastPastHero = false;
    let lastShowTop = false;

    const readScrollTargets = () => {
      const y = window.scrollY;
      const maxScroll = root.scrollHeight - window.innerHeight;
      targetScrollY = y;
      targetProgress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;

      const nextIsScrolled = y > 20;
      if (nextIsScrolled !== lastIsScrolled) {
        lastIsScrolled = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }

      const nextPastHero = y > 260;
      if (nextPastHero !== lastPastHero) {
        lastPastHero = nextPastHero;
        setPastHero(nextPastHero);
      }

      const nextShowTop = y > 420;
      if (nextShowTop !== lastShowTop) {
        lastShowTop = nextShowTop;
        setShowBackToTop(nextShowTop);
      }
    };

    const applyVars = (progress, scrollY) => {
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      root.style.setProperty('--scroll-ring-offset', (1 - progress).toFixed(4));

      const clampedHero = Math.min(900, Math.max(0, scrollY));
      const heroRatio = Math.min(1, clampedHero / 720);
      root.style.setProperty('--hero-scroll', clampedHero.toFixed(1));
      root.style.setProperty('--hero-ratio', heroRatio.toFixed(4));
    };

    const tick = () => {
      if (reducedMotion) {
        currentProgress = targetProgress;
        currentScrollY = targetScrollY;
        applyVars(currentProgress, currentScrollY);
        frameId = 0;
        return;
      }

      const progressDiff = targetProgress - currentProgress;
      const scrollDiff = targetScrollY - currentScrollY;

      currentProgress += progressDiff * 0.16;
      currentScrollY += scrollDiff * 0.18;

      if (Math.abs(progressDiff) < 0.0004 && Math.abs(scrollDiff) < 0.25) {
        currentProgress = targetProgress;
        currentScrollY = targetScrollY;
        applyVars(currentProgress, currentScrollY);
        frameId = 0;
        return;
      }

      applyVars(currentProgress, currentScrollY);
      frameId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      readScrollTargets();
      if (!frameId) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    readScrollTargets();
    currentProgress = targetProgress;
    currentScrollY = targetScrollY;
    applyVars(currentProgress, currentScrollY);

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
    };
  }, []);

  return { isScrolled, pastHero, showBackToTop };
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progress;
}

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    let frameId = 0;
    const updateActive = () => {
      frameId = 0;
      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 280);
      let current = elements[0].id;

      for (const el of elements) {
        if (el.offsetTop <= marker) {
          current = el.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = elements[elements.length - 1].id;
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds]);

  return activeId;
}

export function useReveal(options = {}) {
  const { threshold = 0.08, rootMargin = '0px 0px -48px 0px' } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}

export function useTimelineProgress(ref, itemCount = 0) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      el.style.setProperty('--timeline-progress', '1');
      return;
    }

    let frameId = 0;
    let current = 0;
    let target = 0;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.72;
      const total = Math.max(1, rect.height);
      const raw = (viewportTrigger - rect.top) / total;
      target = Math.min(1, Math.max(0, raw));
    };

    const tick = () => {
      const diff = target - current;
      current += diff * 0.14;

      if (Math.abs(diff) < 0.002) {
        current = target;
        el.style.setProperty('--timeline-progress', current.toFixed(4));
        frameId = 0;
        return;
      }

      el.style.setProperty('--timeline-progress', current.toFixed(4));
      frameId = window.requestAnimationFrame(tick);
    };

    const schedule = () => {
      measure();
      if (!frameId) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref, itemCount]);
}

export function useRotatingText(items, intervalMs = 2800) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!items || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [items, intervalMs]);

  return items[index] || '';
}

const DEFAULT_SPOTLIGHT_SELECTOR =
  '.project-card, .pillar-card, .skill-group, .timeline-item, .resume-showcase, .contact-card, .about-copy, .dev-window, .contact-form';

export function useCardSpotlight(selector = DEFAULT_SPOTLIGHT_SELECTOR) {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let frameId = 0;
    let activeCard = null;
    let latestEvent = null;

    const flush = () => {
      frameId = 0;
      if (!latestEvent) return;

      const { clientX, clientY, target } = latestEvent;
      const card = target instanceof Element ? target.closest(selector) : null;

      if (activeCard && activeCard !== card) {
        activeCard.style.removeProperty('--mx');
        activeCard.style.removeProperty('--my');
      }
      activeCard = card;

      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${clientX - rect.left}px`);
        card.style.setProperty('--my', `${clientY - rect.top}px`);
      }
    };

    const onPointerMove = (event) => {
      latestEvent = { clientX: event.clientX, clientY: event.clientY, target: event.target };
      if (!frameId) {
        frameId = window.requestAnimationFrame(flush);
      }
    };

    const clearSpotlight = () => {
      latestEvent = null;
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      if (activeCard) {
        activeCard.style.removeProperty('--mx');
        activeCard.style.removeProperty('--my');
        activeCard = null;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', clearSpotlight);
    window.addEventListener('blur', clearSpotlight);

    return () => {
      clearSpotlight();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', clearSpotlight);
      window.removeEventListener('blur', clearSpotlight);
    };
  }, [selector]);
}

export function useCardTilt(maxTilt = 9) {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let frameId = 0;
    let latestPoint = null;

    const resetTilt = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      latestPoint = null;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--sx', '0px');
      el.style.setProperty('--sy', '0px');
      setIsHovered(false);
    };

    const flushTilt = () => {
      frameId = 0;
      if (!latestPoint) return;

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.min(1, Math.max(0, (latestPoint.x - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (latestPoint.y - rect.top) / rect.height));
      const nx = px - 0.5;
      const ny = py - 0.5;

      el.style.setProperty('--rx', `${(-ny * maxTilt).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(nx * maxTilt).toFixed(2)}deg`);
      el.style.setProperty('--sx', `${(-nx * 20).toFixed(1)}px`);
      el.style.setProperty('--sy', `${(-ny * 16).toFixed(1)}px`);
      el.style.setProperty('--mx', `${(latestPoint.x - rect.left).toFixed(1)}px`);
      el.style.setProperty('--my', `${(latestPoint.y - rect.top).toFixed(1)}px`);
    };

    const onPointerEnter = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      setIsHovered(true);
      latestPoint = { x: event.clientX, y: event.clientY };
      if (!frameId) {
        frameId = window.requestAnimationFrame(flushTilt);
      }
    };

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      setIsHovered(true);
      latestPoint = { x: event.clientX, y: event.clientY };
      if (!frameId) {
        frameId = window.requestAnimationFrame(flushTilt);
      }
    };

    el.addEventListener('pointerenter', onPointerEnter);
    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', resetTilt);
    window.addEventListener('blur', resetTilt);

    return () => {
      resetTilt();
      el.removeEventListener('pointerenter', onPointerEnter);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', resetTilt);
      window.removeEventListener('blur', resetTilt);
    };
  }, [maxTilt]);

  return [ref, isHovered];
}
