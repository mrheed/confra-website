import type { ReactNode } from 'react';
import { RootLayout } from '@/seo/root-layout';
import { pageMetadata } from '@/seo/site';

export const metadata = pageMetadata('en');
export { viewport } from '@/seo/site';

export default function Layout({ children }: { children: ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
