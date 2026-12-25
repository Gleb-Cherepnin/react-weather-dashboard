import { Outlet } from 'react-router';
import { CartSummary } from '../CartSummary/CartSummary';
import { Footer } from '../Footer/Footer';
import { Header } from '../Header/Header';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <CartSummary />
      <Footer />
    </div>
  );
}
