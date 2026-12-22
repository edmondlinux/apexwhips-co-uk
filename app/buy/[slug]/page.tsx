import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SeoContentPage } from '@/components/buy/SeoContentPage';
import { BUY_CONTENT_PAGES, getBuyContentPage } from '@/lib/buy-content-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return BUY_CONTENT_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getBuyContentPage(slug);

  if (!page) {
    return { title: 'Buying Guide Not Found | ApexWhips' };
  }

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/buy/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'article',
      url: `/buy/${page.slug}`,
      images: [
        {
          url: '/og_image/og_image.jpeg',
          width: 1200,
          height: 630,
          alt: `${page.heading} ${page.accent}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: ['/og_image/og_image.jpeg'],
    },
  };
}

export default async function BuyContentRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getBuyContentPage(slug);

  if (!page) {
    notFound();
  }

  return <SeoContentPage page={page} />;
}
