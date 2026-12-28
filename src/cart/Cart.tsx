import './Cart.css';
import CartItemList from './CartItemList';
import type { CartItem, Product, ShippingMethod } from '../types';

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
  shipping: ShippingMethod | null;
  onReset: () => void;
  onAdd: (item: Product) => void;
  onRemove: (item: Product) => void;
}

export default function Cart({
  items = [],
  shipping,
  onReset,
  onAdd,
  onRemove,
}: CartProps) {
  const cartItems = buildCartItems(items);
  const total = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );
  const shippingPrice = shipping?.price ?? 0;
  const grandTotal = total + shippingPrice;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <aside className='cart'>
      <div className='cart-header'>
        <p className='cart-kicker'>Your order</p>
        <h2>Cart</h2>
        <p className='cart-subtitle'>
          {itemCount === 0
            ? 'No bottles selected yet.'
            : `${itemCount} bottle${itemCount === 1 ? '' : 's'} selected.`}
        </p>
      </div>
      {cartItems.length === 0 ? (
        <p className='cart-empty'>Add wines from the catalog to get started.</p>
      ) : (
        <CartItemList items={cartItems} onAdd={onAdd} onRemove={onRemove} />
      )}
      {cartItems.length > 0 && (
        <div className='cart-footer'>
          <div className='cart-summary'>
            {shipping && (
              <div className='cart-totals'>
                <p>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </p>
                <p>
                  <span>Shipping</span>
                  <span>${shipping.price.toFixed(2)}</span>
                </p>
              </div>
            )}
            <p className='cart-total'>
              <span>Total</span>
              <span>${(shipping ? grandTotal : total).toFixed(2)}</span>
            </p>
          </div>
          <button onClick={onReset}>Reset</button>
        </div>
      )}
    </aside>
  );
}
