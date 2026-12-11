import type { ReactNode } from 'react';
import type { Lang } from '@/copy';
import { structuredData } from '@/seo/site';
import '../../app/globals.css';

// Each language has its own root layout, so the page's <html lang> is right for search engines and screen readers.
export function RootLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className="dark">
      <head>
        <link rel="preload" href="/fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(lang) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
