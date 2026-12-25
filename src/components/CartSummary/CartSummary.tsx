import styles from './CartSummary.module.css';

export function CartSummary() {
  return (
    <aside className={styles.summary} aria-label="Cart summary">
      <p className={styles.count}>4 items</p>
      <p className={styles.total}>$439.80</p>
      <a className={styles.link} href="#cart">
        Open cart
      </a>
    </aside>
  );
}
