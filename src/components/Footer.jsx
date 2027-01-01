import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail, Share2 } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import './Footer.css';

export default function Footer({ onNavigateSection, onSelectCollection }) {
  const footerRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer
      ref={footerRef}
      className={`site-footer${isInView ? ' is-in-view' : ''}`}
      aria-label="Maison Elan footer"
    >
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand & Socials Column */}
          <div className="footer-brand-col footer-reveal-col">
            <div className="footer-wordmark-mask">
              <a
                href="#hero"
                className="footer-wordmark"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
              >
                Maison Elan
              </a>
            </div>
            <p className="footer-tagline">
              Parisian ready-to-wear and couture craftsmanship—designed to
              transcend seasons and created to be remembered.
            </p>
            <p className="footer-address">24 Rue Saint-Honoré · 75001 Paris</p>

            <div className="footer-socials" aria-label="Social media links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Maison Elan on Instagram"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Maison Elan on Pinterest"
              >
                PN
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Maison Elan on TikTok"
              >
                TT
              </a>
              <a
                href="mailto:atelier@maisonelan.paris"
                className="footer-social-link"
                aria-label="Email Maison Elan Atelier"
              >
                <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
              </a>
              <a
                href="#join-maison"
                className="footer-social-link"
                aria-label="Share Maison Elan"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('join-maison');
                }}
              >
                <Share2 size={14} strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <nav className="footer-reveal-col" aria-label="Footer navigation">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-list">
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={scrollToTop}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onNavigateSection('collections')}
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onNavigateSection('featured-products')}
                >
                  Featured Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onNavigateSection('philosophy')}
                >
                  Our Philosophy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onNavigateSection('join-maison')}
                >
                  Join the Maison
                </button>
              </li>
            </ul>
          </nav>

          {/* Collections Column */}
          <nav className="footer-reveal-col" aria-label="Collections">
            <h3 className="footer-col-title">Collections</h3>
            <ul className="footer-list">
              {COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => onSelectCollection(col.id)}
                  >
                    {col.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Customer Service Column */}
          <div className="footer-reveal-col">
            <h3 className="footer-col-title">Customer Service</h3>
            <ul className="footer-list">
              <li>
                <a href="mailto:atelier@maisonelan.paris?subject=Client%20Care" className="footer-link">
                  Client Care & Concierge
                </a>
              </li>
              <li>
                <a href="#featured-products" className="footer-link" onClick={(e) => { e.preventDefault(); onNavigateSection('featured-products'); }}>
                  Shipping & Express Delivery
                </a>
              </li>
              <li>
                <a href="#philosophy" className="footer-link" onClick={(e) => { e.preventDefault(); onNavigateSection('philosophy'); }}>
                  Private Atelier Fittings
                </a>
              </li>
              <li>
                <a href="#join-maison" className="footer-link" onClick={(e) => { e.preventDefault(); onNavigateSection('join-maison'); }}>
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#featured-products" className="footer-link" onClick={(e) => { e.preventDefault(); onNavigateSection('featured-products'); }}>
                  Size & Fit Guide
                </a>
              </li>
            </ul>
            <p className="footer-service-note">
              Mon – Sat · 10:00 – 19:00 CET
              <br />
              atelier@maisonelan.paris
            </p>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="footer-bottom">
          <span>© 2026 Maison Elan Paris. All rights reserved.</span>

          <div className="footer-legal-links">
            <a href="#join-maison" className="footer-legal-link" onClick={(e) => { e.preventDefault(); onNavigateSection('join-maison'); }}>
              Privacy Policy
            </a>
            <a href="#philosophy" className="footer-legal-link" onClick={(e) => { e.preventDefault(); onNavigateSection('philosophy'); }}>
              Terms of Service
            </a>
            <a href="#hero" className="footer-legal-link" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
              Accessibility
            </a>
          </div>

          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
          >
            <span>Top</span>
            <ArrowUp size={13} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
