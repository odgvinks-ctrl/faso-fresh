# 🏗️ Architecture FASO FRESH

## Vue d'ensemble

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTS                               │
│  📱 App Mobile     🌐 Dashboard Admin    🛒 Producteurs  │
└────────┬───────────────┬────────────────────┬───────────┘
         │               │                    │
         ▼               ▼                    ▼
┌─────────────────────────────────────────────────────────┐
│              API GATEWAY (Express.js)                    │
│  /api/auth  /api/products  /api/orders  /api/payments   │
└─────────────────────┬───────────────────────────────────┘
                      │
         ┌────────────┴────────────┐
         ▼                         ▼
┌─────────────────┐      ┌──────────────────┐
│   PostgreSQL    │      │     Redis Cache  │
│  (données)      │      │  (sessions/QR)   │
└─────────────────┘      └──────────────────┘
```

## Flux de paiement

```
Client → Commande → API → Orange Money API → Confirmation → SMS
```

## Flux QR Code

```
Produit créé → QR généré → Stocké en DB → Imprimé/Affiché
Client scanne → API vérifie → Infos producteur affichées
```
