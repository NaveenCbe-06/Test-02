import { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CollectionProvider } from './context/CollectionContext';
import { AppShell } from './components/layout/AppShell';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingState } from './components/ui/StateViews';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { CraftDetailPage } from './pages/CraftDetailPage';
import { LearnPage } from './pages/LearnPage';
import { LearningDetailPage } from './pages/LearningDetailPage';
import { CollectionPage } from './pages/CollectionPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <ErrorBoundary>
      <CollectionProvider>
        <BrowserRouter>
          <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"><LoadingState /></div>}>
            <Routes>
              <Route element={<AppShell />}>
                <Route index element={<HomePage />} />
                <Route path="explore" element={<ExplorePage />} />
                <Route path="crafts/:slug" element={<CraftDetailPage />} />
                <Route path="learn" element={<LearnPage />} />
                <Route path="learn/:id" element={<LearningDetailPage />} />
                <Route path="collection" element={<CollectionPage />} />
                <Route path="design-system" element={<DesignSystemPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </CollectionProvider>
    </ErrorBoundary>
  );
}

export default App;
