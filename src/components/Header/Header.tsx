import { Link, NavLink } from 'react-router';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/">
          Mini-shop
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <NavLink className={styles.link} to="/">
            Catalog
          </NavLink>

          <NavLink className={styles.link} to="/cart">
            Cart
          </NavLink>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
