import { CartItem } from '../../components/CartItem/CartItem';
import styles from './CartPage.module.css';

export function CartPage() {
  return (
    <section>
      <h1 className={styles.title}>Your cart</h1>
      <div className={styles.columns}>
        <ul className={styles.list}>
          <li>
            <CartItem />
          </li>
          <li>
            <CartItem />
          </li>
        </ul>
        <div className={styles.receipt}>
          <h2 className={styles.receiptTitle}>Order total</h2>
          <dl className={styles.rows}>
            <div className={styles.row}>
              <dt>Items</dt>
              <dd>4</dd>
            </div>
            <div className={styles.rowTotal}>
              <dt>Total</dt>
              <dd>$439.80</dd>
            </div>
          </dl>
          <a className={styles.back} href="/">
            Continue shopping
          </a>
        </div>
      </div>
    </section>
  );
}
