import { NavLink, Link } from 'react-router-dom';
import { Bookmark, BookOpen, Compass, Home, Sparkles } from 'lucide-react';
import { useCollection } from '../../context/CollectionContext';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Compass, end: false },
  { to: '/learn', label: 'Learn', icon: BookOpen, end: false },
  { to: '/collection', label: 'Collection', icon: Bookmark, end: false },
];

export function Navbar() {
  const { savedCraftIds } = useCollection();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-stone/80 bg-parchment/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta text-cream shadow-xs transition-transform group-hover:rotate-3">
              <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-xl font-semibold tracking-tight text-ink">
                Craftora
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-sepia sm:block">
                Traditional Crafts
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sand text-ink'
                      : 'text-sepia hover:bg-sand/60 hover:text-ink'
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
                {label === 'Collection' && savedCraftIds.length > 0 && (
                  <span className="rounded-full bg-terracotta/12 px-1.5 py-0.5 text-[11px] font-semibold text-terracotta-dark">
                    {savedCraftIds.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/collection"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone bg-cream px-3 py-1.5 text-xs font-medium text-ink shadow-xs transition-colors hover:border-terracotta/50 md:hidden"
          >
            <Bookmark className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            <span>{savedCraftIds.length} Saved</span>
          </Link>
        </div>
      </header>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone bg-parchment/95 backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 px-2 py-1.5">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-terracotta-dark' : 'text-sepia'
                }`
              }
            >
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
