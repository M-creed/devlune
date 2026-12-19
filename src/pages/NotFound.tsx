import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '../lib/seo';

export function NotFoundPage() {
  useSeo({
    title: 'Page not found',
    description: 'The page you were looking for does not exist on DevLune.',
    path: '/404',
    noindex: true,
  });

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">This page does not exist</h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The link may be out of date. The tools directory has everything that is available right now.
      </p>
      <div className="mt-6 flex gap-2">
        <Link to="/tools" className="btn btn-primary">
          Browse tools
        </Link>
        <Link to="/" className="btn">
          <ArrowLeft size={15} /> Home
        </Link>
      </div>
    </div>
  );
}
