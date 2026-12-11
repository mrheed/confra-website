import { Landing } from '@/components/landing';
import { COPY } from '@/copy';
import { previewDocument } from '@/preview/document';


export default function HomeId() {
  return <Landing t={COPY.id} lang="id" previewDoc={previewDocument()} />;
}
