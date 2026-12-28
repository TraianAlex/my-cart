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
      <div className='cart-item-calc'>
        <span>
          {item.quantity} x {item.price}
        </span>
        <button onClick={() => onRemove(item)}>-</button>
      </div>
      <p>Total: {total}</p>
    </li>
  );
}
