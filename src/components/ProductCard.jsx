import { useEffect, useRef, useState } from 'react';
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import './ProductCard.css';

export default function ProductCard({
  product,
  revealIndex = 0,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onQuickView,
}) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const imgRef = useRef(null);

  const activeColor = product.colors[selectedColorIndex] ?? product.colors[0];

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsImageLoaded(true);
    } else {
      setIsImageLoaded(false);
    }
  }, [activeColor.image]);

  function handleAddClick() {
    onAddToBag(product, activeColor, product.sizes[1] || product.sizes[0]);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  }

  // Diagonal wave delay across the 6-column grid after skeleton loader clears
  const revealDelayMs =
    (revealIndex % 6) * 45 + Math.floor(revealIndex / 6) * 55;

  return (
    <article
      className="product-card product-card--reveal"
      style={{ '--reveal-delay': `${revealDelayMs}ms` }}
      aria-label={product.name}
    >
      <div className="product-media">
        {!isImageLoaded && (
          <div className="product-media-loader" aria-hidden="true">
            <div className="skeleton-shimmer" />
            <div className="product-media-spinner">
              <span className="card-spinner" />
            </div>
          </div>
        )}

        <button
          type="button"
          className="product-media-btn"
          onClick={() => onQuickView(product, selectedColorIndex)}
          aria-label={`Quick view ${product.name} in ${activeColor.name}`}
        >
          <img
            ref={imgRef}
            src={activeColor.image}
            alt={`${product.name} in ${activeColor.name}`}
            width={400}
            height={500}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsImageLoaded(true)}
            onError={() => setIsImageLoaded(true)}
            className={`product-media-img${isImageLoaded ? ' is-loaded' : ''}`}
            style={{ objectPosition: activeColor.objectPosition || '50% 45%' }}
          />
          <span className="product-media-glaze" aria-hidden="true" />
        </button>

        {product.badge && <span className="product-badge">{product.badge}</span>}

        <button
          type="button"
          className="product-quickview-pill"
          onClick={() => onQuickView(product, selectedColorIndex)}
        >
          <Eye size={12} strokeWidth={1.8} aria-hidden="true" />
          <span>Quick View</span>
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <div
            className="product-swatches"
            role="group"
            aria-label={`Available colours for ${product.name}`}
          >
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                className="swatch-dot"
                style={{ backgroundColor: color.hex }}
                title={color.name}
                aria-label={`Select ${color.name}`}
                aria-pressed={idx === selectedColorIndex}
                onClick={() => setSelectedColorIndex(idx)}
              />
            ))}
          </div>
          <span className="product-color-label" title={activeColor.name}>
            {activeColor.name}
          </span>
        </div>

        <h3 className="product-name">
          <button
            type="button"
            className="product-name-btn"
            onClick={() => onQuickView(product, selectedColorIndex)}
          >
            {product.name}
          </button>
        </h3>

        <div className="product-price-row">
          <span className="product-price">€{product.price.toFixed(2)}</span>
          {product.compareAtPrice && (
            <span className="product-compare-price">
              €{product.compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="product-actions">
        <button
          type="button"
          className={`product-add-btn${justAdded ? ' is-added' : ''}`}
          onClick={handleAddClick}
        >
          {justAdded ? (
            <>
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag size={13} strokeWidth={1.8} aria-hidden="true" />
              <span>Add to bag</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="product-wishlist-btn"
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          onClick={() => onToggleWishlist(product.id)}
        >
          <Heart
            size={15}
            strokeWidth={1.8}
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
