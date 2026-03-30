export type ProductCategory = 'Drink' | 'Pastry';

export type DrinkSize = 'Small' | 'Medium' | 'Large';

export type SortOption = 'name' | 'price' | 'category';

// Normalized menu shape used across the UI and Redux slices.
export interface MenuProduct {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
}

// Cart entries are keyed by product + size so large and small drinks remain separate.
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  category: ProductCategory;
  size: DrinkSize | null;
  unitPrice: number;
  quantity: number;
}

// A receipt captures the completed order snapshot before the cart is cleared.
export interface Receipt {
  id: string;
  timestamp: string;
  items: CartItem[];
  subtotal: number;
  serviceCharge: number;
  total: number;
}
