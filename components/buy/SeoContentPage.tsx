import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  ChefHat,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Gauge,
  MessageCircle,
  Package,
  Recycle,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import type { BuyContentCategory, BuyContentPage } from '@/lib/buy-content-pages';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyBreadcrumbJsonLd, buildBuyFaqJsonLd } from '@/lib/buy-seo';

const BASE_URL = process.env.BASE_URL || 'https://www.apexwhips.co.uk';
const LAST_REVIEWED = '27 August 2026';

const categoryIcons: Record<BuyContentCategory, LucideIcon> = {
  product: Package,
  comparison: Scale,
  equipment: Gauge,
  guide: BookOpen,
  recipe: ChefHat,
  sustainability: Recycle,
  business: BriefcaseBusiness,
  safety: ShieldAlert,
};

const categoryLabels: Record<BuyContentCategory, string> = {
  product: 'Product guide',
  comparison: 'Comparison guide',
  equipment: 'Equipment guide',
  guide: 'Culinary guide',
  recipe: 'Recipe guide',
  sustainability: 'Sustainability guide',
  business: 'Business guide',
  safety: 'Safety and legal guide',
};

function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function SeoContentPage({ page }: { page: BuyContentPage }) {
  const CategoryIcon = categoryIcons[page.category];
  const isSafetyPage = page.category === 'safety';
  const faqJsonLd = buildBuyFaqJsonLd(page.faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: page.heading.replace(/&/g, 'and'), path: `/buy/${page.slug}` },
  ]);
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': isSafetyPage ? 'Article' : 'WebPage',
    headline: page.title,
    name: page.title,
    description: page.description,
    url: `${BASE_URL}/buy/${page.slug}`,
    dateModified: '2026-08-27',
    isPartOf: {
      '@type': 'WebSite',
      name: 'ApexWhips',
      url: BASE_URL,
    },
    about: page.keywords.slice(0, 5).map((keyword) => ({
      '@type': 'Thing',
      name: keyword,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Buying Guide', href: '/buy' },
            { label: page.heading.replace(/&/g, 'and') },
          ]}
        />

        <section className="relative mb-12 sm:mb-16 overflow-hidden rounded-lg sm:rounded-[3rem] border border-border bg-card p-6 sm:p-10 md:p-14 lg:p-16 shadow-sm">
          <div className="absolute -top-28 -left-20 h-64 w-64 rounded-full bg-primary/15/80 blur-[100px]" />
          <div className="absolute -bottom-40 -right-20 h-72 w-72 rounded-full bg-secondary blur-[110px]" />
          <div className="relative max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-black uppercase tracking-widest ${
                  isSafetyPage
                    ? 'border-border/50 bg-primary/10 text-foreground'
                    : 'border-border/40 bg-primary/10 text-foreground'
                }`}
              >
                <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {page.eyebrow}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                Reviewed {LAST_REVIEWED}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-6">
              {page.heading}
              <br />
              <span className="text-foreground italic">{page.accent}</span>
            </h1>
            <p className="max-w-3xl text-base sm:text-xl text-muted-foreground font-medium leading-relaxed">
              {page.intro}
            </p>

            {page.cta && (
              <a
                href={LIVE_CHAT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-md bg-secondary px-7 py-3 text-sm font-black uppercase tracking-widest text-primary-foreground shadow-xl transition-all duration-200 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {page.cta.label}
              </a>
            )}
          </div>
        </section>

        {page.notice && (
          <div
            className={`mb-12 sm:mb-16 rounded-md border p-5 sm:p-6 ${
              isSafetyPage
                ? 'border-border/50 bg-primary/10 text-brand-200'
                : 'border-border/40 bg-primary/10 text-foreground'
            }`}
            role="note"
          >
            <div className="flex gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-foreground" aria-hidden="true" />
              <p className="text-sm sm:text-base font-semibold leading-relaxed">{page.notice}</p>
            </div>
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
          <article className="min-w-0">
            <div className="space-y-12 sm:space-y-16">
              {page.sections.map((section) => {
                const id = sectionId(section.title);
                return (
                  <section key={section.title} id={id} className="scroll-mt-28">
                    <h2 className="mb-5 text-2xl sm:text-3xl font-black uppercase italic tracking-tight text-foreground">
                      {section.title}
                    </h2>

                    {section.paragraphs && (
                      <div className="space-y-4 text-base font-medium leading-7 text-muted-foreground">
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    )}

                    {section.points && (
                      <ul className="mt-6 grid gap-3">
                        {section.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 rounded-md border border-border bg-card p-4 text-sm sm:text-base font-medium leading-relaxed text-foreground"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-5 w-5 shrink-0 text-foreground"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.cards && (
                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {section.cards.map((card) => (
                          <div
                            key={card.title}
                            className="rounded-[1.5rem] border border-border bg-card p-5 sm:p-6 shadow-sm"
                          >
                            <h3 className="mb-2 text-base font-black uppercase tracking-tight text-foreground">
                              {card.title}
                            </h3>
                            <p className="text-sm font-medium leading-relaxed text-muted-foreground">
                              {card.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.table && (
                      <div className="mt-6 overflow-x-auto rounded-md border border-border bg-card">
                        <table className="w-full min-w-[640px] border-collapse text-left">
                          <thead className="bg-card">
                            <tr>
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  scope="col"
                                  className="border-b border-border p-4 text-[11px] font-black uppercase tracking-widest text-muted-foreground"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row) => (
                              <tr key={row.join('|')} className="align-top hover:bg-card/70">
                                {row.map((cell, index) => (
                                  <td
                                    key={`${cell}-${index}`}
                                    className={`border-b border-border p-4 text-sm leading-relaxed last:border-r-0 ${
                                      index === 0 ? 'font-bold text-foreground' : 'font-medium text-muted-foreground'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {page.sources && page.sources.length > 0 && (
              <section className="mt-14 sm:mt-16 rounded-lg border border-border bg-secondary/70 p-6 sm:p-8">
                <h2 className="mb-4 text-xl sm:text-2xl font-black uppercase italic tracking-tight text-foreground">
                  Official sources
                </h2>
                <ul className="space-y-3">
                  {page.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-bold leading-relaxed text-foreground underline decoration-blue-300 underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        {source.label}
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="mt-14 sm:mt-16">
              <h2 className="mb-6 text-2xl sm:text-3xl font-black uppercase italic tracking-tight text-foreground">
                Frequently asked questions
              </h2>
              <div className="space-y-3">
                {page.faqs.map((faq, index) => (
                  <details
                    key={faq.q}
                    className="group rounded-md border border-border bg-card transition-colors open:border-border/50 open:shadow-sm"
                    open={index === 0}
                  >
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm sm:text-base font-black uppercase tracking-tight text-foreground marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                      {faq.q}
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-foreground transition-transform duration-200 group-open:rotate-90"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="px-5 pb-5 text-sm sm:text-base font-medium leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-14 sm:mt-16">
              <h2 className="mb-6 text-xl sm:text-2xl font-black uppercase italic tracking-tight text-foreground">
                Related guides
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {page.related.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex min-h-14 items-center justify-between gap-4 rounded-md border border-border bg-card px-5 py-4 text-sm font-black text-foreground shadow-sm transition-all duration-200 hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {link.label}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-foreground transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </section>
          </article>

          <aside className="lg:order-none">
            <div className="space-y-4 lg:sticky lg:top-28">
              <nav
                aria-label="On this page"
                className="rounded-[1.5rem] border border-border bg-card p-5"
              >
                <h2 className="mb-4 text-xs font-black uppercase tracking-widest text-foreground">
                  On this page
                </h2>
                <ul className="space-y-1">
                  {page.sections.map((section) => (
                    <li key={section.title}>
                      <a
                        href={`#${sectionId(section.title)}`}
                        className="flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold leading-snug text-muted-foreground transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-foreground" aria-hidden="true" />
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="rounded-[1.5rem] border border-border bg-card p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <CategoryIcon className="mt-0.5 h-5 w-5 shrink-0 text-foreground" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-black uppercase tracking-widest text-foreground">
                      {categoryLabels[page.category]}
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-muted-foreground">
                      Original ApexWhips guidance for legitimate culinary, food-service or safety use.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {page.cta && (
          <section className="relative mt-16 sm:mt-20 overflow-hidden rounded-lg sm:rounded-[3rem] bg-secondary p-8 sm:p-12 md:p-16 text-center">
            <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full bg-primary/30 blur-[140px]" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-2xl sm:text-4xl font-black uppercase italic tracking-tight text-foreground">
                {page.cta.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-muted-foreground">
                {page.cta.text}
              </p>
              <a
                href={LIVE_CHAT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-md bg-primary px-8 py-3 text-sm font-black uppercase tracking-widest text-primary-foreground transition-colors duration-200 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {page.cta.label}
              </a>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
