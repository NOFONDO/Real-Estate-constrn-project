import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="section text-center pt-40">
        <p className="eyebrow mb-4">404</p>
        <h1 className="font-display text-4xl text-stone-900 mb-4">Page not found</h1>
        <p className="text-stone-500 mb-8">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn-primary inline-flex">Back to Home</Link>
      </section>
    </>
  );
}
