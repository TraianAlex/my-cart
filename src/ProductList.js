import './ProductList.css';
import Product from './Product';

export default function ProductList({ items, addToCartHandler }) {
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
