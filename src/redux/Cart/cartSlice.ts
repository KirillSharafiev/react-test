import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState } from './types';
import { Product } from '../product/types';

const savedCart = localStorage.getItem('cartItems');

const initialState: CartState = {
  items: savedCart ? JSON.parse(savedCart) : [],
  isOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },
    addToCart(
      state,
      action: PayloadAction<{ product: Product; count?: number }>,
    ) {
      const count = action.payload.count || 1;
      const existing = state.items.find(
        (item) => item.id === action.payload.product.id,
      );
      if (existing) {
        existing.count += count;
      } else {
        state.items.push({ ...action.payload.product, count });
      }
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    changeCount(state, action: PayloadAction<{ id: number; count: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.count = action.payload.count;
      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    clearCart(state) {
      state.items = [];
      localStorage.removeItem('cartItems');
    },
  },
});

export const { toggleCart, addToCart, removeFromCart, changeCount, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
