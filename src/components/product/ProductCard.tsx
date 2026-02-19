import type { Product } from '../../redux/product/types';
import { useAppDispatch } from '../../redux/hooks';
import { addToCart } from '../../redux/Cart/cartSlice';

type Props = Product;

export const ProductCard = ({ id, name, price, category }: Props) => {
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ product: { id, name, price, category } }));
  };

  return (
    <div className="product-card">
      <div className="product-image" />

      <h4 className="product-title">{name}</h4>
      <p className="product-price">{price} ₽</p>

      <div className="product-actions">
        <button className="btn-primary" onClick={handleAdd}>
          В корзину
        </button>
      </div>
    </div>
  );
};
