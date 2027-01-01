import { Link } from 'react-router';

export function Header() {
  return (
    <header className="header">
      <h1 className="header__title">
        <Link to="/">GitHub Explorer</Link>
      </h1>
    </header>
  );
}
