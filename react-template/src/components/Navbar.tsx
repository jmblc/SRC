import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Navbar() {
  const { isAuthenticated, user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Mon Application
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="nav-link">Accueil</Link>

          {isAuthenticated ? (
            <>
              <Link to="/posts" className="nav-link">Mes Publications</Link>
              {isAdmin && (
                <Link to="/admin/categories" className="nav-link">
                  Rubriques (Admin)
                </Link>
              )}
              <div className="user-info">
                <span className="user-name">{user?.name}</span>
                <span className="user-role">{user?.role === 'admin' ? '(Admin)' : ''}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-secondary">
                Déconnexion
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Connexion
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
