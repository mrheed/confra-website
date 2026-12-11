/**
 * The waitlist: people who asked for early access while Confra is still being built.
 *
 * - **One row per person.** An email is kept once, in lower case; joining again changes nothing, and the answer is
 *   the same either way, so the form can't be used to learn who is on the list.
 * - **A flood waits.** Each address may join a few times an hour; past that it is told how long to wait. Addresses are
 *   kept only as hashes, and only for that hour's count.
 * - **Its tables make themselves** (create if missing) on first use, so a new database needs no step by hand.
 */
import { sql, type SQL } from 'drizzle-orm';

export const JOINS_PER_HOUR = 5;
const HOUR = 3600;

// What joining needs of the database: one statement at a time, inside a transaction.
export interface Statements {
  execute(query: SQL): Promise<unknown>;
}
export interface WaitlistDb extends Statements {
  transaction<T>(work: (tx: Statements) => Promise<T>): Promise<T>;
}

export type JoinResult = { result: 'joined' } | { result: 'wait'; seconds: number };

// postgres.js hands back an array of rows, PGlite an object with rows; either way, the rows.
function rowsOf<Row>(result: unknown): Row[] {
  if (Array.isArray(result)) return result;
  if (typeof result === 'object' && result !== null && 'rows' in result && Array.isArray(result.rows)) return result.rows;
  return [];
}

export async function ensureTables(db: Statements): Promise<void> {
  await db.execute(sql`create table if not exists waitlist (
    email text primary key, lang text not null, joined_at double precision not null)`);
  await db.execute(sql`create table if not exists waitlist_joins (
    address_hash text not null, at double precision not null)`);
  await db.execute(sql`create index if not exists waitlist_joins_address_idx on waitlist_joins (address_hash, at)`);
}

export async function joinWaitlist(
  db: WaitlistDb,
  join: { email: string; lang: string; addressHash: string },
  now = Date.now() / 1000,
): Promise<JoinResult> {
  return db.transaction(async (tx) => {
    // one join at a time per address, so a burst can't all count the same few earlier joins
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('confra.waitlist'), hashtext(${join.addressHash}))`);
    await tx.execute(sql`delete from waitlist_joins where at <= ${now - HOUR}`);
    const recent = rowsOf<{ at: number }>(await tx.execute(sql`
      select at from waitlist_joins where address_hash = ${join.addressHash} order by at asc`));
    const oldest = recent.at(0);
    if (recent.length >= JOINS_PER_HOUR && oldest !== undefined) {
      return { result: 'wait', seconds: Math.max(1, Math.ceil(Number(oldest.at) + HOUR - now)) };
    }
    await tx.execute(sql`insert into waitlist_joins (address_hash, at) values (${join.addressHash}, ${now})`);
    await tx.execute(sql`
      insert into waitlist (email, lang, joined_at) values (${join.email.toLowerCase()}, ${join.lang}, ${now})
      on conflict (email) do nothing`);
    return { result: 'joined' };
  });
}
