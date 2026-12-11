import { waitlistDb } from '@/waitlist/db';
import { handleJoin } from '@/waitlist/request';

// POST /api/waitlist: the page's early-access form. Always run on request, never prerendered.
export const dynamic = 'force-dynamic';

export async function POST(request: Request): Promise<Response> {
  // the database address is already a secret on Vercel, so it keys the address hash with nothing more to set
  return handleJoin(request, await waitlistDb(), process.env.DATABASE_URL ?? '');
}
