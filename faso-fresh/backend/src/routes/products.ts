import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/products — Liste tous les produits
router.get('/', async (req, res) => {
  try {
    const { categorie, ville, page = 1, limit = 20 } = req.query;
    // TODO: Requête PostgreSQL avec filtres
    res.json({ success: true, data: [], total: 0, page, limit });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/products/:id — Détail d'un produit
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Récupérer le produit par ID
    res.json({ success: true, data: null });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/products — Créer un produit (producteur uniquement)
router.post('/', authenticate, async (req, res) => {
  try {
    const product = req.body;
    // TODO: Sauvegarder en base + générer QR code
    res.status(201).json({ success: true, data: product });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/products/:id — Modifier un produit
router.put('/:id', authenticate, async (req, res) => {
  try {
    res.json({ success: true, message: 'Produit mis à jour' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/products/:id — Supprimer un produit
router.delete('/:id', authenticate, async (req, res) => {
  try {
    res.json({ success: true, message: 'Produit supprimé' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
