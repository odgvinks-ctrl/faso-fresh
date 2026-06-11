-- Table des commandes
CREATE TABLE orders (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id         UUID REFERENCES users(id),
  montant_total     DECIMAL(10,2) NOT NULL,
  statut            VARCHAR(20) DEFAULT 'en_attente'
                    CHECK (statut IN ('en_attente','confirmee','en_livraison','livree','annulee')),
  adresse_livraison TEXT NOT NULL,
  notes             TEXT,
  created_at        TIMESTAMP DEFAULT NOW(),
  updated_at        TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id      UUID REFERENCES orders(id) ON DELETE CASCADE,
  produit_id    UUID REFERENCES products(id),
  quantite      INTEGER NOT NULL,
  prix_unitaire DECIMAL(10,2) NOT NULL
);
