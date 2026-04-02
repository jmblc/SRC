import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postService, categoryService } from '../services/api';
import type { Post, Category } from '../types';

export function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadPosts();
  }, [selectedCategory, dateFrom, dateTo]);

  const loadCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Erreur lors du chargement des rubriques:', err);
    }
  };

  const loadPosts = async () => {
    setIsLoading(true);
    setError('');
    try {
      const params: { categoryId?: string; dateFrom?: string; dateTo?: string; searchQuery?: string } = {};
      if (selectedCategory) params.categoryId = selectedCategory;
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;
      if (searchQuery) params.searchQuery = searchQuery;

      const data = await postService.search(params);
      setPosts(data);
    } catch (err) {
      setError('Erreur lors du chargement des publications');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadPosts();
  };

  const resetFilters = () => {
    setSelectedCategory('');
    setDateFrom('');
    setDateTo('');
    setSearchQuery('');
  };

  return (
    <div className="home-page">
      <header className="page-header">
        <h1>Publications</h1>
        <div className="header-actions">
          <Link to="/posts" className="btn btn-secondary">Mes Publications</Link>
        </div>
      </header>

      <section className="search-section">
        <h2>Rechercher des publications</h2>
        <form onSubmit={handleSearch} className="search-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Rubrique</label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Toutes les rubriques</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dateFrom">Date de début</label>
              <input
                type="date"
                id="dateFrom"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="dateTo">Date de fin</label>
              <input
                type="date"
                id="dateTo"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="search">Recherche textuelle</label>
              <input
                type="text"
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Rechercher</button>
            <button type="button" onClick={resetFilters} className="btn btn-secondary">
              Réinitialiser
            </button>
          </div>
        </form>
      </section>

      <section className="posts-section">
        <h2>Résultats ({posts.length})</h2>
        {isLoading ? (
          <div className="loading">Chargement des publications...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : posts.length === 0 ? (
          <div className="no-results">Aucune publication trouvée</div>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <article key={post.id} className="post-card">
                <div className="post-category">{post.category?.name || 'Non catégorisé'}</div>
                <h3>{post.title}</h3>
                <p className="post-excerpt">
                  {post.content.substring(0, 150)}...
                </p>
                <div className="post-meta">
                  <span className="author">Par {post.authorName || 'Anonyme'}</span>
                  <span className="date">
                    {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <Link to={`/posts/${post.id}`} className="btn btn-link">
                  Lire la suite →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
