import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import camelWoolCoatImg from '../assets/products/camel-wool-coat-set.avif';
import carmineGownImg from '../assets/products/carmine-draped-gown.avif';
import './Philosophy.css';

export default function Philosophy({ onExploreCollection, onExploreAtelier }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth one-shot editorial reveal as Our Philosophy enters the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className={`philosophy-section${isVisible ? ' is-in-view' : ''}`}
      aria-labelledby="philosophy-heading"
    >
      <div className="philosophy-container">
        {/* Top Row: Left Eyebrow + Description | Right Monumental Main Heading */}
        <div className="philosophy-top">
          <div className="philosophy-intro">
            <span className="philosophy-eyebrow">Our Philosophy</span>

            <p className="philosophy-description">
              &ldquo;True elegance is never loud. It lives in the details, the
              craftsmanship and the confidence of wearing something that feels
              entirely your own.&rdquo;
            </p>
          </div>

          <div className="philosophy-heading-wrap">
            <h2 id="philosophy-heading" className="philosophy-heading">
              <span className="philosophy-heading-line">
                <span className="philosophy-heading-inner">The Art of</span>
              </span>
              <span className="philosophy-heading-line">
                <span className="philosophy-heading-inner philosophy-heading-accent">
                  Elegance.
                </span>
              </span>
            </h2>
          </div>
        </div>

        {/* Lower 3-Column Editorial Template Layout */}
        <div className="philosophy-grid">
          {/* Column 1: Stepped Mini Atelier Card + Bottom Underlined Link */}
          <div className="philosophy-col-left">
            <article className="stepped-mini-card">
              <div className="stepped-mini-top">
                <span className="atelier-seal" aria-hidden="true">
                  M
                </span>
                <span className="stepped-mini-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} strokeWidth={1.8} />
                </span>
              </div>

              <div className="stepped-mini-media">
                <img
                  src={carmineGownImg}
                  alt="Maison Elan hand-draped couture evening silhouette"
                  width={340}
                  height={360}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <p className="stepped-mini-label">Parisian Savoir-Faire</p>
            </article>

            <button
              type="button"
              className="philosophy-underlined-link"
              onClick={onExploreAtelier}
            >
              <span>Explore Our Craft</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          {/* Column 2: Stepped-Shoulder Editorial Silhouette Card + Floating Pills */}
          <div className="philosophy-col-center">
            <div className="stepped-hero-card">
              <span className="stepped-hero-notch" aria-hidden="true" />

              <div className="stepped-hero-image-clip">
                <img
                  src={camelWoolCoatImg}
                  alt="Model wearing a tailored Dune Camel wool overcoat from Maison Elan"
                  width={520}
                  height={620}
                  loading="lazy"
                  decoding="async"
                  className="stepped-hero-img"
                />
                <span className="stepped-hero-scrim" aria-hidden="true" />
              </div>

              <span className="craft-callout craft-callout--top">
                <span className="craft-callout-dot" aria-hidden="true" />
                <span>Craftsmanship</span>
              </span>

              <span className="craft-callout craft-callout--bottom">
                <span className="craft-callout-dot" aria-hidden="true" />
                <span>Timeless Details</span>
              </span>

              <button
                type="button"
                className="craft-plus-btn"
                aria-label="Discover featured garments"
                onClick={onExploreCollection}
              >
                <Plus size={19} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Column 3: Hairline Divider + Closing Statement + Pill CTA & Orb */}
          <div className="philosophy-col-right">
            <span className="philosophy-divider" aria-hidden="true" />

            <p className="philosophy-closing">
              Designed to{' '}
              <span className="philosophy-closing-mark" aria-hidden="true">
                É
              </span>{' '}
              transcend seasons.{' '}
              <span className="philosophy-closing-highlight">
                Created to be remembered.
              </span>
            </p>

            <div className="philosophy-cta-pair">
              <button
                type="button"
                className="philosophy-cta-pill"
                onClick={onExploreCollection}
              >
                Discover Collection
              </button>

              <button
                type="button"
                className="philosophy-cta-orb"
                aria-label="View Featured Products"
                onClick={onExploreCollection}
              >
                <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
