import { CartItem as CartItemType } from './types';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  return (
    <li className='cart-item'>
      <h3>
        {item.name} ({item.quantity})
      </h3>
    </li>
  );
}
