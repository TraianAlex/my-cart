import { useParams } from 'react-router-dom';
import { shippingMethods } from './shippingMethodData';
import { ShippingMethod as ShippingMethodType } from './types';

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
      <div>
        <h2>Shipping method not found</h2>
      </div>
    );
  }

  return (
    <div>
      <h2>{shippingMethod.name}</h2>
      <p>{shippingMethod.description}</p>
      <p>Price: {shippingMethod.price}</p>
      <button onClick={() => onSelect(shippingMethod)}>
        {selectedShipping?.code === shippingMethod.code ? 'Selected' : 'Select'}
      </button>
    </div>
  );
}
