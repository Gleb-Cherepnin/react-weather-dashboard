import { Outlet } from 'react-router';
import { Header } from './Header.tsx';

export function Layout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
    </>
  );
}
