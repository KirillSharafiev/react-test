import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchProducts } from '../AsyncActions';
import { Product } from './types';

interface ProductSliceState {
  items: Product[];
  status: 'loading' | 'success' | 'error';
  totalPages: number;
}

const initialState: ProductSliceState = {
  items: [],
  status: 'loading',
  totalPages: 1,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.status = 'loading';
    });
    builder.addCase(
      fetchProducts.fulfilled,
      (
        state,
        action: PayloadAction<{ items: Product[]; totalPages: number }>,
      ) => {
        state.items = action.payload.items;
        state.totalPages = action.payload.totalPages;
        state.status = 'success';
      },
    );
    builder.addCase(fetchProducts.rejected, (state) => {
      state.status = 'error';
      state.items = [];
      state.totalPages = 1;
    });
  },
});

export default productSlice.reducer;
