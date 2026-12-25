import { useEffect } from 'react';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { StatusMessage } from '../../components/StatusMessage/StatusMessage';
import { useShopStore } from '../../store/useShopStore';
import styles from './CatalogPage.module.css';

export function CatalogPage() {
  const products = useShopStore((state) => state.products);
  const isLoading = useShopStore((state) => state.isLoading);
  const error = useShopStore((state) => state.error);
  const fetchProducts = useShopStore((state) => state.fetchProducts);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  if (isLoading) {
    return <StatusMessage title="Loading products" />;
  }

  if (error) {
    return <StatusMessage title="Could not load products" text={error} />;
  }

  return (
    <section>
      <h1 className={styles.title}>
        Everything in <span className={styles.name}>Mini-shop</span>
      </h1>

      <ul className={styles.list}>
        {products.map((product) => (
          <li className={styles.item} key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
