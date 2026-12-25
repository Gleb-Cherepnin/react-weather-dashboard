import { useShopStore } from '../../store/useShopStore';
import styles from './CartItem.module.css';

interface CartItemProps {
  id: number;
}

export function CartItem({ id }: CartItemProps) {
  const product = useShopStore((state) => state.products.find((item) => item.id === id));
  const quantity = useShopStore((state) => state.items[id] ?? 0);
  const setQuantity = useShopStore((state) => state.setQuantity);
  const removeItem = useShopStore((state) => state.removeItem);

  if (!product) {
    return null;
  }

  return (
    <article className={styles.item}>
      <div className={styles.photo}>
        <img className={styles.image} src={product.image} alt={product.title} />
      </div>

      <div className={styles.info}>
        <h2 className={styles.title}>{product.title}</h2>

        <p className={styles.unitPrice}>${product.price.toFixed(2)} each</p>

        <button className={styles.remove} type="button" onClick={() => removeItem(id)}>
          Remove
        </button>
      </div>

      <div className={styles.quantity}>
        <button
          className={styles.step}
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQuantity(id, quantity - 1)}
        >
          −
        </button>

        <span className={styles.value}>{quantity}</span>

        <button
          className={styles.step}
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity(id, quantity + 1)}
        >
          +
        </button>
      </div>

      <p className={styles.total}>${(product.price * quantity).toFixed(2)}</p>
    </article>
  );
}
