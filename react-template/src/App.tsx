import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { PostsPage } from './pages/PostsPage';
import { PostDetailPage } from './pages/PostDetailPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { UnauthorizedPage } from './pages/UnauthorizedPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            {/* Routes publiques */}
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="posts/:id" element={<PostDetailPage />} />

            {/* Routes protégées (utilisateur authentifié) */}
            <Route
              path="posts"
              element={
                <ProtectedRoute>
                  <PostsPage />
                </ProtectedRoute>
              }
            />

            {/* Routes protégées (admin seulement) */}
            <Route
              path="admin/categories"
              element={
                <ProtectedRoute adminOnly>
                  <CategoriesPage />
                </ProtectedRoute>
              }
            />

            {/* Page d'erreur d'autorisation */}
            <Route path="unauthorized" element={<UnauthorizedPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
