import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="paper-grain flex min-h-screen flex-col overflow-x-clip bg-parchment text-ink">
      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-terracotta focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      {/* Consistent Responsive Content Area Across All Pages */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-8 outline-none sm:px-6 sm:pt-10 lg:px-8"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
