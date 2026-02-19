import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { toggleCart } from '../../redux/Cart/cartSlice';
import {
  selectCartItems,
  selectIsCartOpen,
  selectCartTotal,
} from '../../redux/Cart/selectors';

import { CartItem } from '../product/CartItem';

export const CartSidebar = () => {
  const dispatch = useAppDispatch();

  const items = useAppSelector(selectCartItems);
  const isOpen = useAppSelector(selectIsCartOpen);
  const total = useAppSelector(selectCartTotal);

  return (
    <aside className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h3>Корзина</h3>

        <button className="cart-close" onClick={() => dispatch(toggleCart())}>
          ✕
        </button>
      </div>

      <div className="cart-items">
        {items.length === 0 && <p>Корзина пуста</p>}

        {items.map((item) => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>

      <div className="cart-footer">
        <p className="cart-total">Итого: {total} ₽</p>
        <button className="btn-primary full-width">Оформить заказ</button>
      </div>
    </aside>
  );
};
