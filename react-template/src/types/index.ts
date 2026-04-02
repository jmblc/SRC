// Types pour l'authentification
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Types pour les rubriques (categories)
export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryDto {
  name: string;
  description: string;
}

export interface UpdateCategoryDto {
  name?: string;
  description?: string;
}

// Types pour les publications
export interface Post {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  category?: Category;
  authorId: string;
  authorName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostDto {
  title: string;
  content: string;
  categoryId: string;
}

export interface UpdatePostDto {
  title?: string;
  content?: string;
  categoryId?: string;
}

export interface SearchPostsParams {
  categoryId?: string;
  dateFrom?: string;
  dateTo?: string;
  searchQuery?: string;
}
