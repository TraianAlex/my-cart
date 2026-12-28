import { useEffect, useState } from 'react';
import './Catalog.css';
import ProductList from './ProductList';
import Cart from './Cart';
import { Product } from './types';

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<Product[]>([]);

  useEffect(() => {
    fetch('products.json')
      .then((response) => response.json() as Promise<Product[]>)
      .then((json) => {
        setProducts(json);
      })
      .catch((error: unknown) => console.log(error));
  }, []);

  function addToCart(item: Product) {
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
