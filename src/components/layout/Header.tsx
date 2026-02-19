import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { toggleCart } from '../../redux/Cart/cartSlice';
import { totalCountProducts } from '../../redux/Cart/selectors';

export const Header = () => {
  const dispatch = useAppDispatch();
  const totalCount = useAppSelector(totalCountProducts);

  return (
    <header className="header">
      <h1 className="logo">Интернет-магазин</h1>

      <button className="cart-toggle" onClick={() => dispatch(toggleCart())}>
        🛒 Корзина ({totalCount})
      </button>
    </header>
  );
};
