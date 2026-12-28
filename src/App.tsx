import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Catalog from './Catalog';
import Cart from './Cart';
import ShippingMethods from './ShippingMethods';
import { Product } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  function addToCart(item: Product) {
    setCartItems((current) => [...current, item]);
  }

  function resetCart() {
    setCartItems([]);
  }

  return (
    <div className='App'>
      <header className='App-header'>
        <h1 className='App-title'>The Cart App</h1>
        <nav>
          <ul>
            <li>
              <Link to='/'>Catalog</Link>
            </li>
            <li>
              <Link to='/shippingMethods'>Shipping Methods</Link>
            </li>
          </ul>
        </nav>
      </header>
      <div className='App-content'>
        <Routes>
          <Route path='/' element={<Catalog addToCartHandler={addToCart} />} />
          <Route path='/shippingMethods/*' element={<ShippingMethods />} />
        </Routes>
        <Cart items={cartItems} onReset={resetCart} />
      </div>
    </div>
  );
}
