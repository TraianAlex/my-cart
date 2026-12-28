import { CartItem as CartItemType, Product } from './types';

interface CartItemProps {
  item: CartItemType;
  onRemove: (item: Product) => void;
}

export default function CartItem({ item, onRemove }: CartItemProps) {
  const total = item.quantity * item.price;

  return (
    <li className='cart-item'>
      <h3>{item.name}</h3>
      <p>
        {item.quantity} x {item.price}
      </p>
      <p>Total: {total}</p>
      <button onClick={() => onRemove(item)}>-</button>
    </li>
  );
}
