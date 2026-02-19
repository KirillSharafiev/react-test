import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './Filter/filterSlice';
import productReducer from './product/productSlice';
import cartReducer from './Cart/cartSlice';
export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    product: productReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
