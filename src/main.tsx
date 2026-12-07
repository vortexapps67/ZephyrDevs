// Main application entry point — Static HTML Architecture
import React from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from 'lenis';
import HeroFuturistic from '../components/ui/hero-futuristic';

console.log('ZephyrDevs engine initialized.');

/* ── Smooth scrolling ──────────────────────────────────────────────────── */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

if (!prefersReducedMotion) {
  const lenis = new Lenis({
    duration: isCoarsePointer ? 1.05 : 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !isCoarsePointer,
    syncTouch: false,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.35,
  });

  // Expose for the rest of the site (modal scroll locking, anchors, etc.)
  (window as any).lenis = lenis;

  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // Any UI that locks scrolling via `body.loading-active` also pauses Lenis.
  const syncScrollLock = () => {
    if (document.body.classList.contains('loading-active')) lenis.stop();
    else lenis.start();
  };
  new MutationObserver(syncScrollLock).observe(document.body, {
    attributes: true,
    attributeFilter: ['class'],
  });
  syncScrollLock();
}

/* ── React hero ────────────────────────────────────────────────────────── */
const heroRoot = document.getElementById('hero-root');
if (heroRoot) {
  const root = createRoot(heroRoot);
  root.render(React.createElement(HeroFuturistic));
}
