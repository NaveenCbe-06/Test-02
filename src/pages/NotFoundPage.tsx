import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <div className="py-12">
      <EmptyState
        icon={<Compass className="h-6 w-6" />}
        title="We couldn’t find that page"
        description="It looks like this trail wandered off the map. Head back to explore our curated crafts."
        action={
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-medium text-cream hover:bg-terracotta-dark"
          >
            Browse Crafts
          </Link>
        }
      />
    </div>
  );
}
