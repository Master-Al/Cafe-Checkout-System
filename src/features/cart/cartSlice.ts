import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import {
  calculateServiceCharge,
  calculateSubtotal,
  calculateTotal,
  getSizedPrice
} from '../../lib/pricing';
import type { RootState } from '../../app/store';
import type { CartItem, DrinkSize, MenuProduct, Receipt } from '../../types';

interface CartState {
  items: CartItem[];
  receipt: Receipt | null;
}

interface AddToCartPayload {
  product: MenuProduct;
  size: DrinkSize | null;
}

const initialState: CartState = {
  items: [],
  receipt: null
};

// Size becomes part of the identity so "Latte / Small" and "Latte / Large" are distinct rows.
const buildCartItemId = (productId: string, size: DrinkSize | null): string =>
  size === null ? productId : `${productId}-${size.toLowerCase()}`;

const createReceipt = (items: CartItem[]): Receipt => {
  const subtotal = calculateSubtotal(items);
  const serviceCharge = calculateServiceCharge(subtotal);

  return {
    id: `receipt-${Date.now()}`,
    timestamp: new Date().toISOString(),
    items: items.map((item) => ({ ...item })),
    subtotal,
    serviceCharge,
    total: calculateTotal(subtotal)
  };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { product, size } = action.payload;
      // Drinks default to Small if no explicit size is passed from the UI.
      const normalizedSize = product.category === 'Drink' ? size ?? 'Small' : null;
      const itemId = buildCartItemId(product.id, normalizedSize);
      const existingItem = state.items.find((item) => item.id === itemId);

      if (existingItem) {
        // Matching items collapse into one row and simply increase quantity.
        existingItem.quantity += 1;
        return;
      }

      state.items.push({
        id: itemId,
        productId: product.id,
        name: product.name,
        category: product.category,
        size: normalizedSize,
        unitPrice: getSizedPrice(product.price, product.category, normalizedSize),
        quantity: 1
      });
    },
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((entry) => entry.id === action.payload);

      if (item) {
        item.quantity += 1;
      }
    },
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((entry) => entry.id === action.payload);

      if (!item) {
        return;
      }

      if (item.quantity === 1) {
        // Dropping below one item removes the row entirely.
        state.items = state.items.filter((entry) => entry.id !== action.payload);
        return;
      }

      item.quantity -= 1;
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    checkout: (state) => {
      if (state.items.length === 0) {
        return;
      }

      // Receipt is generated before clearing so the completed order remains visible.
      state.receipt = createReceipt(state.items);
      state.items = [];
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const {
  addToCart,
  checkout,
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart
} = cartSlice.actions;

export const selectCartState = (state: RootState): CartState => state.cart;

export const selectCartItems = createSelector(
  [selectCartState],
  (cartState) => cartState.items
);

export const selectReceipt = createSelector(
  [selectCartState],
  (cartState) => cartState.receipt
);

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  calculateSubtotal(items)
);

export const selectCartServiceCharge = createSelector(
  [selectCartSubtotal],
  (subtotal) => calculateServiceCharge(subtotal)
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal],
  (subtotal) => calculateTotal(subtotal)
);

export default cartSlice.reducer;
