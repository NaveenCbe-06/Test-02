import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';

interface LoadingStateProps {
  label?: string;
  cards?: number;
}

export function LoadingState({
  label = 'Loading Craftora content...',
  cards = 3,
}: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className="space-y-6">
      <span className="sr-only">{label}</span>
      <div className="space-y-2.5">
        <div className="h-3.5 w-28 animate-pulse rounded-full bg-sand" />
        <div className="h-8 w-64 max-w-full animate-pulse rounded-xl bg-clay/80" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded-lg bg-sand" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, idx) => (
          <div
            key={idx}
            className="craft-card overflow-hidden"
            aria-hidden="true"
          >
            <div className="aspect-[16/10] animate-pulse bg-sand" />
            <div className="space-y-3 p-5 sm:p-6">
              <div className="h-3 w-20 animate-pulse rounded-full bg-sand" />
              <div className="h-5 w-3/4 animate-pulse rounded-lg bg-clay/75" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-full animate-pulse rounded-md bg-sand" />
                <div className="h-3.5 w-5/6 animate-pulse rounded-md bg-sand" />
              </div>
              <div className="pt-2">
                <div className="h-10 w-full animate-pulse rounded-xl bg-sand/90" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  description?: string;
  detail?: string;
  onRetry?: () => void;
  retryLabel?: string;
  showHomeLink?: boolean;
}

export function ErrorState({
  title = 'We had trouble loading this view',
  description = 'Something unexpected interrupted the page. Nothing in your saved collection was deleted on purpose—try reloading or head back home.',
  detail,
  onRetry,
  retryLabel = 'Try Again',
  showHomeLink = true,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-3xl border border-terracotta/30 bg-terracotta-soft/45 px-6 py-12 text-center"
    >
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-terracotta/25 bg-cream text-terracotta-dark shadow-xs">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="craft-h2">{title}</h2>
      <p className="craft-body mt-2.5 max-w-md">{description}</p>
      {detail && (
        <p className="mt-3 max-w-md rounded-xl border border-stone bg-cream/80 px-3.5 py-2 font-mono text-[11px] text-taupe">
          {detail}
        </p>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <Button onClick={onRetry}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            {retryLabel}
          </Button>
        )}
        {showHomeLink && (
          <Link to="/" className="craft-btn craft-btn-outline craft-btn-md">
            <Home className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        )}
      </div>
    </div>
  );
}
