import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import './Collections.css';

export default function Collections({
  activeCollection,
  onSelectCollection,
  countsByCollection,
}) {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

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
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collections"
      className={`collections-section${isInView ? ' is-in-view' : ''}`}
      aria-labelledby="collections-heading"
    >
      {/* Un-Inverted Recessed Trapezoid Cutout — Matches Original Reference Frame */}
      <div className="collections-tab-rail">
        <span
          className="collections-shelf collections-shelf--left"
          aria-hidden="true"
        />

        <div className="collections-tab">
          <svg
            className="collections-tab-svg"
            viewBox="0 0 400 72"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="collections-tab-fill"
              d="M 0 0 L 18 0 Q 38 0 48 18 L 70 56 Q 80 71 98 71 L 302 71 Q 320 71 330 56 L 352 18 Q 362 0 382 0 L 400 0 L 400 72 L 0 72 Z"
            />
            <path
              className="collections-tab-stroke"
              d="M 0 1 L 18 1 Q 38 1 48 18.5 L 70 56 Q 80 70.5 98 70.5 L 302 70.5 Q 320 70.5 330 56 L 352 18.5 Q 362 1 382 1 L 400 1"
            />
          </svg>

          <div className="collections-tab-mask">
            <h2 id="collections-heading" className="collections-tab-heading">
              Collections
            </h2>
          </div>
        </div>

        <span
          className="collections-shelf collections-shelf--right"
          aria-hidden="true"
        />
      </div>

      {/* Collections 4-Column Hairline Showcase with Top-to-Bottom Hover Wipe */}
      <div className="collections-body">
        <div className="collections-container collections-parallax-content">
          <div
            className="collections-grid"
            role="group"
            aria-label="Fashion collections"
          >
            {COLLECTIONS.map((col) => {
              const isActive = activeCollection === col.id;
              const count = countsByCollection[col.id] ?? 0;

              return (
                <button
                  key={col.id}
                  type="button"
                  className="collection-card"
                  aria-pressed={isActive}
                  onClick={() => onSelectCollection(col.id)}
                >
                  {/* Top-to-Bottom Hover Curtain Backdrop Wipe (Reference Video) */}
                  <div className="collection-hover-wipe" aria-hidden="true">
                    <img
                      src={col.hoverImage}
                      alt=""
                      width={480}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="collection-hover-img"
                      style={{ objectPosition: col.hoverPosition }}
                    />
                    <span className="collection-hover-scrim" />
                  </div>

                  {/* Top Micro-Tags (invert to crisp Ivory pill on hover) */}
                  <div className="collection-card-top">
                    <div className="collection-tag-stack">
                      {col.tags.map((tag) => (
                        <span key={tag} className="collection-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="collection-count">
                      {isActive ? 'Active' : `${count} pcs`}
                    </span>
                  </div>

                  {/* Centered Resting Garment Showcase (fades softly as wipe drops) */}
                  <div className="collection-stage">
                    <div className="collection-figure-frame">
                      <img
                        src={col.image}
                        alt={`${col.name} — ${col.subtitle}`}
                        width={420}
                        height={520}
                        loading="lazy"
                        decoding="async"
                        className="collection-figure-img"
                        style={{ objectPosition: col.imagePosition }}
                      />
                    </div>
                  </div>

                  {/* Bottom Title & Explore Line (inverts smoothly to Ivory on hover) */}
                  <div className="collection-card-bottom">
                    <h3 className="collection-card-title">{col.name}</h3>
                    <p className="collection-card-desc">{col.subtitle}</p>
                    <span className="collection-card-cta">
                      <span>{isActive ? 'Show All Pieces' : 'Explore Edit'}</span>
                      <ArrowRight
                        size={13}
                        strokeWidth={1.9}
                        className="collection-card-arrow"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="collections-parallax-dim" aria-hidden="true" />
      </div>
    </section>
  );
}
