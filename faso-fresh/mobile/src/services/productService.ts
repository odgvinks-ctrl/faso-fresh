import api from './api';

export const productService = {
  // Récupérer tous les produits
  getAll: (params?: { categorie?: string; ville?: string; page?: number }) =>
    api.get('/products', { params }),

  // Détail d'un produit
  getById: (id: string) =>
    api.get(`/products/${id}`),

  // Créer un produit (producteurs)
  create: (data: FormData) =>
    api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } }),

  // Recherche de produits
  search: (query: string) =>
    api.get('/products', { params: { q: query } }),
};
