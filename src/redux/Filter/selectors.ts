import { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';
export const selectCategoryId = (state: RootState) => state.filters.categoryId;

export const selectFilters = (state: RootState) => state.filters;

export const selectSort = (state: RootState) => state.filters.sort;

export const selectCurrentPage = (state: RootState) =>
  state.filters.currentPage;

export const selectSearchValue = (state: RootState) =>
  state.filters.searchValue;

export const selectProductQueryParams = createSelector(
  [selectCategoryId, selectSort, selectCurrentPage, selectSearchValue],
  (categoryId, sort, currentPage, searchValue) => ({
    page: currentPage,
    perPage: 10,
    categoryId,
    sortProperty: sort.sortProperty,
    search: searchValue,
  }),
);
