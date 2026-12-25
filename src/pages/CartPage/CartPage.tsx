import { Link } from 'react-router';
import { useShallow } from 'zustand/react/shallow';
import { CartItem } from '../../components/CartItem/CartItem';
import { StatusMessage } from '../../components/StatusMessage/StatusMessage';
import { selectCartIds } from '../../store/selectors';
import { useShopStore } from '../../store/useShopStore';
import styles from './CartPage.module.css';
import { OrderTotal } from './OrderTotal';

export function CartPage() {
  const ids = useShopStore(useShallow(selectCartIds));
  const isLoading = useShopStore((state) => state.isLoading);
  const error = useShopStore((state) => state.error);

  if (isLoading) {
    return <StatusMessage title="Loading products" />;
  }

  if (error) {
    return <StatusMessage title="Could not load products" text={error} />;
  }

  if (ids.length === 0) {
    return (
      <StatusMessage title="Your cart is empty" text="Add some products to your cart.">
        <Link to="/">Go to catalog</Link>
      </StatusMessage>
    );
  }

  return (
    <section>
      <h1 className={styles.title}>Your cart</h1>
      <div className={styles.columns}>
        <ul className={styles.list}>
          {ids.map((id) => (
            <li key={id}>
              <CartItem id={id} />
            </li>
          ))}
        </ul>
        <OrderTotal />
      </div>
    </section>
  );
}
