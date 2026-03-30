import reducer, { addToCart, checkout } from './cartSlice';

import type { MenuProduct } from '../../types';

const latte: MenuProduct = {
  id: 'latte',
  name: 'Latte',
  price: 4.5,
  category: 'Drink',
  description: 'Steamed milk and mellow espresso.'
};

const croissant: MenuProduct = {
  id: 'croissant',
  name: 'Butter Croissant',
  price: 3.8,
  category: 'Pastry',
  description: 'Flaky and buttery.'
};

describe('cartSlice', () => {
  it('merges the same drink size and keeps different sizes separate', () => {
    let state = reducer(undefined, addToCart({ product: latte, size: 'Medium' }));
    state = reducer(state, addToCart({ product: latte, size: 'Medium' }));
    state = reducer(state, addToCart({ product: latte, size: 'Large' }));

    expect(state.items).toHaveLength(2);
    expect(state.items.find((item) => item.id === 'latte-medium')?.quantity).toBe(2);
    expect(state.items.find((item) => item.id === 'latte-medium')?.unitPrice).toBe(5.25);
    expect(state.items.find((item) => item.id === 'latte-large')?.quantity).toBe(1);
    expect(state.items.find((item) => item.id === 'latte-large')?.unitPrice).toBe(6);
  });

  it('generates a receipt with a service charge and clears the cart', () => {
    let state = reducer(undefined, addToCart({ product: latte, size: 'Small' }));
    state = reducer(state, addToCart({ product: croissant, size: null }));
    state = reducer(state, checkout());

    expect(state.items).toHaveLength(0);
    expect(state.receipt?.subtotal).toBe(8.3);
    expect(state.receipt?.serviceCharge).toBe(0.83);
    expect(state.receipt?.total).toBe(9.13);
    expect(state.receipt?.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });
});
