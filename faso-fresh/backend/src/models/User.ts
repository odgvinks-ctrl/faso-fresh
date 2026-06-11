export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  mot_de_passe: string;
  role: 'client' | 'producteur' | 'admin';
  ville: string;
  photo_url?: string;
  est_actif: boolean;
  created_at: Date;
  updated_at: Date;
}
