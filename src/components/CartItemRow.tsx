import { formatCurrency } from '../lib/pricing';
import type { CartItem } from '../types';

interface CartItemRowProps {
  item: CartItem;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

export const CartItemRow = ({
  item,
  onIncrease,
  onDecrease,
  onRemove
}: CartItemRowProps) => (
  <article className="cart-item">
    <div className="cart-item-copy">
      <div>
        <h3>{item.name}</h3>
        <p className="cart-meta">
          {item.category}
          {item.size ? ` • ${item.size}` : ''}
        </p>
      </div>
      <span className="cart-line-total">
        {formatCurrency(item.unitPrice * item.quantity)}
      </span>
    </div>

    <div className="cart-actions">
      <div className="quantity-stepper" aria-label={`${item.name} quantity`}>
        <button
          type="button"
          className="ghost-button"
          onClick={() => onDecrease(item.id)}
          aria-label={`Decrease ${item.name}`}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          className="ghost-button"
          onClick={() => onIncrease(item.id)}
          aria-label={`Increase ${item.name}`}
        >
          +
        </button>
      </div>

      <button
        type="button"
        className="text-button"
        onClick={() => onRemove(item.id)}
      >
        Remove
      </button>
    </div>
  </article>
);
