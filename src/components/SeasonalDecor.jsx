import { useState } from 'react';
import { X } from 'lucide-react';
import { getNewYearNumber } from '../utils/seasonalTheme';
import './SeasonalDecor.css';

// Deterministic multi-depth frost particles (lightweight compositor-only count)
const FROST_PARTICLES = Array.from({ length: 16 }, (_, i) => {
  const isCrystal = i % 3 === 0;
  const x = ((i * 29 + 7) % 94) + 3;
  const size = isCrystal ? 10 + (i % 3) * 3 : 3.5 + (i % 3) * 1.8;
  const duration = 10 + (i % 6) * 2.2;
  const delay = -((i * 1.67) % 14);
  const drift = 14 + (i % 4) * 7;
  const opacity = isCrystal
    ? 0.42 + (i % 3) * 0.14
    : 0.34 + (i % 4) * 0.12;
  const frostColor = i % 4 === 0 ? '#C9F2F3' : '#F5F0E8';
  const staticY = 8 + ((i * 19) % 82);

  return {
    id: i,
    isCrystal,
    style: {
      '--x': `${x}%`,
      '--size': `${size}px`,
      '--duration': `${duration}s`,
      '--delay': `${delay}s`,
      '--spin-duration': `${11 + (i % 5) * 3}s`,
      '--drift': `${drift}px`,
      '--opacity': opacity,
      '--frost-color': frostColor,
      '--static-y': `${staticY}%`,
    },
  };
});

// Haute-joaillerie New Year champagne stars & gold-leaf glints (14 lightweight elements)
const NEWYEAR_MOTES = Array.from({ length: 14 }, (_, i) => {
  const isStar = i % 2 === 0;
  const x = ((i * 31 + 5) % 92) + 4;
  const size = isStar ? 10 + (i % 3) * 4 : 4 + (i % 3) * 2;
  const duration = 11 + (i % 5) * 2.4;
  const delay = -((i * 1.85) % 13);
  const drift = (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6);
  const opacity = isStar ? 0.52 + (i % 3) * 0.14 : 0.45 + (i % 3) * 0.12;
  const color =
    i % 5 === 0 ? '#E8F7F7' : i % 2 === 0 ? '#F2D6A2' : '#D59C5A';
  const staticY = 12 + ((i * 23) % 76);

  return {
    id: i,
    isStar,
    style: {
      '--x': `${x}%`,
      '--size': `${size}px`,
      '--duration': `${duration}s`,
      '--delay': `${delay}s`,
      '--drift': `${drift}px`,
      '--opacity': opacity,
      '--ny-color': color,
      '--static-y': `${staticY}%`,
    },
  };
});

export function ChristmasCap() {
  return (
    <svg
      className="hero-christmas-cap"
      viewBox="0 0 120 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="elanCapVelvet" x1="20" y1="12" x2="96" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4252E" />
          <stop offset="55%" stopColor="#941720" />
          <stop offset="100%" stopColor="#5C0D13" />
        </linearGradient>
        <linearGradient id="elanCapFur" x1="12" y1="66" x2="88" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5F0E8" />
          <stop offset="100%" stopColor="#DFD5C6" />
        </linearGradient>
      </defs>

      {/* Sculpted Crimson Velvet Hat Body */}
      <path
        d="M18 68 C22 34, 46 12, 74 14 C92 15, 102 28, 103 44 C94 37, 83 36, 76 42 C72 48, 76 58, 79 67 Z"
        fill="url(#elanCapVelvet)"
      />
      {/* Subtle Dune Ochre Couture Highlight Seam */}
      <path
        d="M27 62 C34 36, 52 21, 74 21"
        stroke="#AE6C37"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Plush Ivory Fur Trim Cuff */}
      <path
        d="M11 68 C11 60, 22 57, 48 58 C73 59, 85 62, 85 70 C85 78, 72 82, 47 81 C21 80, 11 76, 11 68 Z"
        fill="url(#elanCapFur)"
      />
      {/* Soft Pom-Pom */}
      <circle cx="104" cy="48" r="11" fill="url(#elanCapFur)" />
      <circle cx="101" cy="45" r="3.5" fill="#FFFFFF" fillOpacity="0.65" />
    </svg>
  );
}

/* Fine-jewelry champagne-gold year hallmark tucked cleanly beside the navbar wordmark */
export function NewYearHallmark() {
  const year = getNewYearNumber();
  return (
    <span className="nav-ny-hallmark" aria-hidden="true">
      <svg
        className="nav-ny-star"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1.5L13.9 9.2L21.5 12L13.9 14.8L12 22.5L10.1 14.8L2.5 12L10.1 9.2L12 1.5Z" />
      </svg>
      <span className="nav-ny-year">{year}</span>
    </span>
  );
}

export function HeroSeasonalAtmosphere({ season }) {
  const [isPlaqueDismissed, setIsPlaqueDismissed] = useState(false);

  if (!season || season === 'none') return null;

  if (season === 'christmas') {
    return (
      <div className="hero-seasonal-layer" aria-hidden="true">
        <div className="hero-frost-mist" />
        {FROST_PARTICLES.map((p) => (
          <span key={p.id} className="frost-particle" style={p.style}>
            {p.isCrystal ? (
              <svg
                className="frost-crystal"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              >
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
              </svg>
            ) : (
              <span className="frost-dot" />
            )}
          </span>
        ))}
      </div>
    );
  }

  if (season === 'newyear') {
    const year = getNewYearNumber();

    return (
      <>
        {/* Whisper-quiet champagne gold ambient glow & drifting haute-joaillerie starlight */}
        <div className="hero-seasonal-layer" aria-hidden="true">
          <div className="ny-champagne-veil" />
          {NEWYEAR_MOTES.map((m) => (
            <span key={m.id} className="ny-mote" style={m.style}>
              {m.isStar ? (
                <svg
                  className="ny-star-svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 1L13.6 9.5L22 12L13.6 14.5L12 23L10.4 14.5L2 12L10.4 9.5L12 1Z" />
                </svg>
              ) : (
                <span className="ny-gold-facet" />
              )}
            </span>
          ))}
        </div>

        {/* Haute-Couture Maison New Year Edition Plaque (Cartier / Dior restraint) */}
        {!isPlaqueDismissed && (
          <aside
            className="ny-maison-plaque"
            aria-label={`Bonne Année ${year} greeting from Maison Elan`}
          >
            <span className="ny-plaque-crest" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                <path d="M12 1L13.8 9.2L22 12L13.8 14.8L12 23L10.2 14.8L2 12L10.2 9.2L12 1Z" />
              </svg>
            </span>

            <div className="ny-plaque-copy">
              <span className="ny-plaque-eyebrow">
                Bonne Année {year} · Paris
              </span>
              <span className="ny-plaque-sub">
                A new chapter of timeless elegance.
              </span>
            </div>

            <button
              type="button"
              className="ny-plaque-close"
              aria-label="Dismiss New Year greeting"
              onClick={() => setIsPlaqueDismissed(true)}
            >
              <X size={13} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </aside>
        )}
      </>
    );
  }

  if (season === 'valentine') {
    return (
      <div className="hero-seasonal-layer" aria-hidden="true">
        {FROST_PARTICLES.slice(0, 12).map((p) => (
          <span key={p.id} className="valentine-petal" style={p.style} />
        ))}
      </div>
    );
  }

  return null;
}
