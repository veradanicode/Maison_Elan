import './ProductCard.css';

export default function ProductCardSkeleton() {
  return (
    <div className="product-card product-card--skeleton" aria-hidden="true">
      <div className="product-media product-media--skeleton">
        <div className="skeleton-shimmer" />
        <div className="product-media-spinner" role="presentation">
          <span className="card-spinner" />
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <div className="product-swatches">
            <span className="skeleton-block skeleton-swatch" />
            <span className="skeleton-block skeleton-swatch" />
          </div>
          <span className="skeleton-block skeleton-color-label" />
        </div>

        <div className="skeleton-name-group">
          <span className="skeleton-block skeleton-line skeleton-line--lg" />
          <span className="skeleton-block skeleton-line skeleton-line--sm" />
        </div>

        <div className="product-price-row">
          <span className="skeleton-block skeleton-price" />
        </div>
      </div>

      <div className="product-actions">
        <span className="skeleton-block skeleton-btn" />
        <span className="skeleton-block skeleton-heart" />
      </div>
    </div>
  );
}
