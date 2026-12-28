import './Cart.css';
import CartItemList from './CartItemList';
import { CartItem, Product } from './types';

function buildCartItems(items: Product[]): CartItem[] {
  const newCartItemList: CartItem[] = [];

  for (const item of items) {
    const foundItem = newCartItemList.find((x) => x.code === item.code);
    if (foundItem) {
      foundItem.quantity = foundItem.quantity + 1;
    } else {
      newCartItemList.push({ ...item, quantity: 1 });
    }
  }

  return newCartItemList;
}

interface CartProps {
  items?: Product[];
  onReset: () => void;
}

export default function Cart({ items = [], onReset }: CartProps) {
  const cartItems = buildCartItems(items);

  return (
    <div className='cart'>
      <h2>Cart</h2>
      <CartItemList items={cartItems} />
      {cartItems.length > 0 && (
        <button onClick={onReset}>Reset</button>
      )}
    </div>
  );
}
