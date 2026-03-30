import { fuzzyMatch, productMatchesQuery } from './fuzzySearch';

describe('fuzzy search helpers', () => {
  it('matches case-insensitive subsequences', () => {
    expect(fuzzyMatch('Butter Croissant', 'btr crs')).toBe(true);
    expect(fuzzyMatch('Masala Chai', 'chai')).toBe(true);
    expect(fuzzyMatch('Espresso', 'tea')).toBe(false);
  });

  it('searches name, category, and price fields', () => {
    const latte = {
      id: 'latte',
      name: 'Latte',
      price: 4.5,
      category: 'Drink',
      description: 'Steamed milk and espresso.'
    } as const;

    expect(productMatchesQuery(latte, 'drink')).toBe(true);
    expect(productMatchesQuery(latte, '4.50')).toBe(true);
    expect(productMatchesQuery(latte, 'croissant')).toBe(false);
  });
});
