import './Cart.css';
import CartItemList from './CartItemList';
import { CartItem, Product, ShippingMethod } from './types';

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

  return (
    <div className='cart'>
      <h2>Cart</h2>
      <CartItemList items={cartItems} onAdd={onAdd} onRemove={onRemove} />
      {cartItems.length > 0 && (
        <div className='cart-footer'>
          <div className='cart-totals'>
            <p className={shipping ? undefined : 'cart-total'}>
              Total: {total}
            </p>
            {shipping && (
              <>
                <p>Shipping: {shipping.price}</p>
                <p className='cart-total'>Total: {grandTotal}</p>
              </>
            )}
          </div>
          <button onClick={onReset}>Reset</button>
        </div>
      )}
    </div>
  );
}
