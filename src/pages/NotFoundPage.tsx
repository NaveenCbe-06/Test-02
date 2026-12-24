import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page Not Found');
  return (
    <div className="py-12">
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-strong bg-cream/85 px-6 py-14 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-dark">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="craft-h2">We couldn’t find that page</h1>
        <p className="craft-body mt-2 max-w-md">
          It looks like this trail wandered off the map. Head back to explore our curated crafts.
        </p>
        <div className="mt-6">
          <Link to="/explore" className="craft-btn craft-btn-primary craft-btn-md">
            Browse Crafts
          </Link>
        </div>
      </div>
    </div>
  );
}
