import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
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

const LOWER_CARD_SETS = [
  [
    {
      id: 'atelier-craft',
      title: 'Atelier Craft',
      metric: '100% Natural',
      body: 'French flax linen, Italian double-faced wool, and sculpted silk—tailored to endure beyond fleeting trends.',
      image: camelWoolCoatImg,
      position: '50% 30%',
      alt: 'Double-faced Italian wool overcoat from Maison Elan',
    },
    {
      id: 'modern-silhouettes',
      title: 'Modern Silhouettes',
      metric: null,
      body: 'Experience the elegance of modern Parisian tailoring, designed to elevate your presence effortlessly.',
      image: carmineGownImg,
      position: '50% 24%',
      alt: 'Sculpted draped evening silhouette from Maison Elan',
    },
  ],
  [
    {
      id: 'artisan-knitwear',
      title: 'Savoir-Faire',
      metric: 'Hand-Finished',
      body: 'Each garment passes through our Paris studio for hand-finished seams, tonal buttons, and balanced drape.',
      image: crochetCardiganImg,
      position: '50% 40%',
      alt: 'Artisan hand-crocheted cardigan in Dune Ochre and Deep Umber',
    },
    {
      id: 'timeless-tailoring',
      title: 'Timeless Tailoring',
      metric: null,
      body: 'Architectural blazers and fluid outerwear structured for day-to-evening poise in every season.',
      image: tweedBlazerSetImg,
      position: '50% 24%',
      alt: 'Parisian bouclé tweed tailoring set from Maison Elan',
    },
  ],
];

export default function Philosophy({ onExploreCollection, onExploreAtelier }) {
  const [pillarIdx, setPillarIdx] = useState(0);
  const [cardSetIdx, setCardSetIdx] = useState(0);

  const activePillar = TOP_PILLARS[pillarIdx];
  const activeCards = LOWER_CARD_SETS[cardSetIdx];

  function stepPillar(dir) {
    setPillarIdx((prev) => (prev + dir + TOP_PILLARS.length) % TOP_PILLARS.length);
  }

  function stepCardSet() {
    setCardSetIdx((prev) => (prev + 1) % LOWER_CARD_SETS.length);
  }

  return (
    <section
      id="philosophy"
      className="philosophy-section"
      aria-labelledby="philosophy-heading"
    >
      {/* ================================================================
          ACT 1 — X-Brand Rounded Deep Umber Editorial Showcase Frame
          ================================================================ */}
      <div className="xbrand-hero-shell">
        <div className="xbrand-frame">
          {/* Full-Bleed Sculptural Atelier Backdrop */}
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

          {/* Left Bold Statement & Right Floating Preview Card (Scroll Parallax) */}
          <div className="xbrand-inner-grid">
            <div className="xbrand-statement-col">
              <span className="xbrand-eyebrow">Our Philosophy</span>
              <p className="xbrand-statement">
                &ldquo;True elegance is never loud. It lives in the details, the
                craftsmanship and the confidence of wearing something that feels
                entirely your own.&rdquo;
              </p>
            </div>

            {/* Right Floating Smoked-Umber Mini Showcase Card (01 + < >) */}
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
                <span className="xbrand-mini-index">{activePillar.index}</span>
                <p className="xbrand-mini-text">{activePillar.title}</p>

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

          {/* Bottom Monumental Watermark + Recessed Curved Corner Tab */}
          <div className="xbrand-bottom-rail">
            <div className="xbrand-corner-tab" aria-hidden="true">
              <span className="xbrand-corner-mark">Paris</span>
              <span className="xbrand-corner-sep" />
              <span className="xbrand-corner-mark">Atelier</span>
              <span className="xbrand-corner-sep" />
              <span className="xbrand-corner-mark">2026</span>
            </div>

            <h2 id="philosophy-heading" className="xbrand-watermark">
              The Art of Elegance.
            </h2>
          </div>
        </div>
      </div>

      {/* ================================================================
          ACT 2 — X-Brand Lower Editorial Split + Two Staggered Tall Cards
          ================================================================ */}
      <div className="xbrand-lower-wrap">
        <div className="xbrand-lower-grid">
          {/* Left Editorial Closing Statement + Pill CTA */}
          <div className="xbrand-lower-left">
            <p className="xbrand-lower-lead">
              Every silhouette begins with natural fibres, patient draping, and
              quiet architectural lines crafted in our Paris atelier.
            </p>

            <h3 className="xbrand-lower-heading">
              Designed to transcend seasons.{' '}
              <span className="xbrand-lower-accent">
                Created to be remembered.
              </span>
            </h3>

            <div className="xbrand-lower-cta-row">
              <button
                type="button"
                className="xbrand-pill-cta"
                onClick={onExploreCollection}
              >
                <span>Discover Collection</span>
                <span className="xbrand-pill-orb" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </button>
            </div>
          </div>

          {/* Right Two Offset Tall Rounded Editorial Showcase Cards */}
          <div className="xbrand-lower-right">
            <div className="xbrand-cards-pair">
              {activeCards.map((card, idx) => (
                <article
                  key={card.id}
                  className={`xbrand-tall-card xbrand-tall-card--${idx === 0 ? 'primary' : 'offset'}`}
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    width={460}
                    height={580}
                    loading="lazy"
                    decoding="async"
                    className="xbrand-tall-img"
                    style={{ objectPosition: card.position }}
                  />
                  <span className="xbrand-tall-scrim" aria-hidden="true" />

                  <div className="xbrand-tall-content">
                    <div className="xbrand-tall-top">
                      <h4 className="xbrand-tall-title">{card.title}</h4>
                      <span className="xbrand-tall-sub">Maison Elan</span>
                    </div>

                    <div className="xbrand-tall-bottom">
                      {card.metric && (
                        <span className="xbrand-tall-metric">{card.metric}</span>
                      )}
                      <p className="xbrand-tall-desc">{card.body}</p>

                      <button
                        type="button"
                        className="xbrand-card-cta"
                        onClick={
                          idx === 0 ? onExploreAtelier : onExploreCollection
                        }
                      >
                        <span>Learn More</span>
                        <span className="xbrand-card-cta-orb" aria-hidden="true">
                          <ArrowRight size={12} strokeWidth={2.2} />
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Subtle Circular Pagination Trigger Below Second Card (Exact X-Brand Detail) */}
            <div className="xbrand-pair-nav">
              <button
                type="button"
                className="xbrand-pair-next-btn"
                aria-label="Explore more Maison Elan craft pillars"
                onClick={stepCardSet}
              >
                {cardSetIdx === 0 ? (
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
