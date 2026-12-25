import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="/">
          Mini-shop
        </a>
        <nav className={styles.nav} aria-label="Main">
          <a className={styles.link} href="/" aria-current="page">
            Catalog
          </a>
          <a className={styles.link} href="/cart">
            Cart
          </a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
