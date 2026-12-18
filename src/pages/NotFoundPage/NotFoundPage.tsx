import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section>
      <h2>404 — Page Not Found</h2>
      <Link to="/">Return to characters</Link>
    </section>
  );
}