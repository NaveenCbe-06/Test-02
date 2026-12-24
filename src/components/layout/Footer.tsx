import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone bg-sand/55 pb-24 md:mt-20 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div>
            <BrandLogo size="sm" showTagline />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-sepia">
              Craftora helps curious beginners explore traditional crafts from around the world
              through curated stories, conceptual illustrations, friendly learning guides, and a
              personal collection stored privately in your browser.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-sepia"
          >
            <Link to="/" className="inline-flex min-h-[36px] items-center hover:text-terracotta-dark">
              Home
            </Link>
            <Link to="/explore" className="inline-flex min-h-[36px] items-center hover:text-terracotta-dark">
              Craft Directory
            </Link>
            <Link to="/learn" className="inline-flex min-h-[36px] items-center hover:text-terracotta-dark">
              Learning Hub
            </Link>
            <Link to="/collection" className="inline-flex min-h-[36px] items-center hover:text-terracotta-dark">
              My Collection
            </Link>
            <Link to="/design-system" className="inline-flex min-h-[36px] items-center hover:text-terracotta-dark">
              Design System
            </Link>
          </nav>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-2 border-t border-stone/70 pt-5 text-xs text-taupe sm:flex-row sm:items-center">
          <p>Craftora · Exploring living heritage with curiosity and respect.</p>
          <p>Built-in artwork represents conceptual motif studies, not historical artifact photos.</p>
        </div>
      </div>
    </footer>
  );
}
