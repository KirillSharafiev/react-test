import { Product } from '../product/types';

export interface CartItem extends Product {
  count: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}
