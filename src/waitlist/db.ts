// The site's one database connection, to the Postgres Vercel's Neon integration names in DATABASE_URL.
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { ensureTables, type WaitlistDb } from '@/waitlist/join';

let ready: Promise<WaitlistDb> | undefined;

export function waitlistDb(): Promise<WaitlistDb> {
  ready ??= (async () => {
    const url = process.env.DATABASE_URL;
    if (url === undefined || url === '') {
      throw new Error('DATABASE_URL is not set: add the Neon integration on Vercel (Storage → Neon).');
    }
    // one connection per serverless instance; prepare off for Neon's pooled (pgbouncer) address
    const db = drizzle(postgres(url, { max: 1, prepare: false }));
    await ensureTables(db);
    return db;
  })();
  ready.catch(() => { ready = undefined; });
  return ready;
}
