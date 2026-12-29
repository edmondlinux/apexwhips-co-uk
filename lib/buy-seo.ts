import { OG_IMAGE } from '@/constants';

const BASE_URL = process.env.BASE_URL || 'https://www.apexwhips.co.uk';

export interface BuyFaq {
  q: string;
  a: string;
}

export function buildBuyFaqJsonLd(faqs: BuyFaq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export interface BuyBreadcrumb {
  name: string;
  path: string;
}

export function buildBuyBreadcrumbJsonLd(items: BuyBreadcrumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

export interface BuyProductSchemaInput {
  name: string;
  description: string;
  path: string;
  price: string;
  sku: string;
  ratingValue?: string;
  reviewCount?: string;
}

export function buildBuyProductJsonLd(input: BuyProductSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: input.name,
    description: input.description,
    image: OG_IMAGE,
    brand: {
      '@type': 'Brand',
      name: 'ApexWhips',
    },
    sku: input.sku,
    // Only emit a rating when real data is supplied — never fabricate one.
    ...(input.ratingValue && input.reviewCount
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: input.ratingValue,
            reviewCount: input.reviewCount,
          },
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url: `${BASE_URL}${input.path}`,
      priceCurrency: 'GBP',
      price: input.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
    },
  };
}
