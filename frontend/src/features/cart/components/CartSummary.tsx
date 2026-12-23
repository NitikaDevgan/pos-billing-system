import { formatCurrency } from '../cartState';

interface CartSummaryProps {
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  total: number;
  isEmpty: boolean;
  onPay: () => void;
}

export function CartSummary({ subtotal, gstRate, gstAmount, total, isEmpty, onPay }: CartSummaryProps) {
  return (
    <div className="cart-summary">
      <div className="total-row"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
      {gstRate > 0 && <div className="total-row"><span>GST ({gstRate}%)</span><strong>{formatCurrency(gstAmount)}</strong></div>}
      <div className="total-row total-row--grand"><span>Total</span><strong>{formatCurrency(total)}</strong></div>
      <button className="customer-button" type="button" onClick={() => window.alert('Customer details will be added in a future phase.')}>+ Add Customer</button>
      <button className="pay-button" type="button" disabled={isEmpty} onClick={onPay}>PAY {formatCurrency(total)}</button>
    </div>
  );
}
