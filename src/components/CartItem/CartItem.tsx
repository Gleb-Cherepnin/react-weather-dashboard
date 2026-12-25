import styles from './CartItem.module.css';

export function CartItem() {
  return (
    <article className={styles.item}>
      <div className={styles.photo}>
        <img className={styles.image} src="https://placehold.co/300x300" alt="Product title" />
      </div>
      <div className={styles.info}>
        <h2 className={styles.title}>Product title</h2>
        <p className={styles.unitPrice}>$109.95 each</p>
        <button className={styles.remove} type="button">
          Remove
        </button>
      </div>
      <div className={styles.quantity}>
        <button className={styles.step} type="button" aria-label="Decrease quantity">
          −
        </button>
        <span className={styles.value}>2</span>
        <button className={styles.step} type="button" aria-label="Increase quantity">
          +
        </button>
      </div>
      <p className={styles.total}>$219.90</p>
    </article>
  );
}
