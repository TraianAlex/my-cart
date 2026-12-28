import './CartItemList.css';
import CartItem from './CartItem';
import type { CartItem as CartItemType, Product } from '../types';

interface CartItemListProps {
  items: CartItemType[];
  onAdd: (item: Product) => void;
  onRemove: (item: Product) => void;
}

export default function CartItemList({
  items,
  onAdd,
  onRemove,
}: CartItemListProps) {
  return (
    <ul className='cart-item-list'>
      {items.map((item) => (
        <CartItem
          key={item.code}
          item={item}
          onAdd={onAdd}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
