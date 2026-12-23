import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * One Lenis instance, driven by GSAP's ticker so Lenis and ScrollTrigger
 * share a single animation frame and never drift out of sync.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const lenis = new Lenis({
      duration: 1.15,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
      touchMultiplier: 1.4
    });
    lenisInstance = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = time => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Re-measure triggers once fonts and images have settled.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

/** Smoothly scroll to an in-page anchor such as "#harga". */
export function scrollToHash(hash) {
  const target = document.querySelector(hash);
  if (!target) return;
  if (lenisInstance) lenisInstance.scrollTo(target, { offset: -72, duration: 1.4 });
  else target.scrollIntoView({ behavior: 'smooth' });
}
