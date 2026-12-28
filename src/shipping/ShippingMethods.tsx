import { Routes, Route, Link } from 'react-router';
import ShippingMethod from './ShippingMethod';
import { shippingMethods } from './shippingMethodData';
import type { ShippingMethod as ShippingMethodType } from '../types';
import './ShippingMethods.css';

interface ShippingMethodsProps {
  selectedShipping: ShippingMethodType | null;
  onSelect: (method: ShippingMethodType) => void;
}

function ShippingMethodList({
  selectedShipping,
  onSelect,
}: ShippingMethodsProps) {
  return (
    <div className='shipping-page'>
      <div className='shipping-header'>
        <p className='shipping-kicker'>Checkout</p>
        <h2>Shipping Methods</h2>
        <p className='shipping-subtitle'>
          Choose how quickly you want your order delivered.
        </p>
      </div>
      <ul className='shipping-list'>
        {shippingMethods.map((method) => {
          const isSelected = selectedShipping?.code === method.code;

          return (
            <li
              key={method.code}
              className={`shipping-card${isSelected ? ' is-selected' : ''}`}
            >
              <div className='shipping-card-body'>
                <span className='shipping-code'>{method.code}</span>
                <h3>
                  <Link to={`/shippingMethods/${method.code}`}>
                    {method.name}
                  </Link>
                </h3>
                <p>{method.description}</p>
              </div>
              <div className='shipping-card-footer'>
                <span className='shipping-price'>
                  ${method.price.toFixed(2)}
                </span>
                <button onClick={() => onSelect(method)}>
                  {isSelected ? 'Selected' : 'Select'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ShippingMethods({
  selectedShipping,
  onSelect,
}: ShippingMethodsProps) {
  return (
    <Routes>
      <Route
        index
        element={
          <ShippingMethodList
            selectedShipping={selectedShipping}
            onSelect={onSelect}
          />
        }
      />
      <Route
        path=':code'
        element={
          <ShippingMethod
            selectedShipping={selectedShipping}
            onSelect={onSelect}
          />
        }
      />
    </Routes>
  );
}
