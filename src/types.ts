export interface Product {
  code: string;
  name: string;
  description: string;
  price: number;
  selected: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShippingMethod {
  code: string;
  name: string;
  description: string;
  price: number;
}
