import type { MenuProduct } from '../types';

const normalize = (value: string): string => value.trim().toLowerCase();

export const fuzzyMatch = (haystack: string, needle: string): boolean => {
  const target = normalize(haystack);
  const query = normalize(needle);

  if (!query) {
    return true;
  }

  if (target.includes(query)) {
    return true;
  }

  // Fall back to a simple subsequence match so queries like "ltt" still find "Latte".
  const compressedQuery = query.replace(/\s+/g, '');
  let targetIndex = 0;

  for (const character of compressedQuery) {
    targetIndex = target.indexOf(character, targetIndex);

    if (targetIndex === -1) {
      return false;
    }

    targetIndex += 1;
  }

  return true;
};

export const productMatchesQuery = (
  product: MenuProduct,
  query: string
): boolean => {
  // Search spans all required visible fields so users can search by label or price.
  const searchableFields = [
    product.name,
    product.category,
    product.price.toString(),
    product.price.toFixed(2),
    `${product.name} ${product.category} ${product.price.toFixed(2)}`
  ];

  return searchableFields.some((field) => fuzzyMatch(field, query));
};
