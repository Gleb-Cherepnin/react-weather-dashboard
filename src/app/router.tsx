
import { BrowserRouter, Routes, Route } from 'react-router';
import { MainLayout } from '../layouts/MainLayout';
import { CharactersPage } from '../pages/CharactersPage/CharactersPage';
import { CharacterDetailsPage } from '../pages/CharacterDetailsPage/CharacterDetailsPage';
import { AboutPage } from '../pages/AboutPage/AboutPage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route element={<CharactersPage />}>
            <Route index />
            <Route
              path="character/:id"
              element={<CharacterDetailsPage />}
            />
          </Route>

          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
