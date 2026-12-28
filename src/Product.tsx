import { Product as ProductType } from './types';

interface ProductProps {
  item: ProductType;
  addToCartHandler: (item: ProductType) => void;
}

export default function Product({ item, addToCartHandler }: ProductProps) {
  return (
    <li>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p>Price: {item.price}</p>
      <button onClick={() => addToCartHandler(item)}>Add to cart</button>
      <hr />
    </li>
  );
}
