import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CollectionProvider } from './context/CollectionContext';
import { AppShell } from './components/layout/AppShell';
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
    <CollectionProvider>
      <BrowserRouter>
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
      </BrowserRouter>
    </CollectionProvider>
  );
}

export default App;
