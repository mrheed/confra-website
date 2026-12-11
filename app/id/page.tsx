import type { Metadata } from 'next';
import { Landing } from '@/components/landing';
import { COPY } from '@/copy';
import { previewDocument } from '@/preview/document';

export const metadata: Metadata = {
  description: 'Tim Anda dan agennya, dalam satu ruang. Gabung waitlist.',
};

export default function HomeId() {
  return <Landing t={COPY.id} lang="id" previewDoc={previewDocument()} />;
}
