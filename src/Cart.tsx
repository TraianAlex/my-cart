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
  onRemove: (item: Product) => void;
}

export default function Cart({ items = [], onReset, onRemove }: CartProps) {
  const cartItems = buildCartItems(items);
  const total = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div className='cart'>
      <h2>Cart</h2>
      <CartItemList items={cartItems} onRemove={onRemove} />
      {cartItems.length > 0 && (
        <div className='cart-footer'>
          <p className='cart-total'>Total: {total}</p>
          <button onClick={onReset}>Reset</button>
        </div>
      )}
    </div>
  );
}
