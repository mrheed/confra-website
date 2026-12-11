import { Landing } from '@/components/landing';
import { COPY } from '@/copy';
import { previewDocument } from '@/preview/document';

export default function Home() {
  return <Landing t={COPY.en} lang="en" previewDoc={previewDocument()} />;
}
