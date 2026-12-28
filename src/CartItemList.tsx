import './CartItemList.css';
import CartItem from './CartItem';
import { CartItem as CartItemType } from './types';

interface CartItemListProps {
  items: CartItemType[];
}

export default function CartItemList({ items }: CartItemListProps) {
  return (
    <ul>
      {items.map((item) => (
        <CartItem key={item.code} item={item} />
      ))}
    </ul>
  );
}
