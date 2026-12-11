// The form's request, checked before anything touches the database: an email, the page's language, nothing else.
import { createHash } from 'node:crypto';
import { z } from 'zod';
import { joinWaitlist, type WaitlistDb } from '@/waitlist/join';

export const JoinRequest = z.object({
  email: z.email().max(254),
  lang: z.enum(['en', 'id']).default('en'),
}).strict();

const NOT_HERE = 'The waitlist takes signups from this site only.';

// The address a request came from: Vercel puts the client's first in x-forwarded-for.
function addressOf(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

// A browser always names the page it posts from; one from another site's page is refused, and so is a page with no
// address of its own (a sandboxed frame sends "null").
function fromAnotherSite(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin === null) {
    return false;
  }
  return !URL.canParse(origin) || new URL(origin).host !== new URL(request.url).host;
}

export async function handleJoin(request: Request, db: WaitlistDb): Promise<Response> {
  if (fromAnotherSite(request)) {
    return Response.json({ error: NOT_HERE }, { status: 403 });
  }
  const body: unknown = await request.json().catch(() => undefined);
  const parsed = JoinRequest.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: 'Please enter a valid email.' }, { status: 400 });
  }
  const addressHash = createHash('sha256').update(addressOf(request)).digest('hex');
  const joined = await joinWaitlist(db, { email: parsed.data.email, lang: parsed.data.lang, addressHash });
  if (joined.result === 'wait') {
    const minutes = Math.ceil(joined.seconds / 60);
    return Response.json({ error: `Too many signups from here: try again in ${minutes} minutes.` }, { status: 429, headers: { 'retry-after': String(joined.seconds) } });
  }
  return new Response(null, { status: 204 });
}
