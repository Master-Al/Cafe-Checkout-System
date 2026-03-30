import { useState } from 'react';

import { DRINK_SIZES, formatCurrency, getSizedPrice } from '../lib/pricing';
import type { DrinkSize, MenuProduct } from '../types';

interface ProductCardProps {
  product: MenuProduct;
  onAddToCart: (product: MenuProduct, size: DrinkSize | null) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  // Drinks expose size selection locally; pastries skip this branch.
  const [selectedSize, setSelectedSize] = useState<DrinkSize>('Small');

  const activeSize = product.category === 'Drink' ? selectedSize : null;
  const displayPrice = getSizedPrice(product.price, product.category, activeSize);

  return (
    <article className="product-card" aria-label={`${product.name} menu item`}>
      <div className="product-card-header">
        <div>
          <p className="eyebrow">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <span className="price-pill">{formatCurrency(displayPrice)}</span>
      </div>

      <p className="product-description">{product.description}</p>

      {product.category === 'Drink' ? (
        <div className="size-picker" aria-label={`${product.name} sizes`}>
          {DRINK_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={size === selectedSize ? 'size-chip active' : 'size-chip'}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
      ) : (
        <p className="note">Pastries keep a single baked-to-perfection size.</p>
      )}

      <button
        type="button"
        className="primary-button"
        onClick={() => onAddToCart(product, activeSize)}
      >
        Add to order
      </button>
    </article>
  );
};
