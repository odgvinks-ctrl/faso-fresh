-- Table des utilisateurs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nom           VARCHAR(100) NOT NULL,
  prenom        VARCHAR(100) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  telephone     VARCHAR(20) UNIQUE NOT NULL,
  mot_de_passe  VARCHAR(255) NOT NULL,
  role          VARCHAR(20) DEFAULT 'client' CHECK (role IN ('client', 'producteur', 'admin')),
  ville         VARCHAR(100),
  photo_url     TEXT,
  est_actif     BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMP DEFAULT NOW(),
  updated_at    TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_telephone ON users(telephone);
