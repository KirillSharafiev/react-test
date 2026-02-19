import React, { useEffect, useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { RootState } from '../../redux/store';
import { setCategoryId, setCurrentPage } from '../../redux/Filter/filterSlice';

const CATEGORY_KEYS = ['all', 'food', 'clothes', 'electronics'] as const;
const CATEGORY_LABELS = ['Все', 'Еда', 'Одежда', 'Электроника'] as const;

export const Filters = React.memo(() => {
  const dispatch = useDispatch();
  const categoryId = useSelector(
    (state: RootState) => state.filters.categoryId,
  );
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const param = searchParams.get('category');

    if (param) {
      const index = CATEGORY_KEYS.indexOf(
        param as (typeof CATEGORY_KEYS)[number],
      );

      if (index >= 0 && index !== categoryId) {
        dispatch(setCategoryId(index));
        dispatch(setCurrentPage(1));
      }
    }
  }, [categoryId, searchParams, dispatch]);

  useEffect(() => {
    const currentCategoryParam = searchParams.get('category');
    const newCategoryValue =
      categoryId === 0 ? 'all' : CATEGORY_KEYS[categoryId];

    if (currentCategoryParam !== newCategoryValue) {
      const params: Record<string, string> = {};

      if (categoryId > 0) {
        params.category = CATEGORY_KEYS[categoryId];
      } else {
        params.category = 'all';
      }

      setSearchParams(params);
    }
  }, [categoryId, searchParams, setSearchParams]);

  const handleCategoryChange = useCallback(
    (index: number) => {
      if (index === categoryId) return;

      dispatch(setCategoryId(index));
      dispatch(setCurrentPage(1));
    },
    [categoryId, dispatch],
  );

  const categoryItems = useMemo(
    () =>
      CATEGORY_LABELS.map((label, i) => (
        <li key={i}>
          <label>
            <input
              type="radio"
              name="category"
              checked={categoryId === i}
              onChange={() => handleCategoryChange(i)}
            />
            {label}
          </label>
        </li>
      )),
    [categoryId, handleCategoryChange],
  );

  return (
    <aside className="filters">
      <h3>Категории</h3>
      <ul className="filter-list">{categoryItems}</ul>
    </aside>
  );
});
