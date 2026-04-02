import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { postService } from '../services/api';
import type { Post } from '../types';

export function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      loadPost(id);
    }
  }, [id]);

  const loadPost = async (postId: string) => {
    setIsLoading(true);
    try {
      const data = await postService.getById(postId);
      setPost(data);
    } catch (err) {
      setError('Publication non trouvée');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="loading">Chargement...</div>;
  }

  if (error || !post) {
    return (
      <div className="error-page">
        <h2>Publication non trouvée</h2>
        <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <article className="post-detail-page">
      <header className="post-header">
        <Link to="/" className="back-link">← Retour</Link>
        <span className="post-category">{post.category?.name}</span>
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span className="author">Par {post.authorName || 'Anonyme'</span>
          <span className="date">
            Publié le {new Date(post.createdAt).toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
        </div>
      </header>

      <div className="post-content">
        {post.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <footer className="post-footer">
        <Link to="/posts" className="btn btn-secondary">
          Retour aux publications
        </Link>
      </footer>
    </article>
  );
}
