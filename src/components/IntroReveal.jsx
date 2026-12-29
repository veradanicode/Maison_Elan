import { useEffect, useState } from 'react';
import './IntroReveal.css';

const MIN_REVEAL_DELAY_MS = 1450;
const SWIPE_DURATION_MS = 1150;

export default function IntroReveal({
  imageReady,
  onSwipeStart,
  onRevealComplete,
}) {
  const [phase, setPhase] = useState('holding'); // 'holding' | 'swiping' | 'done'
  const [fontReady, setFontReady] = useState(false);
  const [minDelayPassed, setMinDelayPassed] = useState(false);

  // Wait for Parisienne to load before showing/animating the wordmark (zero FOUT)
  useEffect(() => {
    let active = true;

    const markReady = () => {
      if (active) setFontReady(true);
    };

    const fallbackTimer = window.setTimeout(markReady, 700);

    if (document.fonts && typeof document.fonts.load === 'function') {
      document.fonts
        .load('400 1em "Parisienne"')
        .then(markReady)
        .catch(markReady);
    } else {
      markReady();
    }

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  // Start the hold timer only after the font is ready so the wordmark always gets full display time
  useEffect(() => {
    if (!fontReady) return undefined;

    const minTimer = window.setTimeout(() => {
      setMinDelayPassed(true);
    }, MIN_REVEAL_DELAY_MS);

    return () => window.clearTimeout(minTimer);
  }, [fontReady]);

  useEffect(() => {
    if (phase !== 'holding') return undefined;

    if (fontReady && minDelayPassed && imageReady) {
      setPhase('swiping');
      onSwipeStart?.();
      return undefined;
    }

    const safetyTimer = window.setTimeout(() => {
      setPhase('swiping');
      onSwipeStart?.();
    }, 3200);

    return () => window.clearTimeout(safetyTimer);
  }, [phase, fontReady, minDelayPassed, imageReady, onSwipeStart]);

  useEffect(() => {
    if (phase !== 'swiping') return undefined;

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onRevealComplete?.();
    }, SWIPE_DURATION_MS);

    return () => window.clearTimeout(doneTimer);
  }, [phase, onRevealComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`intro-curtain${phase === 'swiping' ? ' is-swiping' : ''}`}
      role="presentation"
      aria-hidden={phase === 'swiping'}
    >
      <div className="intro-curtain-inner">
        <div className="intro-wordmark-mask">
          <span
            className={`intro-wordmark${fontReady ? ' is-font-ready' : ''}`}
          >
            Maison Elan
          </span>
        </div>
      </div>
    </div>
  );
}
