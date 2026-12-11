import { shareImage, SHARE_IMAGE_SIZE } from '@/seo/share-image';
import { COPY } from '@/copy';

export const alt = COPY.en.seo.imageAlt;
export const size = SHARE_IMAGE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage('en');
}
