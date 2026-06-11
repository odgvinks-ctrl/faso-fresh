export interface Product {
  id: string;
  nom: string;
  description: string;
  prix: number;           // en FCFA
  unite: string;          // kg, litre, unité...
  stock_disponible: number;
  categorie_id: string;
  producteur_id: string;
  images: string[];
  qr_code?: string;
  est_disponible: boolean;
  localisation: string;
  created_at: Date;
  updated_at: Date;
}
