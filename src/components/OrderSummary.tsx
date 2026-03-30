import { formatCurrency } from '../lib/pricing';

interface OrderSummaryProps {
  subtotal: number;
  serviceCharge: number;
  total: number;
  disableCheckout: boolean;
  onCheckout: () => void;
}

export const OrderSummary = ({
  subtotal,
  serviceCharge,
  total,
  disableCheckout,
  onCheckout
}: OrderSummaryProps) => (
  // Totals are passed in from selectors so this component only renders checkout math.
  <section className="summary-card" aria-labelledby="summary-title">
    <div className="summary-header">
      <div>
        <p className="eyebrow">Checkout</p>
        <h3 id="summary-title">Order summary</h3>
      </div>
      <span className="summary-badge">+10% service</span>
    </div>

    <dl className="summary-lines">
      <div>
        <dt>Subtotal</dt>
        <dd>{formatCurrency(subtotal)}</dd>
      </div>
      <div>
        <dt>Service charge</dt>
        <dd>{formatCurrency(serviceCharge)}</dd>
      </div>
      <div className="summary-total">
        <dt>Total</dt>
        <dd>{formatCurrency(total)}</dd>
      </div>
    </dl>

    <button
      type="button"
      className="checkout-button"
      disabled={disableCheckout}
      onClick={onCheckout}
    >
      Complete checkout
    </button>
  </section>
);
