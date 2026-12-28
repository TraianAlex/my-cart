import './CartItemList.css';
import CartItem from './CartItem';

export default function CartItemList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <CartItem key={item.code} item={item} />
      ))}
    </ul>
  );
}
