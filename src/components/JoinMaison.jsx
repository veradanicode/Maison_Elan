import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Check } from 'lucide-react';
import './JoinMaison.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function JoinMaison({ featuredBest, onQuickView }) {
  const sectionRef = useRef(null);
  const inputRef = useRef(null);
  const [isFanned, setIsFanned] = useState(false);
  const [hasTextRevealed, setHasTextRevealed] = useState(false);

  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const emailId = useId();
  const hintId = useId();
  const errorId = useId();

  // Fan the 3-card product stack out with spring overshoot when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsFanned(true);
      setHasTextRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        setIsFanned(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasTextRevealed(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Please enter your email address.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter an email address in the format you@example.com.';
    }
    return '';
  }

  function handleBlur() {
    if (!email.trim()) return;
    setTouched(true);
    setErrorMsg(validateEmail(email));
  }

  function handleChange(e) {
    const next = e.target.value;
    setEmail(next);
    if (touched) {
      setErrorMsg(validateEmail(next));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    const err = validateEmail(email);
    if (err) {
      setErrorMsg(err);
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 440);
      inputRef.current?.focus();
      return;
    }

    setErrorMsg('');
    setIsSubscribed(true);
  }

  const stackPositions = ['stack-card--left', 'stack-card--center', 'stack-card--right'];
  const showError = Boolean(touched && errorMsg);

  return (
    <section
      ref={sectionRef}
      id="join-maison"
      className={`join-section${hasTextRevealed ? ' is-in-view' : ''}`}
      aria-labelledby="join-heading"
    >
      <div className="join-container">
        {/* Left: 3 Best Product Cards — Stacked at Rest, Spring Fan-Out on Scroll */}
        <div className="join-stack-col">
          <div
            className={`card-stack-stage${isFanned ? ' is-fanned' : ''}`}
            aria-label="Signature Maison Elan pieces"
          >
            {featuredBest.slice(0, 3).map((product, idx) => {
              const primaryColor = product.colors[0];
              return (
                <button
                  key={product.id}
                  type="button"
                  className={`stack-card ${stackPositions[idx]}`}
                  onClick={() => onQuickView(product, 0)}
                  aria-label={`Quick view ${product.name}, €${product.price}`}
                >
                  <img
                    src={primaryColor.image}
                    alt={`${product.name} in ${primaryColor.name}`}
                    width={360}
                    height={440}
                    loading="lazy"
                    decoding="async"
                    className="stack-card-img"
                    style={{
                      objectPosition: primaryColor.objectPosition || '50% 40%',
                    }}
                  />
                  <span className="stack-card-scrim" aria-hidden="true" />
                  {product.badge && (
                    <span className="stack-card-badge">{product.badge}</span>
                  )}
                  <span className="stack-card-meta">
                    <span className="stack-card-name">{product.name}</span>
                    <span className="stack-card-price">
                      €{product.price.toFixed(2)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Join the Maison Newsletter Form */}
        <div className="join-form-col">
          <div className="join-text-mask">
            <span className="join-eyebrow join-mask-rise">
              Private Atelier List
            </span>
          </div>
          <div className="join-text-mask">
            <h2 id="join-heading" className="join-heading join-mask-rise">
              Join the Maison
            </h2>
          </div>
          <p className="join-copy">
            Receive early access to numbered Paris editions, seasonal lookbooks,
            and private salon invitations crafted exclusively for our community.
          </p>

          {isSubscribed ? (
            <div className="join-success-card" role="status" aria-live="polite">
              <span className="join-success-icon" aria-hidden="true">
                <Check size={18} strokeWidth={2.4} />
              </span>
              <div>
                <p className="join-success-title">Welcome to Maison Elan</p>
                <p className="join-success-copy">
                  Your private invitation has been reserved for{' '}
                  <strong>{email.trim()}</strong>. Look out for our next
                  Parisian capsule release.
                </p>
              </div>
            </div>
          ) : (
            <form
              className="join-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="join-label-row">
                <label htmlFor={emailId} className="join-label">
                  Email Address
                </label>
                <span id={hintId} className="join-hint">
                  Format: you@example.com
                </span>
              </div>

              <div
                className={`join-input-group${isShaking ? ' is-shaking' : ''}`}
              >
                <input
                  ref={inputRef}
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="camille@atelier.paris"
                  value={email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={showError ? 'true' : 'false'}
                  aria-describedby={showError ? `${hintId} ${errorId}` : hintId}
                  className={`join-input${showError ? ' is-invalid' : ''}`}
                />

                <button type="submit" className="join-submit-btn">
                  <span>Subscribe</span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {showError && (
                <div id={errorId} className="join-error-msg" role="alert">
                  <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <p className="join-privacy-note">
                Curated dispatches only. Unsubscribe effortlessly at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
