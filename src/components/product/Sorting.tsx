import React, { useEffect, useMemo, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { useSearchParams } from 'react-router-dom';
import { setSort } from '../../redux/Filter/filterSlice';
import { selectSort } from '../../redux/Filter/selectors';
import { SortPropertyEnum } from '../../redux/Filter/types';

const SORT_OPTIONS = [
  { value: SortPropertyEnum.TITLE_DESC, label: 'По названию (Z-A)' },
  { value: SortPropertyEnum.TITLE_ASC, label: 'По названию (A-Z)' },
  { value: SortPropertyEnum.PRICE_DESC, label: 'По цене ↓' },
  { value: SortPropertyEnum.PRICE_ASC, label: 'По цене ↑' },
] as const;

export const Sorting = React.memo(() => {
  const dispatch = useAppDispatch();
  const sort = useAppSelector(selectSort);
  const [searchParams, setSearchParams] = useSearchParams();

  const options = useMemo(
    () =>
      SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      )),
    [],
  );

  const findOptionByValue = useCallback((value: SortPropertyEnum) => {
    return SORT_OPTIONS.find((opt) => opt.value === value);
  }, []);

  useEffect(() => {
    const sortParam = searchParams.get('sort') as SortPropertyEnum | null;

    if (sortParam && Object.values(SortPropertyEnum).includes(sortParam)) {
      const option = findOptionByValue(sortParam);

      if (option && option.value !== sort.sortProperty) {
        dispatch(
          setSort({
            name: option.label,
            sortProperty: option.value,
          }),
        );
      }
    }
  }, [searchParams, dispatch, findOptionByValue, sort.sortProperty]);

  useEffect(() => {
    const currentSortParam = searchParams.get('sort');

    if (currentSortParam !== sort.sortProperty) {
      const params = new URLSearchParams(searchParams);
      params.set('sort', sort.sortProperty);
      setSearchParams(params);
    }
  }, [sort.sortProperty, setSearchParams, searchParams]);

  const handleSortChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value as SortPropertyEnum;
      const option = findOptionByValue(value);

      if (option) {
        dispatch(
          setSort({
            name: option.label,
            sortProperty: option.value,
          }),
        );
      }
    },
    [dispatch, findOptionByValue],
  );

  return (
    <div className="sorting">
      <label htmlFor="sort">Сортировать:</label>

      <select id="sort" value={sort.sortProperty} onChange={handleSortChange}>
        {options}
      </select>
    </div>
  );
});
