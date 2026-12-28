import { Routes, Route, Link } from 'react-router-dom';
import ShippingMethod from './ShippingMethod';
import { shippingMethods } from './shippingMethodData';
import { ShippingMethod as ShippingMethodType } from './types';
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
    <ul>
      {shippingMethods.map((method) => (
        <li key={method.code} className='shipping-option'>
          <Link to={`/shippingMethods/${method.code}`}>{method.name}</Link>
          <button onClick={() => onSelect(method)}>
            {selectedShipping?.code === method.code ? 'Selected' : 'Select'}
          </button>
        </li>
      ))}
    </ul>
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
