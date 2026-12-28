import './ProductList.css';
import Product from './Product';
import { Product as ProductType } from './types';

interface ProductListProps {
  items: ProductType[];
  addToCartHandler: (item: ProductType) => void;
}

export default function ProductList({ items, addToCartHandler }: ProductListProps) {
  return (
    <ul>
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
