import type { CartItem as CartItemType, Product } from '../types';

interface CartItemProps {
  item: CartItemType;
  onAdd: (item: Product) => void;
  onRemove: (item: Product) => void;
}

export default function CartItem({ item, onAdd, onRemove }: CartItemProps) {
  const total = item.quantity * item.price;

  return (
    <li className='cart-item'>
      <div className='cart-item-top'>
        <h3>{item.name}</h3>
        <span className='cart-item-total'>${total.toFixed(2)}</span>
      </div>
      <div className='cart-item-calc'>
        <div className='cart-qty'>
          <button onClick={() => onAdd(item)} aria-label={`Add one ${item.name}`}>
            +
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() => onRemove(item)}
            aria-label={`Remove one ${item.name}`}
          >
            -
          </button>
        </div>
        <span className='cart-item-unit'>${item.price.toFixed(2)} each</span>
      </div>
    </li>
  );
}
