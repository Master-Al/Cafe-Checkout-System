import { formatCurrency, formatReceiptTimestamp } from '../lib/pricing';
import type { Receipt } from '../types';

interface ReceiptPanelProps {
  receipt: Receipt | null;
}

export const ReceiptPanel = ({ receipt }: ReceiptPanelProps) => {
  if (receipt === null) {
    return (
      <section className="panel receipt-panel empty" aria-labelledby="receipt-title">
        <h2 id="receipt-title">Latest receipt</h2>
        <p>
          Complete a checkout to generate a receipt with a timestamp and itemized
          totals.
        </p>
      </section>
    );
  }

  // Render the last completed checkout as an immutable snapshot.
  return (
    <section className="panel receipt-panel" aria-labelledby="receipt-title">
      <div className="receipt-header">
        <div>
          <p className="eyebrow">Receipt saved</p>
          <h2 id="receipt-title">Latest receipt</h2>
        </div>
        <span className="receipt-stamp">{formatReceiptTimestamp(receipt.timestamp)}</span>
      </div>

      <div className="receipt-list">
        {receipt.items.map((item) => (
          <div key={item.id} className="receipt-line">
            <span>
              {item.name}
              {item.size ? ` (${item.size})` : ''} x {item.quantity}
            </span>
            <span>{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="receipt-totals">
        <div className="receipt-line">
          <span>Subtotal</span>
          <span>{formatCurrency(receipt.subtotal)}</span>
        </div>
        <div className="receipt-line">
          <span>Service charge</span>
          <span>{formatCurrency(receipt.serviceCharge)}</span>
        </div>
        <div className="receipt-line total">
          <span>Total</span>
          <span>{formatCurrency(receipt.total)}</span>
        </div>
      </div>
    </section>
  );
};
