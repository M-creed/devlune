import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { site } from '../config/site';
import { availableTools, categories, toolsInCategory } from '../data/tool-meta';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';
import { ToolSearch } from '../components/common/ToolSearch';
import { ToolCard } from '../components/common/ToolCard';
import { CategoryIcon } from '../components/common/CategoryIcon';
import { GitHubIcon } from '../components/common/GitHubIcon';

export function HomePage() {
  const { lang, t, categoryName, categoryDescription } = useI18n();
  useSeo({
    title: site.name,
    description: lang === 'en' ? site.description : t.home.intro,
    path: '/',
  });

  const popular = availableTools.filter((tool) => tool.popular).slice(0, 8);
  const total = availableTools.length;
  const localCount = availableTools.filter((tool) => tool.processing === 'local').length;

  return (
    <>
      <section className="hero-c">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <span className="cmd-pill" dir="ltr">
              <span className="p">❯</span> {t.home.heroCommand}
              <span className="ok">✓ {t.home.heroTools(total)}</span>
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
              {t.home.titleLine1}
              <span className="block text-brand">{t.home.titleLine2}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
              {t.home.intro}
            </p>
            <div className="mx-auto mt-6 max-w-xl">
              <ToolSearch size="lg" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link to="/tools" className="btn btn-primary">
                {t.home.exploreAll} <ArrowRight size={15} className="rtl-flip" />
              </Link>
              <a href={site.github} target="_blank" rel="noreferrer noopener" className="btn">
                <GitHubIcon size={15} /> {t.home.viewSource}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[0.7rem] text-muted">
              <span>
                <span className="text-ok">●</span> {t.counts.workingTools(total)}
              </span>
              <span>
                <span className="text-ok">●</span> {t.counts.runOffline(localCount)}
              </span>
              <span>
                <span className="text-ok">●</span> {t.home.mitLicensed}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="container-page strip-in">
          <span>
            <span className="ok">✓</span> {t.home.stripNoAccounts}
          </span>
          <span>
            <span className="ok">✓</span> {t.home.stripNoStored}
          </span>
          <span>
            <span className="ok">✓</span> {t.home.stripNoTrackers}
          </span>
          <span className="text-fg">{t.home.stripFavourites}</span>
          <span className="sm:ms-auto">v{site.version}</span>
        </div>
      </div>

      <section className="container-page py-10 sm:py-12">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="h-section">{t.home.popularTitle}</h2>
          <p className="text-[0.8rem] text-muted">{t.home.popularSub}</p>
          <Link to="/tools" className="ms-auto font-mono text-[0.72rem] text-brand hover:underline">
            {t.home.allToolsLink}
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      <section className="container-page pb-10 sm:pb-12">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="h-section">{t.home.browseTitle}</h2>
          <p className="text-[0.8rem] text-muted">{t.home.browseSub}</p>
          <Link
            to="/categories"
            className="ms-auto font-mono text-[0.72rem] text-brand hover:underline"
          >
            {t.home.allCategoriesLink}
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const count = toolsInCategory(category.id).filter(
              (tool) => tool.status === 'available',
            ).length;
            return (
              <Link key={category.id} to={`/tools?category=${category.id}`} className="card-c">
                <span className="ico">
                  <CategoryIcon category={category.id} size={14} />
                </span>
                <h3 className="name-mono">{categoryName(category)}</h3>
                <p className="text-[0.78rem] leading-relaxed text-muted">
                  {categoryDescription(category)}
                </p>
                <p className="status">{t.counts.toolsInCategory(count)}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="strip py-9">
        <div className="container-page">
          <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
            <h2 className="h-section">{t.home.whyTitle}</h2>
            <p className="text-[0.8rem] text-muted">{t.home.whySub}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.reasons.map((reason) => (
              <div key={reason.title} className="card-c">
                <h3 className="name-mono">{reason.title}</h3>
                <p className="text-[0.78rem] leading-relaxed text-muted">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="card-c cta-card">
          <div>
            <h2 className="h-section">{t.home.ctaTitle}</h2>
            <p className="mt-1 text-[0.82rem] text-muted">{t.home.ctaBody}</p>
          </div>
          <a
            href={site.githubIssues}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary shrink-0"
          >
            <MessageSquare size={15} /> {t.home.ctaButton}
          </a>
        </div>
      </section>
    </>
  );
}
