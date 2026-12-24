import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-stone bg-sand/50 pb-20 md:pb-8">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-terracotta text-cream">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-medium text-ink">Craftora</span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-sepia">
              A calm, beginner-friendly journal for discovering global traditional crafts,
              visual motifs, step-by-step guides, and personal collections saved right in your browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-sepia">
            <Link to="/" className="hover:text-terracotta-dark">Home</Link>
            <Link to="/explore" className="hover:text-terracotta-dark">Explore Crafts</Link>
            <Link to="/learn" className="hover:text-terracotta-dark">Learning Hub</Link>
            <Link to="/collection" className="hover:text-terracotta-dark">My Collection</Link>
            <Link to="/design-system" className="hover:text-terracotta-dark">Design System</Link>
          </div>
        </div>
        <p className="mt-6 border-t border-stone/70 pt-5 text-xs text-sepia/80">
          Craftora MVP Foundation · Built for curious beginners exploring living heritage.
        </p>
      </div>
    </footer>
  );
}
