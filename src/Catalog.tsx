import { useEffect, useState } from 'react';
import './Catalog.css';
import ProductList from './ProductList';
import { Product } from './types';

interface CatalogProps {
  addToCartHandler: (item: Product) => void;
}

export default function Catalog({ addToCartHandler }: CatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('products.json')
      .then((response) => response.json() as Promise<Product[]>)
      .then((json) => {
        setProducts(json);
      })
      .catch((error: unknown) => console.log(error));
  }, []);

  return (
    <div className='catalog'>
      <h2>Wine Catalog</h2>
      <ProductList items={products} addToCartHandler={addToCartHandler} />
    </div>
  );
}
