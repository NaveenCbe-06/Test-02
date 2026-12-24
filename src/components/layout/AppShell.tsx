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
    <div className="paper-grain flex min-h-screen flex-col bg-parchment text-ink">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-6 sm:px-6 sm:pt-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
