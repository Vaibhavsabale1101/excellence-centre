import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SHOWCASE_SLIDES } from '../data/slides.js';
import InstituteHeader from './InstituteHeader.jsx';

const SLIDE_DURATION_MS = 5500; // 8 slides x 5.5s = 44s total

/**
 * Full-webpage introductory showcase presenting Centre of Excellence labs,
 * projects, and activities with large moving images before inauguration.
 */
export default function ShowcaseSlideshow({ onComplete }) {
  const [index, setIndex] = useState(0);
  const slide = SHOWCASE_SLIDES[index];
  const reelImages = [...slide.images, ...slide.images, ...slide.images];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (index >= SHOWCASE_SLIDES.length - 1) {
        onComplete();
      } else {
        setIndex((prev) => prev + 1);
      }
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [index, onComplete]);

  return (
    <main className="showcase-page">
      {/* Static institutional title header */}
      <header className="showcase-static-header">
        <InstituteHeader />
        <h1 className="showcase-main-title">
          CENTRE OF <span>EXCELLENCE</span>
        </h1>
        <p className="tagline">Digitalization Through Simulation</p>
      </header>

      {/* Static-position slide copy (opacity crossfade only, no layout shift) */}
      <section className="showcase-copy-band" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            className="showcase-copy-inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="slide-meta-row">
              <span className="slide-tag">{slide.tag}</span>
              <span className="slide-counter">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(SHOWCASE_SLIDES.length).padStart(2, '0')}
              </span>
            </div>
            <h2 className="slide-heading">{slide.title}</h2>
            <p className="slide-description">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Full-width large moving images directly on the webpage */}
      <section className="showcase-reel-full" aria-label="Centre of Excellence gallery">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            className="slide-reel-window"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <div
              className="slide-reel-track"
              style={{
                '--reel-duration': `${Math.max(slide.images.length * 5.2, 16)}s`,
              }}
            >
              {reelImages.map((img, i) => (
                <figure className="slide-reel-card" key={`${slide.id}-${i}`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    style={{ objectPosition: img.position || 'center' }}
                  />
                </figure>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Static bottom progress & environment-blending Next button */}
      <footer className="showcase-footer">
        <div className="slide-progress-track" aria-hidden="true">
          <motion.div
            key={slide.id}
            className="slide-progress-fill"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
          />
        </div>

        <div className="showcase-controls">
          <div className="slide-dots" role="tablist" aria-label="Showcase slides">
            {SHOWCASE_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Slide ${idx + 1}: ${s.title}`}
                className={`slide-dot ${idx === index ? 'is-active' : ''}`}
                onClick={() => setIndex(idx)}
              />
            ))}
          </div>

          <button type="button" className="next-skip-button" onClick={onComplete}>
            <span>Next</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </footer>
    </main>
  );
}
