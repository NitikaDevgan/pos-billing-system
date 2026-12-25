import { useCallback, useEffect, useState } from 'react';
import { Button } from '../../../components/Button/Button';
import { Modal } from '../../../components/Modal/Modal';
import { getErrorMessage } from '../../../services/apiClient';
import { formatCurrency } from '../../cart/cartState';
import { Receipt } from '../../printing/components/Receipt';
import { ReceiptPrintArea, receiptPrinter } from '../../printing/receiptPrinter';
import { settingsApi } from '../../settings/settingsApi';
import { orderApi } from '../orderApi';
import { paymentMethodLabels, type Order } from '../types';

const PAGE_SIZE = 50;

const formatBillTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

const summariseItems = (order: Order) => order.items.map((item) => `${item.quantity}× ${item.name}`).join(', ');

export function OrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string>();
  const [gstin, setGstin] = useState('');
  const [viewing, setViewing] = useState<Order>();

  const loadPage = useCallback(async (before?: number) => {
    const page = await orderApi.list({ limit: PAGE_SIZE, before });
    setOrders((current) => (before ? [...current, ...page] : page));
    setHasMore(page.length === PAGE_SIZE);
  }, []);

  useEffect(() => {
    Promise.all([loadPage(), settingsApi.get().then((settings) => setGstin(settings.gstin))])
      .catch((loadError) => setError(getErrorMessage(loadError)))
      .finally(() => setIsLoading(false));
  }, [loadPage]);

  const handleLoadMore = async () => {
    const oldest = orders[orders.length - 1];
    if (!oldest) return;
    setIsLoadingMore(true);
    setError(undefined);
    try {
      await loadPage(oldest.billNumber);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handlePrint = async () => {
    if (!viewing) return;
    try {
      await receiptPrinter.print(viewing);
    } catch (printError) {
      setError(`Couldn't print the bill: ${getErrorMessage(printError)}`);
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-page__heading">
        <h1>Order history</h1>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {isLoading ? <p>Loading bills…</p> : orders.length === 0 ? (
        <div className="admin-empty">
          <h2>No bills yet</h2>
          <p>Bills show up here as soon as a payment is taken at the counter.</p>
        </div>
      ) : (
        <>
          <table className="admin-table order-history">
            <thead>
              <tr>
                <th scope="col">Bill</th>
                <th scope="col">Date &amp; time</th>
                <th scope="col">Items</th>
                <th scope="col">Paid by</th>
                <th scope="col" className="order-history__amount">Total</th>
                <th scope="col"><span className="visually-hidden">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-history__bill">#{order.billNumber}</td>
                  <td className="order-history__time">{formatBillTime(order.createdAt)}</td>
                  <td className="order-history__items" title={summariseItems(order)}>{summariseItems(order)}</td>
                  <td>{paymentMethodLabels[order.paymentMethod]}</td>
                  <td className="order-history__amount">{formatCurrency(Number(order.total))}</td>
                  <td className="admin-table__actions">
                    <Button variant="secondary" onClick={() => setViewing(order)} aria-label={`View bill #${order.billNumber}`}>View bill</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {hasMore && (
            <div className="order-history__more">
              <Button variant="secondary" disabled={isLoadingMore} onClick={handleLoadMore}>
                {isLoadingMore ? 'Loading…' : 'Load older bills'}
              </Button>
            </div>
          )}
        </>
      )}
      <Modal isOpen={Boolean(viewing)} title={viewing ? `Bill #${viewing.billNumber}` : 'Bill'} onClose={() => setViewing(undefined)}>
        {viewing && (
          <div className="payment">
            <div className="payment__receipt-preview"><Receipt order={viewing} gstin={gstin} /></div>
            <div className="admin-form__actions">
              <Button variant="secondary" onClick={() => setViewing(undefined)}>Close</Button>
              <Button autoFocus onClick={handlePrint}>🖨 Print bill</Button>
            </div>
            <ReceiptPrintArea order={viewing} gstin={gstin} />
          </div>
        )}
      </Modal>
    </section>
  );
}
