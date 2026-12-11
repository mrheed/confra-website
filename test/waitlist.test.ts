import { PGlite } from '@electric-sql/pglite';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/pglite';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { ensureTables, JOINS_PER_HOUR, joinWaitlist } from '@/waitlist/join';
import { handleJoin } from '@/waitlist/request';

const db = drizzle(new PGlite());
const SITE = 'https://confra.dev';

function post(body: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`${SITE}/api/waitlist`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: SITE, 'x-forwarded-for': '203.0.113.7', ...headers },
    body: JSON.stringify(body),
  });
}

async function emails(): Promise<{ email: string; lang: string }[]> {
  const result = await db.execute<{ email: string; lang: string }>(sql`select email, lang from waitlist order by email`);
  return result.rows;
}

describe('the waitlist', () => {
  beforeAll(async () => {
    await ensureTables(db);
    await ensureTables(db);
  });
  afterEach(async () => {
    await db.execute(sql`truncate waitlist, waitlist_joins`);
  });

  it('keeps an email once, in lower case, with the page’s language', async () => {
    expect((await handleJoin(post({ email: 'Ana@Example.com', lang: 'id' }), db)).status).toBe(204);
    expect(await emails()).toEqual([{ email: 'ana@example.com', lang: 'id' }]);
  });

  it('answers the same for an email already on the list, and keeps it once', async () => {
    expect((await handleJoin(post({ email: 'ana@example.com' }), db)).status).toBe(204);
    expect((await handleJoin(post({ email: 'ANA@example.com' }), db)).status).toBe(204);
    expect(await emails()).toEqual([{ email: 'ana@example.com', lang: 'en' }]);
  });

  it('refuses another site’s page, and keeps nothing', async () => {
    expect((await handleJoin(post({ email: 'ana@example.com' }, { origin: 'https://elsewhere.example' }), db)).status).toBe(403);
    expect((await handleJoin(post({ email: 'ana@example.com' }, { origin: 'null' }), db)).status).toBe(403);
    expect(await emails()).toEqual([]);
  });

  it('refuses what isn’t an email, a language it doesn’t know, anything extra, or no JSON at all', async () => {
    expect((await handleJoin(post({ email: 'not an email' }), db)).status).toBe(400);
    expect((await handleJoin(post({ email: 'ana@example.com', lang: 'fr' }), db)).status).toBe(400);
    expect((await handleJoin(post({ email: 'ana@example.com', admin: true }), db)).status).toBe(400);
    const notJson = new Request(`${SITE}/api/waitlist`, { method: 'POST', headers: { origin: SITE }, body: 'email=ana@example.com' });
    expect((await handleJoin(notJson, db)).status).toBe(400);
    expect(await emails()).toEqual([]);
  });

  it('makes one address wait after a few signups an hour, and not another', async () => {
    for (let index = 0; index < JOINS_PER_HOUR; index += 1) {
      expect((await handleJoin(post({ email: `person${index}@example.com` }), db)).status).toBe(204);
    }
    const flooded = await handleJoin(post({ email: 'one-more@example.com' }), db);
    expect(flooded.status).toBe(429);
    expect(Number(flooded.headers.get('retry-after'))).toBeGreaterThan(0);
    expect((await handleJoin(post({ email: 'neighbour@example.com' }, { 'x-forwarded-for': '198.51.100.9' }), db)).status).toBe(204);
    expect((await emails()).map((row) => row.email)).not.toContain('one-more@example.com');
  });

  it('forgets an address’s joins after the hour', async () => {
    const at = 1_000_000;
    for (let index = 0; index < JOINS_PER_HOUR; index += 1) {
      await joinWaitlist(db, { email: `p${index}@example.com`, lang: 'en', addressHash: 'h' }, at);
    }
    expect(await joinWaitlist(db, { email: 'late@example.com', lang: 'en', addressHash: 'h' }, at + 10)).toEqual({ result: 'wait', seconds: 3590 });
    expect(await joinWaitlist(db, { email: 'late@example.com', lang: 'en', addressHash: 'h' }, at + 3601)).toEqual({ result: 'joined' });
  });
});
