import type { ReactNode } from 'react';
import { CartSummary } from '../CartSummary/CartSummary';
import { Footer } from '../Footer/Footer';
import { Header } from '../Header/Header';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>{children}</main>
      <CartSummary />
      <Footer />
    </div>
  );
}
