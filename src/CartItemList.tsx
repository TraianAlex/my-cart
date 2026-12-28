import './CartItemList.css';
import CartItem from './CartItem';
import { CartItem as CartItemType, Product } from './types';

interface CartItemListProps {
  items: CartItemType[];
  onRemove: (item: Product) => void;
}

export default function CartItemList({ items, onRemove }: CartItemListProps) {
  return (
    <ul>
      {items.map((item) => (
        <CartItem key={item.code} item={item} onRemove={onRemove} />
      ))}
    </ul>
  );
}
