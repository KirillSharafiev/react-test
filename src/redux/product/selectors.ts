import { RootState } from '../store';

export const selectProductState = (state: RootState) => state.product;

export const selectProducts = (state: RootState) => state.product.items;

export const selectProductStatus = (state: RootState) => state.product.status;

export const selectTotalPages = (state: RootState) => state.product.totalPages;
