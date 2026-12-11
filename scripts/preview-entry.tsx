// The preview copy's entry: the same page as the site, rendered in the browser from one file (see build-preview.mjs).
import { createRoot } from 'react-dom/client';
import { Landing } from '@/components/landing';
import { COPY, type Lang } from '@/copy';

declare const PREVIEW_DOC: string;
declare const PREVIEW_LANG: Lang;

const root = document.getElementById('root');
if (root !== null) {
  createRoot(root).render(<Landing t={COPY[PREVIEW_LANG]} lang={PREVIEW_LANG} previewDoc={PREVIEW_DOC} />);
}
