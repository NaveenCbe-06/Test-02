import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone bg-sand/55 pb-24 md:mt-20 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <BrandLogo size="sm" showTagline />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-sepia">
              A warm, beginner-friendly journal for discovering global traditional crafts,
              visual motifs, step-by-step guides, and personal collections saved right in your browser.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-sepia">
            <Link to="/" className="min-h-[32px] inline-flex items-center hover:text-terracotta-dark">Home</Link>
            <Link to="/explore" className="min-h-[32px] inline-flex items-center hover:text-terracotta-dark">Explore Crafts</Link>
            <Link to="/learn" className="min-h-[32px] inline-flex items-center hover:text-terracotta-dark">Learning Hub</Link>
            <Link to="/collection" className="min-h-[32px] inline-flex items-center hover:text-terracotta-dark">My Collection</Link>
            <Link to="/design-system" className="min-h-[32px] inline-flex items-center hover:text-terracotta-dark">Design System</Link>
          </nav>
        </div>

        <p className="mt-7 border-t border-stone/70 pt-5 text-xs text-taupe">
          Craftora · Warm heritage learning for curious beginners.
        </p>
      </div>
    </footer>
  );
}
