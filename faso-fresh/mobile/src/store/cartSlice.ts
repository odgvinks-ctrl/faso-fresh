import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartItem {
  produit_id: string;
  nom: string;
  prix: number;
  quantite: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
  total: number;
}

const initialState: CartState = { items: [], total: 0 };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    ajouterAuPanier: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find(i => i.produit_id === action.payload.produit_id);
      if (existing) {
        existing.quantite += action.payload.quantite;
      } else {
        state.items.push(action.payload);
      }
      state.total = state.items.reduce((sum, i) => sum + i.prix * i.quantite, 0);
    },
    retirerDuPanier: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(i => i.produit_id !== action.payload);
      state.total = state.items.reduce((sum, i) => sum + i.prix * i.quantite, 0);
    },
    viderPanier: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { ajouterAuPanier, retirerDuPanier, viderPanier } = cartSlice.actions;
export default cartSlice.reducer;
