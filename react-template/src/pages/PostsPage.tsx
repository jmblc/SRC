import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postService, categoryService } from '../services/api';
import type { Post, Category, CreatePostDto } from '../types';

export function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [formData, setFormData] = useState<CreatePostDto>({
    title: '',
    content: '',
    categoryId: '',
  });

  useEffect(() => {
    loadPosts();
    loadCategories();
  }, []);

  const loadPosts = async () => {
    setIsLoading(true);
    try {
      const data = await postService.getAll();
      setPosts(data);
    } catch (err) {
      setError('Erreur lors du chargement des publications');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Erreur lors du chargement des rubriques:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPost) {
        await postService.update(editingPost.id, formData);
      } else {
        await postService.create(formData);
      }
      setShowForm(false);
      setEditingPost(null);
      setFormData({ title: '', content: '', categoryId: '' });
      loadPosts();
    } catch (err) {
      setError('Erreur lors de l\'enregistrement');
      console.error(err);
    }
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      content: post.content,
      categoryId: post.categoryId,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette publication ?')) {
      return;
    }
    try {
      await postService.delete(id);
      loadPosts();
    } catch (err) {
      setError('Erreur lors de la suppression');
      console.error(err);
    }
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingPost(null);
    setFormData({ title: '', content: '', categoryId: '' });
  };

  return (
    <div className="posts-page">
      <header className="page-header">
        <h1>Mes Publications</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          Nouvelle Publication
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}

      {(showForm || editingPost) && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{editingPost ? 'Modifier' : 'Créer'} une publication</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="title">Titre</label>
                <input
                  type="text"
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Rubrique</label>
                <select
                  id="category"
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  required
                >
                  <option value="">Sélectionner une rubrique</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="content">Contenu</label>
                <textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                  rows={8}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingPost ? 'Modifier' : 'Créer'}
                </button>
                <button type="button" onClick={cancelForm} className="btn btn-secondary">
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="loading">Chargement des publications...</div>
      ) : posts.length === 0 ? (
        <div className="no-results">
          Aucune publication. Créez votre première publication !
        </div>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <article key={post.id} className="post-item">
              <div className="post-item-header">
                <h3>{post.title}</h3>
                <span className="post-category">{post.category?.name}</span>
              </div>
              <p className="post-excerpt">{post.content.substring(0, 200)}...</p>
              <div className="post-meta">
                <span className="date">
                  {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <div className="post-actions">
                <Link to={`/posts/${post.id}`} className="btn btn-link">
                  Voir
                </Link>
                <button onClick={() => handleEdit(post)} className="btn btn-secondary">
                  Modifier
                </button>
                <button onClick={() => handleDelete(post.id)} className="btn btn-danger">
                  Supprimer
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
