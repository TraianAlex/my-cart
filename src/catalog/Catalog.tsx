import { useEffect, useState } from 'react';
import './Catalog.css';
import ProductList from './ProductList';
import type { Product } from '../types';

interface CatalogProps {
  addToCartHandler: (item: Product) => void;
}

export default function Catalog({ addToCartHandler }: CatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/products.json')
      .then((response) => response.json() as Promise<Product[]>)
      .then((json) => {
        setProducts(json);
      })
      .catch((error: unknown) => console.log(error));
  }, []);

  return (
    <div className='catalog'>
      <div className='catalog-header'>
        <p className='catalog-kicker'>Shop</p>
        <h2>Wine Catalog</h2>
        <p className='catalog-subtitle'>
          Browse the cellar and add bottles to your cart.
        </p>
      </div>
      <ProductList items={products} addToCartHandler={addToCartHandler} />
    </div>
  );
}
