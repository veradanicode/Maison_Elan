import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import atelierHeroImage from '../assets/maison-elan-atelier.jpg';
import './Hero.css';

const RULER_TICKS = [false, false, false, false, true, false, false, false];

export default function Hero({
  isRevealed,
  onImageReady,
  onExploreClick,
  onLookbookClick,
}) {
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      onImageReady();
    }
  }, [onImageReady]);

  return (
    <section
      id="hero"
      className={`hero-stage${isRevealed ? ' is-revealed' : ''}`}
      aria-labelledby="hero-heading"
    >
      {/* Background Couture Atelier Photograph — kept locked in place */}
      <div className="hero-bg-layer">
        <img
          ref={imgRef}
          src={atelierHeroImage}
          alt="Sunlit Maison Elan Parisian couture atelier with a sculpted champagne tulle gown on a dress form, racks of gowns, fashion sketches, and studio lighting."
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="sync"
          className="hero-bg-image"
          onLoad={onImageReady}
          onError={onImageReady}
        />
      </div>

      {/* Deep Umber (#2B1A12) Image Overlay */}
      <div className="hero-overlay-umber" aria-hidden="true" />
      <div className="hero-parallax-dim" aria-hidden="true" />

      {/* Subtle Dune Ochre Editorial Drafting Lines & Ruler Ticks */}
      <div className="hero-editorial-lines" aria-hidden="true">
        <span className="hero-line-horizontal" />
        <span className="hero-line-vertical" />
        <span className="hero-compass-arc" />
        <div className="hero-ruler-ticks">
          {RULER_TICKS.map((isWide, idx) => (
            <span
              key={idx}
              className={`hero-ruler-tick${isWide ? ' hero-ruler-tick--wide' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Circular Editorial Starburst Emblem at the Crosshair */}
      <button
        type="button"
        className="hero-emblem"
        aria-label="Explore the 2026 Maison Elan Lookbook"
        onClick={onLookbookClick}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 2V26M2 14H26M5.51 5.51L22.49 22.49M22.49 5.51L5.51 22.49"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
        <span className="hero-emblem-center-dot" aria-hidden="true" />
      </button>

      {/* Main Editorial Foreground Content (parallax-driven on scroll) */}
      <div className="hero-parallax-fg">
        <div className="container hero-layout">
          {/* Top Row: Left Poetic Phrase */}
          <div className="hero-top-row hero-reveal-item">
            <div className="hero-left-statement">
              <p className="hero-statement-text">
                Style That
                <br />
                Speaks Without
                <br />
                Words.
              </p>
            </div>
          </div>

          {/* Centered Monumental Heading + Action Buttons */}
          <div className="hero-bottom-block">
            <div className="hero-title-mask">
              <h1 id="hero-heading" className="hero-monumental-title hero-mask-rise">
                Maison Elan
              </h1>
            </div>

            <div className="hero-actions-mask">
              <div className="hero-actions hero-mask-rise hero-mask-rise--cta">
                <button
                  type="button"
                  className="hero-btn-primary"
                  onClick={onExploreClick}
                >
                  <span>Shop the Collection</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={1.8}
                    className="hero-btn-arrow"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  className="hero-btn-secondary"
                  onClick={onLookbookClick}
                >
                  <span>Lookbook</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Opposite Meta Row — consistent across desktop, tablet & mobile */}
          <div className="hero-bottom-meta">
            <div className="hero-right-eyebrow">
              <span className="hero-eyebrow-top">2026 Collection</span>
              <span className="hero-eyebrow-sub">Designed For All Seasons</span>
            </div>

            <div className="hero-mid-right">
              <p className="hero-mid-statement">
                Elevate
                <br />
                Your Everyday
                <br />
                Style
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
