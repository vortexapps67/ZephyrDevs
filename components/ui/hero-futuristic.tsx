'use client';

import { useEffect, useState } from 'react';
import { WebGLShader } from './web-gl-shader';
import DotGridBackground from './dot-grid-bg';

/**
 * The Atelier hero — an editorial, gallery-like opening statement.
 * Keeps the DOM hooks (hero-bento-card / reveal / fade-in) that main.js
 * expects so scroll reveals and the ambient interactions keep working.
 */
export const Html = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof (window as any).initScrollReveal === 'function') {
      (window as any).initScrollReveal();
    }
    if (typeof (window as any).init3DTilt === 'function') {
      (window as any).init3DTilt();
    }
  }, []);

  return (
    <section className="a-hero" aria-label="Introduction">
      <div className="a-hero-inner">

        {/* Main editorial statement */}
        <div className="bento-reveal hero-bento-card a-hero-main">
          <div className="a-hero-bg" aria-hidden="true">
            <WebGLShader className="w-full h-full block" />
            <DotGridBackground
              className="absolute inset-0 w-full h-full block"
              dotColor="var(--a-accent, #ff4d1f)"
              dotSize={2}
              dotSpacing={30}
              impactRadius={70}
            />
          </div>

          <div className={`a-kicker ${ready ? 'fade-in' : ''}`}>
            <span className="a-kicker-dot" />
            Independent studio · Patna, India · 2026
          </div>

          <div>
            <h1 className={`a-hero-title ${ready ? 'fade-in' : ''}`}>
              We make the web <em>feel</em>{' '}
              <span className="a-underlined">alive.</span>
            </h1>
            <p className={`a-hero-lede ${ready ? 'fade-in' : ''}`}>
              ZephyrDevs is a design and engineering studio building fast,
              intelligent digital experiences with a distinct point of view —
              from first sketch to production.
            </p>
            <div className={`a-hero-actions ${ready ? 'fade-in' : ''}`}>
              <button
                onClick={() => (window.location.href = 'contact.html')}
                className="btn-gold"
                type="button"
              >
                Start a project
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </button>
              <button
                onClick={() => (window.location.href = 'services.html')}
                className="btn-ghost"
                type="button"
              >
                See what we do
              </button>
            </div>
          </div>

          <div className="a-hero-foot">
            <div><strong>25+</strong><span>Projects shipped</span></div>
            <div><strong>5</strong><span>Live clients</span></div>
            <div><strong>AI</strong><span>Native by design</span></div>
            <div><strong>0.8s</strong><span>Typical first paint</span></div>
          </div>
        </div>

        {/* Featured work plate */}
        <div className="bento-reveal hero-bento-card a-art-panel">
          <div className="a-art-label">Fig. 01 — Selected work</div>
          <div className="a-art-frame">
            <img src="rajdarbar.webp" alt="Rajdarbar Banquet Hall project" />
            <div className="a-art-stamp">Live<br />2026</div>
          </div>
          <div className="a-art-caption">
            Rajdarbar Banquet Hall — <b>a showcase with a sense of place.</b>
          </div>
        </div>

        {/* Side notes */}
        <div className="bento-reveal hero-bento-card a-note reveal-left">
          <div className="a-note-mark">“</div>
          <p className="a-note-text">
            They understood our space before they wrote a single line of code.
          </p>
          <div className="a-note-author"><b>Rajesh Kumar</b>Rajdarbar Banquet Hall</div>
        </div>

        <div className="bento-reveal hero-bento-card a-note reveal-right">
          <div className="a-note-mark">&lt;0.6s</div>
          <p className="a-note-text">
            Beauty is measurable. A lighter build for Haveli Restaurant.
          </p>
          <div className="a-note-author"><b>Sanjay Singh</b>Haveli Restaurant</div>
        </div>

      </div>
    </section>
  );
};

export default Html;
