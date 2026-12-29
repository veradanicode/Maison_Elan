import './SeasonalDecor.css';

// Deterministic multi-depth frost particles (mix of delicate crystals & soft snow motes)
const FROST_PARTICLES = Array.from({ length: 34 }, (_, i) => {
  const isCrystal = i % 3 === 0;
  const x = ((i * 29 + 7) % 96) + 2;
  const size = isCrystal ? 9 + (i % 4) * 3.5 : 3 + (i % 4) * 2;
  const duration = 9 + (i % 7) * 2.1;
  const delay = -((i * 1.37) % 14);
  const swayDuration = 3.2 + (i % 5) * 0.9;
  const drift = 14 + (i % 5) * 8;
  const opacity = isCrystal
    ? 0.42 + (i % 3) * 0.14
    : 0.32 + (i % 4) * 0.14;
  const frostColor = i % 5 === 0 ? '#C9F2F3' : '#F5F0E8';
  const staticY = 8 + ((i * 19) % 82);

  return {
    id: i,
    isCrystal,
    style: {
      '--x': `${x}%`,
      '--size': `${size}px`,
      '--duration': `${duration}s`,
      '--delay': `${delay}s`,
      '--sway-duration': `${swayDuration}s`,
      '--spin-duration': `${10 + (i % 6) * 3}s`,
      '--drift': `${drift}px`,
      '--opacity': opacity,
      '--frost-color': frostColor,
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

export function HeroSeasonalAtmosphere({ season }) {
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
    return (
      <div className="hero-seasonal-layer" aria-hidden="true">
        {FROST_PARTICLES.slice(0, 22).map((p) => (
          <span key={p.id} className="newyear-sparkle" style={p.style} />
        ))}
      </div>
    );
  }

  if (season === 'valentine') {
    return (
      <div className="hero-seasonal-layer" aria-hidden="true">
        {FROST_PARTICLES.slice(0, 18).map((p) => (
          <span key={p.id} className="valentine-petal" style={p.style} />
        ))}
      </div>
    );
  }

  return null;
}
