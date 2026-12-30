import { useCallback, useEffect, useMemo, useState } from 'react';
import IntroReveal from './components/IntroReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import FeaturedProducts from './components/FeaturedProducts';
import Philosophy from './components/Philosophy';
import JoinMaison from './components/JoinMaison';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import BagDrawer from './components/BagDrawer';
import { HeroSeasonalAtmosphere } from './components/SeasonalDecor';
import { getActiveSeason } from './utils/seasonalTheme';
import { FEATURED_PRODUCTS } from './data/featuredProducts';
import { COLLECTIONS } from './data/collections';

export default function App() {
  const season = useMemo(() => getActiveSeason(), []);
  const [activeNav, setActiveNav] = useState('collections');
  const [activeCollection, setActiveCollection] = useState(null);
  const [bagItems, setBagItems] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewState, setQuickViewState] = useState({
    product: null,
    colorIndex: 0,
  });
  const [liveStatus, setLiveStatus] = useState('');

  const [heroImageReady, setHeroImageReady] = useState(false);
  const [isHeroRevealed, setIsHeroRevealed] = useState(false);

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  const countsByCollection = useMemo(() => {
    const counts = {};
    for (const product of FEATURED_PRODUCTS) {
      counts[product.collection] = (counts[product.collection] || 0) + 1;
    }
    return counts;
  }, []);

  const activeCollectionObj = useMemo(
    () => COLLECTIONS.find((c) => c.id === activeCollection) ?? null,
    [activeCollection]
  );

  // Three signature Maison Elan bestsellers for the Join the Maison card stack
  const signatureStackProducts = useMemo(() => {
    const ids = ['manteau-dune-camel', 'robe-drapee-carmine', 'blouson-dune-satin'];
    return ids
      .map((id) => FEATURED_PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_PRODUCTS.filter((p) => {
      if (activeCollection && p.collection !== activeCollection) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCollection]);

  const handleImageReady = useCallback(() => {
    setHeroImageReady(true);
  }, []);

  const handleSwipeStart = useCallback(() => {
    setIsHeroRevealed(true);
  }, []);

  // Fallback for browsers without CSS Scroll-Driven Animations (Modern Web Guidance)
  useEffect(() => {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsScrollDriven || prefersReducedMotion) return undefined;

    const heroEl = document.getElementById('hero');
    const collectionsEl = document.getElementById('collections');
    const featuredEl = document.getElementById('featured-products');
    if (!heroEl || !collectionsEl) return undefined;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const startTop = vh - 80;

      const colRect = collectionsEl.getBoundingClientRect();
      const heroProgress = Math.max(0, Math.min(1, (startTop - colRect.top) / startTop));
      heroEl.style.setProperty('--hero-scroll', heroProgress.toFixed(4));

      if (featuredEl) {
        const featRect = featuredEl.getBoundingClientRect();
        const colProgress = Math.max(0, Math.min(1, (startTop - featRect.top) / startTop));
        collectionsEl.style.setProperty('--collections-scroll', colProgress.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  function scrollToCollections() {
    setActiveNav('collections');
    document
      .getElementById('collections')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  function scrollToFeatured() {
    document
      .getElementById('featured-products')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleSelectCollection(collectionId) {
    setActiveCollection((prev) => {
      const next = prev === collectionId ? null : collectionId;
      if (next) {
        window.setTimeout(() => {
          document
            .getElementById('featured-products')
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
      return next;
    });
  }

  function navigateToSection(sectionId) {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleSelectNav(navId) {
    setActiveNav(navId);
    if (navId === 'collections') {
      scrollToCollections();
    } else if (navId === 'atelier') {
      document
        .getElementById('philosophy')
        ?.scrollIntoView({ behavior: 'smooth' });
    } else if (navId === 'couture') {
      scrollToFeatured();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleAddToBag(product, color, size) {
    const key = `${product.id}-${color.name}-${size}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          garmentName: product.name,
          colorName: color.name,
          price: product.price,
          image: color.image,
          size,
          qty: 1,
        },
      ];
    });
    setLiveStatus(
      `Added ${product.name} in ${color.name}, size ${size}, to your shopping bag.`
    );
  }

  function handleToggleWishlist(productId) {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  function handleUpdateQty(key, nextQty) {
    if (nextQty <= 0) {
      handleRemoveItem(key);
      return;
    }
    setBagItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: nextQty } : item))
    );
  }

  function handleRemoveItem(key) {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <IntroReveal
        imageReady={heroImageReady}
        onSwipeStart={handleSwipeStart}
      />

      <Header
        isRevealed={isHeroRevealed}
        season={season}
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {isHeroRevealed && <HeroSeasonalAtmosphere season={season} />}

      <main id="main-content" className="parallax-main">
        <Hero
          isRevealed={isHeroRevealed}
          onImageReady={handleImageReady}
          onExploreClick={scrollToCollections}
          onLookbookClick={scrollToFeatured}
        />

        <Collections
          activeCollection={activeCollection}
          onSelectCollection={handleSelectCollection}
          countsByCollection={countsByCollection}
        />

        <div className="featured-to-philosophy-stack">
          <FeaturedProducts
            products={filteredProducts}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={handleAddToBag}
            onQuickView={(product, colorIndex) =>
              setQuickViewState({ product, colorIndex })
            }
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            activeCollectionName={activeCollectionObj?.name ?? null}
            onClearCollection={() => setActiveCollection(null)}
          />

          <Philosophy
            onExploreCollection={scrollToFeatured}
            onExploreAtelier={scrollToCollections}
          />
        </div>

        <JoinMaison
          featuredBest={signatureStackProducts}
          onQuickView={(product, colorIndex) =>
            setQuickViewState({ product, colorIndex })
          }
        />
      </main>

      <Footer
        onNavigateSection={navigateToSection}
        onSelectCollection={handleSelectCollection}
      />

      <QuickViewModal
        product={quickViewState.product}
        initialColorIndex={quickViewState.colorIndex}
        isWishlisted={
          quickViewState.product
            ? wishlistIds.includes(quickViewState.product.id)
            : false
        }
        onClose={() => setQuickViewState({ product: null, colorIndex: 0 })}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>
    </>
  );
}
