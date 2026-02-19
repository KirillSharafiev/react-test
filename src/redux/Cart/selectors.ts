import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

export const selectCartState = (state: RootState) => state.cart;

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectIsCartOpen = (state: RootState) => state.cart.isOpen;

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.price * item.count, 0),
);

export const totalCountProducts = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.count, 0),
);
