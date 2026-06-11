export type OrderStatus = 'en_attente' | 'confirmee' | 'en_livraison' | 'livree' | 'annulee';

export interface OrderItem {
  produit_id: string;
  quantite: number;
  prix_unitaire: number;
}

export interface Order {
  id: string;
  client_id: string;
  items: OrderItem[];
  montant_total: number;
  statut: OrderStatus;
  adresse_livraison: string;
  notes?: string;
  created_at: Date;
  updated_at: Date;
}
