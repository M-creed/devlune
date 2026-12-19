import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { site } from '../config/site';
import { availableTools, categories, toolsInCategory } from '../data/tool-meta';
import { useSeo } from '../lib/seo';
import { ToolSearch } from '../components/common/ToolSearch';
import { ToolCard } from '../components/common/ToolCard';
import { CategoryIcon } from '../components/common/CategoryIcon';
import { GitHubIcon } from '../components/common/GitHubIcon';

const reasons = [
  { title: 'Free, no limits', body: 'No trial, no card, no usage cap and no premium tier.' },
  {
    title: 'Local by default',
    body: 'Most tools never leave your browser. The five network tools use one endpoint and store nothing.',
  },
  { title: 'No account', body: 'Favourites and recents live in your own browser storage.' },
  { title: 'Open source', body: 'MIT licensed, so you can read exactly what runs.' },
];

export function HomePage() {
  useSeo({ title: site.name, description: site.description, path: '/' });

  const popular = availableTools.filter((tool) => tool.popular).slice(0, 8);
  const total = availableTools.length;
  const localCount = availableTools.filter((tool) => tool.processing === 'local').length;

  return (
    <>
      <section className="hero-c">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <span className="cmd-pill">
              <span className="p">❯</span> devlune tools --list
              <span className="ok">✓ {total} tools</span>
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
              Everything developers need.
              <span className="block text-brand">One place.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
              A free toolkit for everyday work: format JSON, encode strings, generate IDs, test
              regex, decode tokens, resolve DNS. Fast, quiet, and almost entirely in your browser.
            </p>
            <div className="mx-auto mt-6 max-w-xl">
              <ToolSearch size="lg" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link to="/tools" className="btn btn-primary">
                Explore all tools <ArrowRight size={15} />
              </Link>
              <a href={site.github} target="_blank" rel="noreferrer noopener" className="btn">
                <GitHubIcon size={15} /> View source
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[0.7rem] text-muted">
              <span>
                <span className="text-ok">●</span> {total} working tools
              </span>
              <span>
                <span className="text-ok">●</span> {localCount} run fully offline
              </span>
              <span>
                <span className="text-ok">●</span> MIT licensed
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="container-page strip-in">
          <span>
            <span className="ok">✓</span> no accounts
          </span>
          <span>
            <span className="ok">✓</span> no stored queries
          </span>
          <span>
            <span className="ok">✓</span> no trackers
          </span>
          <span className="text-fg">favourites &amp; recents stay in your browser</span>
          <span className="sm:ml-auto">v{site.version}</span>
        </div>
      </div>

      <section className="container-page py-10 sm:py-12">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-[1.05rem] font-semibold tracking-tight">Popular tools</h2>
          <p className="text-[0.8rem] text-muted">The ones developers reach for most often.</p>
          <Link to="/tools" className="ml-auto font-mono text-[0.72rem] text-brand hover:underline">
            All tools →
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
          <h2 className="text-[1.05rem] font-semibold tracking-tight">Browse by category</h2>
          <p className="text-[0.8rem] text-muted">Eight focused groups.</p>
          <Link
            to="/categories"
            className="ml-auto font-mono text-[0.72rem] text-brand hover:underline"
          >
            All categories →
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
                <h3 className="name-mono">{category.name}</h3>
                <p className="text-[0.78rem] leading-relaxed text-muted">{category.description}</p>
                <p className="status">
                  {count} {count === 1 ? 'tool' : 'tools'}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="strip py-9">
        <div className="container-page">
          <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
            <h2 className="text-[1.05rem] font-semibold tracking-tight">Why DevLune?</h2>
            <p className="text-[0.8rem] text-muted">
              Most tools ask you to paste data into someone else's server.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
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
            <h2 className="text-[1rem] font-semibold">Missing a tool you use every day?</h2>
            <p className="mt-1 text-[0.82rem] text-muted">
              DevLune is open source. Open an issue with the tool you need and it can be considered
              for the next release.
            </p>
          </div>
          <a
            href={site.githubIssues}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary shrink-0"
          >
            <MessageSquare size={15} /> Suggest a tool
          </a>
        </div>
      </section>
    </>
  );
}
