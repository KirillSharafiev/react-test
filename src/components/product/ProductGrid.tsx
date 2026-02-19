import { useEffect } from 'react';
import { ProductCard } from './ProductCard';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { fetchProducts } from '../../redux/AsyncActions';
import { Product } from '../../redux/product/types';

export interface Products {
  id: number;
  name: string;
  price: number;
  category: 'food' | 'clothes' | 'electronics';
}

export const ProductGrid = () => {
  const dispatch = useAppDispatch();

  const { items, status } = useAppSelector((state) => state.product);
  const { categoryId, sort, currentPage, searchValue } = useAppSelector(
    (state) => state.filters,
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch, categoryId, sort, currentPage, searchValue]);

  if (status === 'loading') {
    return <p>Загрузка...</p>;
  }

  if (status === 'error') {
    return <p>Ошибка загрузки данных</p>;
  }


  return (
    <div className="product-grid">
      {Array.isArray(items) && items.length > 0 ? (
        items.map((product: Product) => (
          <ProductCard key={product.id} {...product} />
        ))
      ) : (
        <p>Товары не найдены</p>
      )}
    </div>
  );
};
