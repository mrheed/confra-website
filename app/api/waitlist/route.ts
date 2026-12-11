import { waitlistDb } from '@/waitlist/db';
import { handleJoin } from '@/waitlist/request';

// POST /api/waitlist: the page's early-access form. Always run on request, never prerendered.
export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<Response> {
  return handleJoin(request, await waitlistDb());
}
