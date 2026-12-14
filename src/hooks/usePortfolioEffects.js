import { useEffect, useRef, useState } from 'react';

export function scrollToSection(sectionId, event) {
  if (event) {
    event.preventDefault();
  }

  if (window.location.hash) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }

  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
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

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

export function useReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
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
  '.project-card, .pillar-card, .skill-group, .stat-card, .timeline-item, .resume-showcase, .contact-card, .about-copy, .dev-window, .contact-form';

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
