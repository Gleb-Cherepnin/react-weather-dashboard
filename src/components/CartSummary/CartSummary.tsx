import { Link } from 'react-router';
import { selectItemCount, selectTotal } from '../../store/selectors';
import { useShopStore } from '../../store/useShopStore';
import styles from './CartSummary.module.css';

export function CartSummary() {
  const itemCount = useShopStore(selectItemCount);
  const total = useShopStore(selectTotal);

  return (
    <aside className={styles.summary} aria-label="Cart summary">
      <p className={styles.count}>{itemCount} items</p>
      <p className={styles.total}>${total.toFixed(2)}</p>
      <Link className={styles.link} to="/cart">
        Open cart
      </Link>
    </aside>
  );
}
