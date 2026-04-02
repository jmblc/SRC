# Template React + TypeScript - Gestion de Publications

Ce template fournit une application complète avec :
- Authentification utilisateur (connexion vers API externe)
- Routes publiques et routes protégées
- Gestion des rubriques (admin seulement)
- Gestion des publications (utilisateurs authentifiés)
- Recherche et filtrage de publications

## Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.tsx       # Barre de navigation
│   └── ProtectedRoute.tsx  # Protection des routes
├── contexts/            # Contextes React
│   └── AuthContext.tsx  # Contexte d'authentification
├── layouts/             # Layouts de pages
│   └── MainLayout.tsx   # Layout principal
├── pages/               # Pages de l'application
│   ├── HomePage.tsx     # Page d'accueil (recherche publique)
│   ├── LoginPage.tsx    # Page de connexion
│   ├── PostsPage.tsx    # Gestion des publications
│   ├── PostDetailPage.tsx  # Détail d'une publication
│   ├── CategoriesPage.tsx  # Gestion des rubriques (admin)
│   └── UnauthorizedPage.tsx  # Page d'erreur d'autorisation
├── services/            # Services API
│   └── api.ts           # Configuration Axios et appels API
├── types/               # Types TypeScript
│   └── index.ts         # Définitions de types
├── App.tsx              # Configuration des routes
├── main.tsx             # Point d'entrée
└── index.css            # Styles globaux
```

## Fonctionnalités

### 1. Authentification
- Connexion via API externe
- Stockage du token JWT dans le localStorage
- Redirection automatique après déconnexion
- Support des rôles : `user` et `admin`

### 2. Routes Publiques
- Page d'accueil avec recherche de publications
- Filtrage par rubrique et date
- Visualisation des détails d'une publication

### 3. Routes Protégées (Utilisateurs Authentifiés)
- Liste des publications personnelles
- Création de nouvelles publications
- Modification des publications existantes
- Suppression des publications

### 4. Routes Admin (Admin Seulement)
- Gestion complète des rubriques (CRUD)
- Liste, ajout, modification, suppression

## Installation

```bash
# Installer les dépendances
npm install

# Créer un fichier .env (optionnel)
cp .env.example .env

# Démarrer le serveur de développement
npm run dev
```

## Configuration API

Modifiez `VITE_API_URL` dans `.env` pour pointer vers votre API backend.

L'API doit fournir les endpoints suivants :

### Authentification
- `POST /api/auth/login` - Connexion utilisateur

### Rubriques (Admin)
- `GET /api/categories` - Lister toutes les rubriques
- `GET /api/categories/:id` - Obtenir une rubrique
- `POST /api/categories` - Créer une rubrique
- `PUT /api/categories/:id` - Modifier une rubrique
- `DELETE /api/categories/:id` - Supprimer une rubrique

### Publications
- `GET /api/posts/search` - Rechercher des publications (params: categoryId, dateFrom, dateTo, searchQuery)
- `GET /api/posts` - Lister toutes les publications
- `GET /api/posts/:id` - Obtenir une publication
- `POST /api/posts` - Créer une publication
- `PUT /api/posts/:id` - Modifier une publication
- `DELETE /api/posts/:id` - Supprimer une publication
- `GET /api/posts/user/:userId` - Publications d'un utilisateur

## Exemple de réponse API

### Login
```json
{
  "user": {
    "id": "1",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  },
  "token": "jwt-token-here"
}
```

### Publication
```json
{
  "id": "1",
  "title": "Mon article",
  "content": "Contenu de l'article...",
  "categoryId": "1",
  "category": {
    "id": "1",
    "name": "Technologie",
    "description": "Articles sur la tech"
  },
  "authorId": "1",
  "authorName": "John Doe",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

## Identifiants de Démo

Dans la page de connexion, vous trouverez des identifiants de démonstration :
- **Admin**: admin@example.com / admin123
- **Utilisateur**: user@example.com / user123

## Technologies Utilisées

- **React 19** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **React Router v6** - Routing
- **Axios** - Client HTTP
- **CSS3** - Styles (pas de framework CSS externe)

## Scripts Disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```

## Personnalisation

### Ajouter de nouvelles routes
Modifiez `src/App.tsx` pour ajouter de nouvelles routes.

### Changer le thème
Modifiez les variables CSS dans `src/index.css` (section `:root`).

### Adapter les types
Modifiez `src/types/index.ts` selon votre modèle de données API.
