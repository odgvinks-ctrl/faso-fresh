import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = Router();

// POST /api/auth/register — Inscription
router.post('/register', async (req, res) => {
  try {
    const { nom, prenom, email, telephone, mot_de_passe, role } = req.body;
    const hashedPassword = await bcrypt.hash(mot_de_passe, 12);
    // TODO: Sauvegarder l'utilisateur en base
    const token = jwt.sign({ email, role }, process.env.JWT_SECRET!, { expiresIn: '7d' });
    res.status(201).json({ success: true, token });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/login — Connexion
router.post('/login', async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;
    // TODO: Vérifier email et mot de passe en base
    const token = jwt.sign({ email }, process.env.JWT_SECRET!, { expiresIn: '7d' });
    res.json({ success: true, token });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
