import type { ReactNode } from 'react';
import { RootLayout } from '@/seo/root-layout';
import { pageMetadata } from '@/seo/site';

export const metadata = pageMetadata('id');
export { viewport } from '@/seo/site';

export default function Layout({ children }: { children: ReactNode }) {
  return <RootLayout lang="id">{children}</RootLayout>;
}
