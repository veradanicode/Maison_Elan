import { useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { NAV_LINKS } from '../data/heroLooks';
import { ChristmasCap, NewYearHallmark } from './SeasonalDecor';
import './Header.css';

export default function Header({
  isRevealed,
  season,
  activeNav,
  onSelectNav,
  bagCount,
  onOpenBag,
  searchQuery,
  onSearchChange,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    let wasScrolled = window.scrollY > 24;
    setIsScrolled(wasScrolled);

    const handleScroll = () => {
      const next = window.scrollY > 24;
      if (next !== wasScrolled) {
        wasScrolled = next;
        setIsScrolled(next);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Wire up swipeable <dialog> navigation drawer observer & scroll fallback
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return undefined;

    const visibleThreshold = Math.min(0.01, 1 / Math.max(window.innerWidth, 320));

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setIsDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.98) {
          setIsDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.98] }
    );
    observer.observe(sheet);

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      } else {
        setIsDrawerOpen(false);
      }
    };

    const handleDialogClick = (event) => {
      if (!sheet.contains(event.target)) {
        closeDrawer();
      }
    };

    drawer.addEventListener('cancel', handleCancel);
    drawer.addEventListener('click', handleDialogClick);

    let handleScrollFallback;
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()');

    if (!supportsScrollTimeline) {
      handleScrollFallback = () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      };
      scroller.addEventListener('scroll', handleScrollFallback, { passive: true });
    }

    return () => {
      observer.disconnect();
      drawer.removeEventListener('cancel', handleCancel);
      drawer.removeEventListener('click', handleDialogClick);
      if (handleScrollFallback) {
        scroller.removeEventListener('scroll', handleScrollFallback);
      }
    };
  }, []);

  async function openDrawer() {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || drawer.open) return;

    drawer.showModal();

    const supportsScrollInitialTarget =
      typeof CSS !== 'undefined' && CSS.supports('scroll-initial-target', 'nearest');

    if (!supportsScrollInitialTarget) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || !drawer.open) return;

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  function handleNavClick(event, itemId) {
    event.preventDefault();
    onSelectNav(itemId);
    if (drawerRef.current?.open) {
      closeDrawer();
    }
  }

  return (
    <>
      <header
        className={`site-header${isRevealed ? ' is-revealed' : ''}${
          isScrolled ? ' is-scrolled' : ''
        }`}
      >
        <div className="container header-bar">
          <div className="header-left">
            <button
              type="button"
              className="icon-btn menu-trigger"
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              aria-controls="maison-nav-drawer"
              onClick={openDrawer}
            >
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <a
            href="#hero"
            className="brand-wordmark"
            aria-label="Maison Elan — Home"
            onClick={(e) => handleNavClick(e, 'collections')}
          >
            <span className="brand-name">
              {season === 'christmas' ? (
                <>
                  <span className="nav-logo-m">
                    M
                    <ChristmasCap />
                  </span>
                  aison Elan
                </>
              ) : season === 'newyear' ? (
                <span className="nav-logo-ny-wrap">
                  <span>Maison Elan</span>
                  <NewYearHallmark />
                </span>
              ) : (
                'Maison Elan'
              )}
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="desktop-nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="desktop-nav-link"
                    aria-current={activeNav === link.id ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-right">
            <button
              type="button"
              className="icon-btn"
              aria-label={isSearchOpen ? 'Close search' : 'Search collection'}
              aria-expanded={isSearchOpen}
              aria-controls="maison-search-panel"
              onClick={() => setIsSearchOpen((prev) => !prev)}
            >
              {isSearchOpen ? (
                <X size={18} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Search size={18} strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className="bag-circle-btn"
              aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
              onClick={onOpenBag}
            >
              <ShoppingBag size={17} strokeWidth={1.7} aria-hidden="true" />
              {bagCount > 0 && (
                <span className="bag-count has-items" aria-hidden="true">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <div id="maison-search-panel" className="header-search-panel">
            <div className="container">
              <form
                className="header-search-form"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <Search size={16} strokeWidth={1.5} aria-hidden="true" />
                <label htmlFor="maison-search-input" className="sr-only">
                  Search Maison Elan garments
                </label>
                <input
                  ref={searchInputRef}
                  id="maison-search-input"
                  type="search"
                  className="header-search-input"
                  placeholder="Search couture, gowns, tailoring, atelier…"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Clear search"
                    onClick={() => onSearchChange('')}
                  >
                    <X size={15} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Native <dialog> swipeable navigation drawer for tablet & mobile */}
      <dialog
        ref={drawerRef}
        id="maison-nav-drawer"
        className="nav-drawer"
        aria-label="Maison Elan navigation"
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <nav ref={sheetRef} className="nav-drawer-sheet" aria-label="Mobile navigation">
            <div className="nav-drawer-header">
              <span className="nav-drawer-brand">Maison Elan</span>
              <button
                type="button"
                className="nav-drawer-close"
                aria-label="Close navigation menu"
                autoFocus
                onClick={closeDrawer}
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <ul className="nav-drawer-links">
              {NAV_LINKS.map((link, idx) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="nav-drawer-link"
                    aria-current={activeNav === link.id ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, link.id)}
                  >
                    <span>{link.label}</span>
                    <span className="nav-drawer-index" aria-hidden="true">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-drawer-footer">
              <span>Paris · Haute Couture & Ready-to-Wear</span>
              <span className="nav-drawer-accent">Maison Elan Atelier</span>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
