import './ProductList.css';
import Product from './Product';
import type { Product as ProductType } from '../types';

interface ProductListProps {
  items: ProductType[];
  addToCartHandler: (item: ProductType) => void;
}

export default function ProductList({
  items,
  addToCartHandler,
}: ProductListProps) {
  return (
    <ul className='product-list'>
      {items.map((item) => (
        <Product
          key={item.code}
          item={item}
          addToCartHandler={addToCartHandler}
        />
      ))}
    </ul>
  );
}
