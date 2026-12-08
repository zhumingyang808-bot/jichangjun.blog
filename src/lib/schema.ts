// JSON-LD 构建器：只描述页面上真实可见的内容，绝不伪造 AggregateRating / Review / 实测评分
import { SITE } from '../data/site';
import type { Brand } from '../data/brands';

const abs = (path: string) => new URL(path, SITE.url).href;
const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: SITE.nameEn,
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs('/favicon.svg') },
    slogan: SITE.slogan,
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    url: abs('/'),
    inLanguage: SITE.lang,
    description: SITE.description,
    publisher: { '@id': ORG_ID },
  };
}

export function webPage(opts: {
  path: string;
  title: string;
  description: string;
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage';
  dateModified?: string;
}) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.title,
    description: opts.description,
    inLanguage: SITE.lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    datePublished: SITE.publishedAt,
    dateModified: opts.dateModified ?? SITE.dataAsOf,
  };
}

export function article(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  articleSection?: string;
}) {
  return {
    '@type': 'BlogPosting',
    '@id': `${abs(opts.path)}#article`,
    mainEntityOfPage: { '@id': `${abs(opts.path)}#webpage` },
    headline: opts.headline,
    description: opts.description,
    inLanguage: SITE.lang,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    image: abs(SITE.ogImage),
    datePublished: opts.datePublished ?? SITE.publishedAt,
    dateModified: opts.dateModified ?? SITE.dataAsOf,
    ...(opts.articleSection ? { articleSection: opts.articleSection } : {}),
  };
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

/** 推荐便签列表：仅包含名称、链接与位置，不附评分 */
export function brandItemList(brands: Brand[], name: string) {
  return {
    '@type': 'ItemList',
    name,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: brands.length,
    itemListElement: brands.map((b) => ({
      '@type': 'ListItem',
      position: b.rank,
      name: b.name,
      url: abs(`/brands/${b.slug}/`),
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
