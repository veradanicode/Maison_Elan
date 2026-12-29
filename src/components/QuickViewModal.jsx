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
  const [colorIndex, setColorIndex] = useState(initialColorIndex);
  const [selectedSize, setSelectedSize] = useState('S');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setColorIndex(initialColorIndex);
    setSelectedSize(product.sizes[1] || product.sizes[0]);
    setAdded(false);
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
      <div className="quickview-card">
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
    </dialog>
  );
}
