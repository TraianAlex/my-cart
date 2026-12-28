import { useEffect, useState } from 'react';
import './Catalog.css';
import ProductList from './ProductList';
import Cart from './Cart';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch('products.json')
      .then((response) => response.json())
      .then((json) => {
        setProducts(json);
      })
      .catch((error) => console.log(error));
  }, []);

  function addToCart(item) {
    setCartItems((current) => [...current, item]);
  }

  return (
    <div>
      <div className='catalog'>
        <h2>Wine Catalog</h2>
        <ProductList items={products} addToCartHandler={addToCart} />
      </div>
      <Cart items={cartItems} />
    </div>
  );
}
