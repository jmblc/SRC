export function UnauthorizedPage() {
  return (
    <div className="error-page">
      <h1>Accès non autorisé</h1>
      <p>Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
      <a href="/" className="btn btn-primary">Retour à l'accueil</a>
    </div>
  );
}
