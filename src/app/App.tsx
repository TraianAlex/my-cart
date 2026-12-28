import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router';
import './App.css';
import Catalog from '../catalog/Catalog';
import Cart from '../cart/Cart';
import ShippingMethods from '../shipping/ShippingMethods';
import type { Product, ShippingMethod } from '../types';

export default function App() {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [selectedShipping, setSelectedShipping] =
    useState<ShippingMethod | null>(null);

  function addToCart(item: Product) {
    setCartItems((current) => [...current, item]);
  }

  function removeFromCart(item: Product) {
    setCartItems((current) => {
      const index = current.findIndex(
        (cartItem) => cartItem.code === item.code,
      );
      if (index === -1) {
        return current;
      }
      return [...current.slice(0, index), ...current.slice(index + 1)];
    });
  }

  function resetCart() {
    setCartItems([]);
    setSelectedShipping(null);
  }

  function selectShipping(method: ShippingMethod) {
    setSelectedShipping(method);
  }

  return (
    <div className='App'>
      <header className='App-header'>
        <div className='App-brand'>
          <p className='App-kicker'>Wine shop</p>
          <h1 className='App-title'>The Cart App</h1>
        </div>
        <nav aria-label='Main'>
          <ul>
            <li>
              <NavLink to='/' end>
                Catalog
              </NavLink>
            </li>
            <li>
              <NavLink to='/shippingMethods'>Shipping Methods</NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <div className='App-content'>
        <div className='App-main'>
          <Routes>
            <Route path='/' element={<Catalog addToCartHandler={addToCart} />} />
            <Route
              path='/shippingMethods/*'
              element={
                <ShippingMethods
                  selectedShipping={selectedShipping}
                  onSelect={selectShipping}
                />
              }
            />
          </Routes>
        </div>
        <Cart
          items={cartItems}
          shipping={selectedShipping}
          onReset={resetCart}
          onAdd={addToCart}
          onRemove={removeFromCart}
        />
      </div>
    </div>
  );
}
