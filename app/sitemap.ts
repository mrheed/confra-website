import type { MetadataRoute } from 'next';
import { PATH, SITE_URL } from '@/seo/site';

// Both languages, each naming the other, so search engines show the right one to each reader.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: new URL(PATH.en, SITE_URL).toString(), id: new URL(PATH.id, SITE_URL).toString() };
  return [
    { url: languages.en, changeFrequency: 'weekly', priority: 1, alternates: { languages } },
    { url: languages.id, changeFrequency: 'weekly', priority: 0.8, alternates: { languages } },
  ];
}
