import { useEffect, useRef, useState } from 'react';
import { Check, Heart, ShoppingBag, X } from 'lucide-react';
import './QuickViewModal.css';

export default function QuickViewModal({
  product,
  initialColorIndex = 0,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) {
  const dialogRef = useRef(null);
  const cardRef = useRef(null);
  const tiltRafRef = useRef(0);
  const [colorIndex, setColorIndex] = useState(initialColorIndex);
  const [selectedSize, setSelectedSize] = useState('S');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setColorIndex(initialColorIndex);
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setAdded(false);
    resetTilt();
  }, [product, initialColorIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current) {
        window.cancelAnimationFrame(tiltRafRef.current);
      }
    };
  }, []);

  function resetTilt() {
    if (tiltRafRef.current) {
      window.cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = 0;
    }
    const card = cardRef.current;
    if (!card) return;
    card.classList.remove('is-tilting');
    card.style.setProperty('--tilt-rx', '0deg');
    card.style.setProperty('--tilt-ry', '0deg');
    card.style.setProperty('--glare-opacity', '0');
  }

  function handlePointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    const { clientX, clientY } = e;
    if (tiltRafRef.current) return;

    tiltRafRef.current = window.requestAnimationFrame(() => {
      tiltRafRef.current = 0;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      const rotateX = (0.5 - py) * 9;
      const rotateY = (px - 0.5) * 11;

      card.classList.add('is-tilting');
      card.style.setProperty('--tilt-rx', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-ry', `${rotateY.toFixed(2)}deg`);
      card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-opacity', '1');
    });
  }

  if (!product) {
    return <dialog ref={dialogRef} className="quickview-dialog" aria-hidden="true" />;
  }

  const activeColor = product.colors[colorIndex] ?? product.colors[0];

  function handleAdd() {
    onAddToBag(product, activeColor, selectedSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <dialog
      ref={dialogRef}
      className="quickview-dialog"
      aria-labelledby="quickview-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="quickview-tilt-stage">
        <div
          ref={cardRef}
          className="quickview-card"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          {/* Specular Frosted-Glass Light Glare following pointer */}
          <span className="quickview-glass-glare" aria-hidden="true" />

          <button
            type="button"
            className="quickview-close"
            aria-label="Close quick view"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>

          <div className="quickview-media">
            <img
              src={activeColor.image}
              alt={`${product.name} in ${activeColor.name}`}
              width={600}
              height={750}
              decoding="async"
              style={{ objectPosition: activeColor.objectPosition || '50% 45%' }}
            />
          </div>

          <div className="quickview-details">
            <span className="quickview-eyebrow">
              <span className="quickview-dot" aria-hidden="true" />
              <span>
                {product.category}
                {product.badge ? ` · ${product.badge}` : ''}
              </span>
            </span>

            <h2 id="quickview-title" className="quickview-title">
              {product.name}
            </h2>

            <div className="quickview-price-row">
              <span className="quickview-price">€{product.price.toFixed(2)}</span>
              {product.compareAtPrice && (
                <span className="quickview-compare">
                  €{product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="quickview-desc">{product.description}</p>
            <p className="quickview-material">{product.material}</p>

            <div className="quickview-group">
              <span className="quickview-label">
                Colour:{' '}
                <span className="quickview-label-value">{activeColor.name}</span>
              </span>
              <div className="quickview-swatches" role="group" aria-label="Select colour">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    className="quickview-swatch"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={idx === colorIndex}
                    onClick={() => setColorIndex(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="quickview-group">
              <span className="quickview-label">Size</span>
              <div className="quickview-sizes" role="group" aria-label="Select size">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="quickview-size-btn"
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quickview-actions">
              <button
                type="button"
                className="quickview-add-btn"
                onClick={handleAdd}
              >
                {added ? (
                  <>
                    <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="quickview-wishlist-btn"
                aria-label={
                  isWishlisted
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
                aria-pressed={isWishlisted}
                onClick={() => onToggleWishlist(product.id)}
              >
                <Heart
                  size={18}
                  strokeWidth={1.8}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
