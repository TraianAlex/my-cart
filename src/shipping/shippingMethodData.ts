import type { ShippingMethod } from '../types';

export const shippingMethods: ShippingMethod[] = [
  {
    code: 'ECO',
    name: 'Economic delivery',
    description: 'You will receive the goods in 5-6 days',
    price: 3.0
  },
  {
    code: 'STD',
    name: 'Standard delivery',
    description: 'You will receive the goods in 3-4 days',
    price: 5.0
  },
  {
    code: 'EXP',
    name: 'Express delivery',
    description: 'You will receive the goods in 1 day',
    price: 8.0
  }
];
