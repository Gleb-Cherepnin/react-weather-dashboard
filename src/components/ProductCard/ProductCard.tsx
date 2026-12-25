import type { Product } from '../../types/product';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <img className={styles.image} src={product.image} alt={product.title} />
        <p className={styles.price}>${product.price.toFixed(2)}</p>
      </div>
      <h2 className={styles.title}>{product.title}</h2>
      <p className={styles.category}>{product.category}</p>
      <button className={styles.button} type="button">
        Add to cart
      </button>
    </article>
  );
}
