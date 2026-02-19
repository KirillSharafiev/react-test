// AsyncActions.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from './store';
import { SortPropertyEnum } from './Filter/types';
import { Product } from './product/types';

interface FetchProductsResponse {
  items: Product[];
  totalPages: number;
}

export const fetchProducts = createAsyncThunk<
  FetchProductsResponse,
  void,
  { state: RootState }
>('product/fetchProductsStatus', async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState();
    const { categoryId, currentPage, sort } = state.filters;

    const params = new URLSearchParams();
    params.append('_page', String(currentPage));
    params.append('_per_page', '10');

    if (categoryId > 0) {
      const categories = ['food', 'clothes', 'electronics'];
      const categoryIndex = categoryId - 1;
      if (categories[categoryIndex]) {
        params.append('category', categories[categoryIndex]);
      }
    }

    let sortField = '';
    switch (sort.sortProperty) {
      case SortPropertyEnum.TITLE_ASC:
        sortField = 'name';
        break;
      case SortPropertyEnum.TITLE_DESC:
        sortField = '-name';
        break;
      case SortPropertyEnum.PRICE_ASC:
        sortField = 'price';
        break;
      case SortPropertyEnum.PRICE_DESC:
        sortField = '-price';
        break;
    }
    params.append('_sort', sortField);

    const url = `http://localhost:3001/products?${params.toString()}`;
    console.log('Fetch URL:', url);

    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка загрузки данных');

    const res = await response.json();

    const items: Product[] = res.data;
    const totalPages: number = res.pages;

    return { items, totalPages };
  } catch {
    return rejectWithValue('Не удалось загрузить продукты');
  }
});
