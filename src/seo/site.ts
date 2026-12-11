/**
 * What search engines and link previews read about the site: one place for its address, each language's title,
 * description and share image, and the structured data that says Confra is a software product.
 */
import type { Metadata, Viewport } from 'next';
import { COPY, type Lang } from '@/copy';

// The site's public address; Vercel sets NEXT_PUBLIC_SITE_URL once the domain is known.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://confra.dev';
export const SITE_NAME = 'Confra';
export const PATH: Record<Lang, string> = { en: '/', id: '/id' };

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  colorScheme: 'dark',
};

export function pageMetadata(lang: Lang): Metadata {
  const seo = COPY[lang].seo;
  const other: Lang = lang === 'en' ? 'id' : 'en';
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    applicationName: SITE_NAME,
    keywords: ['AI agents', 'multi-agent', 'team workspace', 'Claude', 'Codex', 'Gemini', 'OpenRouter', 'DeepSeek', 'AI code review', 'waitlist'],
    authors: [{ name: 'Heed', url: 'https://github.com/mrheed' }],
    creator: 'Heed',
    alternates: {
      canonical: PATH[lang],
      languages: { en: PATH.en, id: PATH.id, 'x-default': PATH.en },
    },
    openGraph: {
      type: 'website',
      url: PATH[lang],
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      locale: seo.ogLocale,
      alternateLocale: COPY[other].seo.ogLocale,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

// Schema.org data: the product, who makes it, and the site, so a search result can show Confra as software.
export function structuredData(lang: Lang): string {
  const seo = COPY[lang].seo;
  const url = new URL(PATH[lang], SITE_URL).toString();
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: SITE_NAME,
        url,
        description: seo.description,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: lang,
        image: new URL('/icon.svg', SITE_URL).toString(),
        author: { '@type': 'Person', name: 'Heed', url: 'https://github.com/mrheed' },
      },
      { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, inLanguage: ['en', 'id'] },
    ],
  };
  // "<" is escaped so the data can never close its own script tag
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
