import { memo } from 'react';
import { useAppDispatch } from '../../redux/hooks';
import { removeFromCart, changeCount } from '../../redux/Cart/cartSlice';

type Props = {
  id: number;
  name: string;
  price: number;
  count: number;
};

export const CartItem = memo(({ id, name, price, count }: Props) => {
  const dispatch = useAppDispatch();

  const handleRemove = () => {
    dispatch(removeFromCart(id));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, Number(e.target.value) || 1);

    dispatch(
      changeCount({
        id,
        count: value,
      }),
    );
  };

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <p className="cart-item-title">{name}</p>
        <p className="cart-item-price">{price} ₽</p>
      </div>

      <div className="cart-item-controls">
        <input type="number" value={count} min={1} onChange={handleChange} />

        <button className="remove-btn" onClick={handleRemove}>
          Удалить
        </button>
      </div>
    </div>
  );
});
