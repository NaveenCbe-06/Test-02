import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Compass,
  Home,
  Menu,
  Palette,
  X,
} from 'lucide-react';
import { useCollection } from '../../context/CollectionContext';
import { BrandLogo } from './BrandLogo';

const primaryNav = [
  { to: '/', label: 'Home', description: 'Featured crafts & quick starts', icon: Home, end: true },
  { to: '/explore', label: 'Explore', description: 'Search & filter the library', icon: Compass, end: false },
  { to: '/learn', label: 'Learn', description: 'Starter lessons & glossary', icon: BookOpen, end: false },
  { to: '/collection', label: 'Collection', description: 'Saved crafts & study notes', icon: Bookmark, end: false },
];

export function Navbar() {
  const { totalSavedCount, completedLessonIds } = useCollection();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  // Close mobile drawer on navigation
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Allow Escape key to close mobile drawer, move focus inside, and lock background scroll
  useEffect(() => {
    if (!drawerOpen) return;
    drawerCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-stone/85 bg-parchment/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <BrandLogo showTagline />

          {/* Desktop Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-stone/80 bg-cream/85 p-1 shadow-xs md:flex"
          >
            {primaryNav.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `craft-nav-pill min-h-[40px] ${isActive ? 'craft-nav-pill-active' : ''}`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
                {label === 'Collection' && totalSavedCount > 0 && (
                  <span className="rounded-full bg-cream px-2 py-0.5 text-[11px] font-semibold text-terracotta-dark shadow-xs">
                    {totalSavedCount}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <Link
              to="/explore"
              className="hidden h-10 items-center gap-1.5 rounded-full border border-stone-strong/70 bg-cream px-3.5 text-xs font-semibold text-sepia shadow-xs transition-colors hover:border-terracotta/50 hover:text-ink lg:inline-flex"
            >
              <Compass className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              Browse Library
            </Link>

            {/* Mobile Saved Quick Pill (touch-friendly >= 44px height) */}
            <Link
              to="/collection"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-stone bg-cream px-3.5 text-xs font-semibold text-ink shadow-xs transition-colors active:scale-[0.98] md:hidden"
              aria-label={`Saved collection, ${totalSavedCount} items`}
            >
              <Bookmark className="h-4 w-4 text-terracotta" aria-hidden="true" />
              <span>{totalSavedCount}</span>
            </Link>

            {/* Mobile Touch Drawer Button (>= 44x44px hit area) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="craftora-mobile-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone bg-cream text-ink shadow-xs transition-colors hover:bg-sand active:scale-[0.97] cursor-pointer md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Touch Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="craftora-mobile-drawer"
        >
          <div
            className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col border-l border-stone bg-parchment shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-stone px-5">
              <BrandLogo size="sm" showTagline onClick={() => setDrawerOpen(false)} />
              <button
                ref={drawerCloseRef}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone bg-cream text-ink hover:bg-sand cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="flex-1 space-y-2 overflow-y-auto px-4 py-5">
              {primaryNav.map(({ to, label, description, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-[56px] items-center gap-3.5 rounded-2xl border px-4 py-3 transition-colors ${
                      isActive
                        ? 'border-terracotta/30 bg-terracotta-soft text-terracotta-dark'
                        : 'border-transparent bg-cream/75 text-ink hover:border-stone hover:bg-cream'
                    }`
                  }
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-parchment text-current shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="block truncate text-xs text-sepia">{description}</span>
                  </span>
                  {label === 'Collection' && totalSavedCount > 0 && (
                    <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-semibold text-terracotta-dark shadow-xs">
                      {totalSavedCount}
                    </span>
                  )}
                </NavLink>
              ))}

              <div className="pt-3">
                <NavLink
                  to="/design-system"
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-indigo/30 bg-indigo-soft text-indigo'
                        : 'border-stone/70 bg-sand/60 text-sepia hover:text-ink'
                    }`
                  }
                >
                  <Palette className="h-4.5 w-4.5" aria-hidden="true" />
                  Design System Guide
                </NavLink>
              </div>
            </nav>

            <div className="border-t border-stone bg-sand/60 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl bg-cream px-3 py-2.5 border border-stone/70">
                  <p className="font-serif text-xl font-medium text-ink">{totalSavedCount}</p>
                  <p className="text-[11px] font-medium text-taupe">Saved Items</p>
                </div>
                <div className="rounded-xl bg-cream px-3 py-2.5 border border-stone/70">
                  <p className="font-serif text-xl font-medium text-ink">{completedLessonIds.length}</p>
                  <p className="text-[11px] font-medium text-taupe">Lessons Done</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Tab Bar (Thumb-Friendly Touch Targets) */}
      <nav
        aria-label="Bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone bg-parchment/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1 px-2 py-1.5">
          {primaryNav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 text-[11px] font-semibold transition-colors active:scale-[0.97] ${
                  isActive
                    ? 'bg-terracotta-soft text-terracotta-dark'
                    : 'text-sepia hover:bg-sand/70 hover:text-ink'
                }`
              }
            >
              <span className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {label === 'Collection' && totalSavedCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-terracotta px-1 text-[10px] font-bold text-cream">
                    {totalSavedCount}
                  </span>
                )}
              </span>
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
