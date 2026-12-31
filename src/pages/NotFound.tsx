import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">The page you asked for does not exist.</p>
      <Link to="/" className="btn btn-primary mt-8">Back to home</Link>
    </div>
  );
}
