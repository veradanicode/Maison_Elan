import { useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard';
import ProductCardSkeleton from './ProductCardSkeleton';
import './FeaturedProducts.css';

const SKELETON_COUNT = 18;
const INITIAL_SKELETON_MS = 850;
const FILTER_SKELETON_MS = 360;

export default function FeaturedProducts({
  products,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
  onQuickView,
  searchQuery,
  onClearSearch,
  activeCollectionName,
  onClearCollection,
}) {
  const sectionRef = useRef(null);
  const hasLoadedOnceRef = useRef(false);
  const prevCollectionRef = useRef(activeCollectionName);
  const [isLoading, setIsLoading] = useState(true);
  const [isHeadingVisible, setIsHeadingVisible] = useState(false);
  const [revealWave, setRevealWave] = useState(0);

  // Initial skeleton loader once + replayable heading reveal whenever scrolling back in
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    let timerId;

    const triggerInitialLoad = () => {
      if (hasLoadedOnceRef.current) return;
      hasLoadedOnceRef.current = true;
      timerId = window.setTimeout(() => {
        setIsLoading(false);
        setRevealWave((w) => w + 1);
      }, INITIAL_SKELETON_MS);
    };

    if (typeof IntersectionObserver === 'undefined') {
      setIsHeadingVisible(true);
      triggerInitialLoad();
      return () => window.clearTimeout(timerId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        setIsHeadingVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          triggerInitialLoad();
        }
      },
      { threshold: 0.04 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timerId);
    };
  }, []);

  // Brief skeleton shimmer -> smooth card wave whenever switching collections
  useEffect(() => {
    if (!hasLoadedOnceRef.current) {
      prevCollectionRef.current = activeCollectionName;
      return undefined;
    }

    if (prevCollectionRef.current === activeCollectionName) {
      return undefined;
    }

    prevCollectionRef.current = activeCollectionName;
    setIsLoading(true);

    const timerId = window.setTimeout(() => {
      setIsLoading(false);
      setRevealWave((w) => w + 1);
    }, FILTER_SKELETON_MS);

    return () => window.clearTimeout(timerId);
  }, [activeCollectionName]);

  const skeletonCount =
    activeCollectionName && products.length > 0
      ? Math.min(products.length, SKELETON_COUNT)
      : SKELETON_COUNT;

  return (
    <section
      ref={sectionRef}
      id="featured-products"
      className="featured-section"
      aria-labelledby="featured-heading"
      aria-busy={isLoading}
    >
      <div className="featured-container">
        <header
          className={`featured-header${isHeadingVisible ? ' is-in-view' : ''}`}
        >
          <div className="featured-title-mask">
            <h2 id="featured-heading" className="featured-title">
              Featured Products
            </h2>
          </div>

          {(activeCollectionName || searchQuery) && (
            <div className="featured-active-filters">
              {activeCollectionName && (
                <button
                  type="button"
                  className="featured-clear-search"
                  onClick={onClearCollection}
                >
                  {activeCollectionName} · View All
                </button>
              )}

              {searchQuery && (
                <button
                  type="button"
                  className="featured-clear-search"
                  onClick={onClearSearch}
                >
                  Clear “{searchQuery}”
                </button>
              )}
            </div>
          )}
        </header>

        {isLoading ? (
          <div
            className="featured-grid"
            role="status"
            aria-label="Loading featured products"
          >
            {Array.from({ length: skeletonCount }, (_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="featured-empty">
            <p>No pieces matched “{searchQuery}”.</p>
            <button
              type="button"
              className="featured-clear-search"
              onClick={onClearSearch}
            >
              Show All Featured Products
            </button>
          </div>
        ) : (
          <div className="featured-grid" key={revealWave}>
            {products.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                revealIndex={idx}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
