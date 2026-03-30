import type { CartItem, DrinkSize, ProductCategory } from '../types';

export const DRINK_SIZES: DrinkSize[] = ['Small', 'Medium', 'Large'];

export const SERVICE_CHARGE_RATE = 0.1;

// Drinks get a size upcharge while pastries keep their base price.
const DRINK_SIZE_UPCHARGE: Record<DrinkSize, number> = {
  Small: 0,
  Medium: 0.75,
  Large: 1.5
};

// Currency helpers keep totals consistent between reducers, selectors, and UI output.
export const roundCurrency = (amount: number): number =>
  Math.round(amount * 100) / 100;

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);

export const formatReceiptTimestamp = (timestamp: string): string =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(timestamp));

export const getSizedPrice = (
  basePrice: number,
  category: ProductCategory,
  size: DrinkSize | null
): number => {
  // Non-drink items ignore size selection completely.
  if (category !== 'Drink' || size === null) {
    return roundCurrency(basePrice);
  }

  return roundCurrency(basePrice + DRINK_SIZE_UPCHARGE[size]);
};

export const calculateSubtotal = (items: CartItem[]): number =>
  roundCurrency(
    items.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
  );

export const calculateServiceCharge = (subtotal: number): number =>
  roundCurrency(subtotal * SERVICE_CHARGE_RATE);

export const calculateTotal = (subtotal: number): number =>
  roundCurrency(subtotal + calculateServiceCharge(subtotal));
