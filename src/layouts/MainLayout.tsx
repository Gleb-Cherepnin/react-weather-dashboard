import { NavLink, Outlet } from 'react-router';
import { Header } from '../components/Header/Header';

export function MainLayout() {
  return (
    <>
      <Header />
      <nav className="navigation">
        <NavLink to="/">Characters</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}