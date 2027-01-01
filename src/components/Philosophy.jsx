import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import atelierHeroImg from '../assets/maison-elan-atelier.jpg';
import camelWoolCoatImg from '../assets/products/camel-wool-coat-set.avif';
import carmineGownImg from '../assets/products/carmine-draped-gown.avif';
import crochetCardiganImg from '../assets/products/crochet-cardigan-ochre.avif';
import tweedBlazerSetImg from '../assets/products/tweed-skirt-blazer-set.avif';
import './Philosophy.css';

const TOP_PILLARS = [
  {
    index: '01',
    title: 'Designed to transcend seasons. Created to be remembered.',
    thumb: camelWoolCoatImg,
    backdrop: atelierHeroImg,
    backdropPos: '54% 44%',
    thumbPos: '50% 35%',
    alt: 'Maison Elan tailored Dune Camel wool overcoat',
  },
  {
    index: '02',
    title: 'Quiet confidence stitched into every Parisian silhouette.',
    thumb: carmineGownImg,
    backdrop: camelWoolCoatImg,
    backdropPos: '50% 32%',
    thumbPos: '50% 24%',
    alt: 'Maison Elan draped couture silhouette in carmine silk',
  },
  {
    index: '03',
    title: 'Artisan fabrics chosen to age with grace and presence.',
    thumb: crochetCardiganImg,
    backdrop: tweedBlazerSetImg,
    backdropPos: '50% 24%',
    thumbPos: '50% 42%',
    alt: 'Maison Elan hand-crocheted Dune Ochre knitwear',
  },
];

export default function Philosophy({ onExploreCollection }) {
  const [pillarIdx, setPillarIdx] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);
  const frameRef = useRef(null);

  const activePillar = TOP_PILLARS[pillarIdx];

  function stepPillar(dir) {
    setPillarIdx((prev) => (prev + dir + TOP_PILLARS.length) % TOP_PILLARS.length);
  }

  // Featured-Products-style masked rise reveal as Philosophy enters the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Lightweight fallback for browsers without CSS Scroll-Driven Animations
  useEffect(() => {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsScrollDriven || prefersReducedMotion) return undefined;

    const frameEl = frameRef.current;
    if (!frameEl) return undefined;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      if (window.innerWidth < 960) {
        frameEl.style.setProperty('--xbrand-exit', '0');
        return;
      }
      const rect = frameEl.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(rect.height, 1))
      );
      frameEl.style.setProperty('--xbrand-exit', progress.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className={`philosophy-section${isInView ? ' is-in-view' : ''}`}
      aria-labelledby="philosophy-heading"
    >
      <div ref={frameRef} className="xbrand-frame">
        {/* Full-Bleed Sculptural Atelier Backdrop (slow depth parallax) */}
        <div className="xbrand-backdrop" aria-hidden="true">
          <img
            key={activePillar.index}
            src={activePillar.backdrop}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="xbrand-backdrop-img"
            style={{ objectPosition: activePillar.backdropPos }}
          />
          <span className="xbrand-backdrop-scrim" />
        </div>

        {/* Left Statement & Right Floating Preview Card */}
        <div className="xbrand-inner-grid">
          <div className="xbrand-statement-col">
            <div className="xbrand-mask">
              <span className="xbrand-eyebrow xbrand-rise">Our Philosophy</span>
            </div>

            <p className="xbrand-statement xbrand-rise-soft">
              &ldquo;True elegance is never loud. It lives in the details, the
              craftsmanship and the confidence of wearing something that feels
              entirely your own.&rdquo;
            </p>
          </div>

          {/* Right Floating Smoked-Umber Mini Showcase Card (01 + < >) */}
          <div className="xbrand-mini-card-wrap">
            <div className="xbrand-mini-card">
              <div className="xbrand-mini-thumb">
                <img
                  src={activePillar.thumb}
                  alt={activePillar.alt}
                  width={220}
                  height={260}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: activePillar.thumbPos }}
                />
              </div>

              <div className="xbrand-mini-body">
                <div key={activePillar.index} className="xbrand-mini-copy-reveal">
                  <span className="xbrand-mini-index">{activePillar.index}</span>
                  <p className="xbrand-mini-text">{activePillar.title}</p>
                </div>

                <div className="xbrand-mini-controls">
                  <button
                    type="button"
                    className="xbrand-mini-arrow"
                    aria-label="Previous philosophy pillar"
                    onClick={() => stepPillar(-1)}
                  >
                    <ChevronLeft size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="xbrand-mini-arrow"
                    aria-label="Next philosophy pillar"
                    onClick={() => stepPillar(1)}
                  >
                    <ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Recessed Curved Corner Tab + Masked Monumental Watermark */}
        <div className="xbrand-bottom-rail">
          <button
            type="button"
            className="xbrand-corner-tab"
            onClick={onExploreCollection}
          >
            <span className="xbrand-corner-mark">Paris · Atelier</span>
            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
          </button>

          <div className="xbrand-watermark-mask">
            <h2 id="philosophy-heading" className="xbrand-watermark">
              The Art of Elegance.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
