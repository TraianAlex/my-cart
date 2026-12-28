import { Link, useParams } from 'react-router';
import { shippingMethods } from './shippingMethodData';
import type { ShippingMethod as ShippingMethodType } from '../types';
import './ShippingMethods.css';

interface ShippingMethodProps {
  selectedShipping: ShippingMethodType | null;
  onSelect: (method: ShippingMethodType) => void;
}

export default function ShippingMethod({
  selectedShipping,
  onSelect,
}: ShippingMethodProps) {
  const { code } = useParams<{ code: string }>();
  const shippingMethod = shippingMethods.find((sm) => sm.code === code);

  if (!shippingMethod) {
    return (
      <div className='shipping-page'>
        <div className='shipping-header'>
          <p className='shipping-kicker'>Checkout</p>
          <h2>Shipping method not found</h2>
          <p className='shipping-subtitle'>
            That delivery option is not available.
          </p>
        </div>
        <Link className='shipping-back' to='/shippingMethods'>
          Back to shipping methods
        </Link>
      </div>
    );
  }

  const isSelected = selectedShipping?.code === shippingMethod.code;

  return (
    <div className='shipping-page'>
      <div className='shipping-header'>
        <p className='shipping-kicker'>Checkout</p>
        <h2>{shippingMethod.name}</h2>
        <p className='shipping-subtitle'>{shippingMethod.description}</p>
      </div>
      <div className={`shipping-detail${isSelected ? ' is-selected' : ''}`}>
        <span className='shipping-code'>{shippingMethod.code}</span>
        <p className='shipping-detail-price'>
          ${shippingMethod.price.toFixed(2)}
        </p>
        <button onClick={() => onSelect(shippingMethod)}>
          {isSelected ? 'Selected' : 'Select'}
        </button>
      </div>
      <Link className='shipping-back' to='/shippingMethods'>
        Back to shipping methods
      </Link>
    </div>
  );
}
