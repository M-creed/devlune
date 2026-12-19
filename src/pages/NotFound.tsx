import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';

export function NotFoundPage() {
  const { t } = useI18n();
  useSeo({
    title: t.notFound.seoTitle,
    description: t.notFound.seoDescription,
    path: '/404',
    noindex: true,
  });

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{t.notFound.title}</h1>
      <p className="mt-2 max-w-md text-sm text-muted">{t.notFound.body}</p>
      <div className="mt-6 flex gap-2">
        <Link to="/tools" className="btn btn-primary">
          {t.notFound.browseTools}
        </Link>
        <Link to="/" className="btn">
          <ArrowLeft size={15} className="rtl-flip" /> {t.notFound.home}
        </Link>
      </div>
    </div>
  );
}
