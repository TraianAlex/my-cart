import './Product.css';
import type { Product as ProductType } from '../types';

interface ProductProps {
  item: ProductType;
  addToCartHandler: (item: ProductType) => void;
}

export default function Product({ item, addToCartHandler }: ProductProps) {
  return (
    <li className='product-card'>
      <div className='product-card-body'>
        <span className='product-code'>{item.code}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <div className='product-card-footer'>
        <span className='product-price'>${item.price.toFixed(2)}</span>
        <button onClick={() => addToCartHandler(item)}>Add to cart</button>
      </div>
    </li>
  );
}
