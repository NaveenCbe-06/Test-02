import { useEffect } from 'react';

/**
 * Sets a consistent browser document title for each Craftora route.
 */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — Craftora` : 'Craftora — Explore Traditional Crafts';
  }, [title]);
}
