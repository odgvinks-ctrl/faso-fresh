-- Table des produits
CREATE TABLE products (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nom               VARCHAR(200) NOT NULL,
  description       TEXT,
  prix              DECIMAL(10,2) NOT NULL,
  unite             VARCHAR(50) DEFAULT 'kg',
  stock_disponible  INTEGER DEFAULT 0,
  categorie_id      UUID REFERENCES categories(id),
  producteur_id     UUID REFERENCES producers(id) ON DELETE CASCADE,
  images            TEXT[] DEFAULT '{}',
  qr_code           TEXT UNIQUE,
  est_disponible    BOOLEAN DEFAULT TRUE,
  localisation      VARCHAR(200),
  created_at        TIMESTAMP DEFAULT NOW(),
  updated_at        TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_products_categorie ON products(categorie_id);
CREATE INDEX idx_products_producteur ON products(producteur_id);
CREATE INDEX idx_products_disponible ON products(est_disponible);
