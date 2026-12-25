import { Link } from 'react-router';
import { selectItemCount, selectTotal } from '../../store/selectors';
import { useShopStore } from '../../store/useShopStore';
import styles from './CartPage.module.css';

export function OrderTotal() {
  const itemCount = useShopStore(selectItemCount);
  const total = useShopStore(selectTotal);

  return (
    <div className={styles.receipt}>
      <h2 className={styles.receiptTitle}>Order total</h2>
      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Items</dt>
          <dd>{itemCount}</dd>
        </div>
        <div className={styles.rowTotal}>
          <dt>Total</dt>
          <dd>${total.toFixed(2)}</dd>
        </div>
      </dl>
      <Link className={styles.back} to="/">
        Continue shopping
      </Link>
    </div>
  );
}
