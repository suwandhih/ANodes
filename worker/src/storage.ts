import { LOGIN_MS, PAGE_BYTES, SESSION_MS, digest, token, type Note } from './protocol.ts';

type Value = string | number | null;
export type Statement = { sql: string; args: Value[] };
export type Row = Record<string, unknown>;
export interface Query {
  execute(statement: Statement): Promise<{ rows: Row[] }>;
  batch(statements: Statement[]): Promise<unknown>;
}
export type Transaction = <T>(mode: 'read' | 'write', fn: (query: Query) => Promise<T>) => Promise<T>;
export type Login = { state: string; browserHash: string; origin: string; nonce: string; verifier: string };
export type Identity = { issuer: string; subject: string; email: string };
export type Session = { accountId: string; email: string; expiresAt: number };
export type Context = { hash: string; origin: string; now: number };
const stmt = (sql: string, ...args: Value[]): Statement => ({ sql, args });
const select = async (q: Query, sql: string, ...args: Value[]) => (await q.execute(stmt(sql, ...args))).rows;
function text(row: Row, key: string): string {
  if (typeof row[key] !== 'string') throw new Error('Invalid stored text');
  return row[key];
}
function int(row: Row, key: string): number {
  if (typeof row[key] !== 'number' || !Number.isSafeInteger(row[key])) throw new Error('Invalid stored integer');
  return row[key];
}
const marks = (items: unknown[]) => items.map(() => '?').join(',');

async function activeSession(q: Query, ctx: Context): Promise<Session | null> {
  const [row] = await select(q, `SELECT s.account_id, i.email, s.expires_at
    FROM anodes_v1_session s JOIN anodes_v1_invite i ON i.account_id = s.account_id
    WHERE s.token_hash = ? AND s.origin = ? AND s.expires_at > ? AND s.revoked_at IS NULL
      AND i.enabled = 1 AND i.account_enabled = 1`, ctx.hash, ctx.origin, ctx.now);
  return row ? { accountId: text(row, 'account_id'), email: text(row, 'email'), expiresAt: int(row, 'expires_at') } : null;
}

export function storage(transaction: Transaction) {
  return {
    reserveLogin: (bucket: string, expiresAt: number, now: number) => transaction('write', async q => {
      await q.batch([
        stmt('DELETE FROM anodes_v1_login_limit WHERE expires_at <= ?', now),
        stmt('DELETE FROM anodes_v1_login WHERE expires_at <= ?', now),
        stmt('DELETE FROM anodes_v1_session WHERE expires_at <= ?', now),
      ]);
      const [row] = await select(q, `INSERT INTO anodes_v1_login_limit (bucket, expires_at, attempts) VALUES (?, ?, 1)
        ON CONFLICT(bucket) DO UPDATE SET attempts = attempts + 1 WHERE attempts < 10 RETURNING attempts`, bucket, expiresAt);
      return !!row;
    }),
    beginLogin: (login: Login, now: number) => transaction('write', async q => {
      await q.execute(stmt(`INSERT INTO anodes_v1_login (state, browser_hash, origin, nonce, verifier, expires_at)
        VALUES (?, ?, ?, ?, ?, ?)`, login.state, login.browserHash, login.origin, login.nonce, login.verifier, now + LOGIN_MS));
    }),
    consumeLogin: (state: string, ctx: Context) => transaction('write', async q => {
      const [row] = await select(q, `DELETE FROM anodes_v1_login WHERE state = ? AND browser_hash = ? AND origin = ? AND expires_at > ?
        RETURNING nonce, verifier`, state, ctx.hash, ctx.origin, ctx.now);
      return row ? { state, nonce: text(row, 'nonce'), verifier: text(row, 'verifier') } : null;
    }),
    createSession: (identity: Identity, ctx: Context, previousHash?: string) => transaction('write', async q => {
      const [invite] = await select(q, `SELECT account_id, issuer, subject FROM anodes_v1_invite
        WHERE email = ? AND enabled = 1 AND account_enabled = 1`, identity.email);
      if (!invite) return false;
      let accountId: string;
      if (invite.account_id === null) {
        const [bound] = await select(q, `UPDATE anodes_v1_invite SET account_id = ?, issuer = ?, subject = ?
          WHERE email = ? AND account_id IS NULL AND NOT EXISTS (
            SELECT 1 FROM anodes_v1_invite WHERE issuer = ? AND subject = ?
          ) RETURNING account_id`, token(), identity.issuer, identity.subject, identity.email, identity.issuer, identity.subject);
        if (!bound) return false;
        accountId = text(bound, 'account_id');
      } else {
        if (invite.issuer !== identity.issuer || invite.subject !== identity.subject) return false;
        accountId = text(invite, 'account_id');
      }
      const write = [stmt(`INSERT INTO anodes_v1_session (token_hash, account_id, origin, expires_at)
        VALUES (?, ?, ?, ?)`, ctx.hash, accountId, ctx.origin, ctx.now + SESSION_MS)];
      if (previousHash) write.push(stmt(`UPDATE anodes_v1_session SET revoked_at = ?
        WHERE token_hash = ? AND origin = ? AND revoked_at IS NULL`, ctx.now, previousHash, ctx.origin));
      await q.batch(write);
      return true;
    }),
    session: (ctx: Context) => transaction('read', q => activeSession(q, ctx)),
    revoke: (ctx: Context, expectedAccount: string | null) => transaction('write', async q => {
      const session = await activeSession(q, ctx);
      if (session && session.accountId !== expectedAccount) return 'account_changed';
      await q.execute(stmt(`UPDATE anodes_v1_session SET revoked_at = ?
        WHERE token_hash = ? AND origin = ? AND revoked_at IS NULL`, ctx.now, ctx.hash, ctx.origin));
      return 'revoked';
    }),
    page: (ctx: Context, paginate: (account: string) => Promise<{ after: string; limit: number }>) =>
      transaction('read', async q => {
        const session = await activeSession(q, ctx);
        if (!session) return null;
        const { after, limit } = await paginate(session.accountId);
        const available = await select(q, `SELECT id, length(CAST(body AS BLOB)) AS size FROM anodes_v1_note
          WHERE account_id = ? AND id > ? ORDER BY id LIMIT ?`, session.accountId, after, limit + 1);
        let used = 1024; // Envelope, commas and signed cursor all fit in this reserve.
        const ids: string[] = [];
        for (const row of available.slice(0, limit)) {
          const size = int(row, 'size');
          if (used + size + 1 > PAGE_BYTES) break;
          used += size + 1;
          ids.push(text(row, 'id'));
        }
        if (available.length && !ids.length) throw new Error('Stored note exceeds page capacity');
        const rows = ids.length ? await select(q, `SELECT body FROM anodes_v1_note
          WHERE account_id = ? AND id IN (${marks(ids)}) ORDER BY id`, session.accountId, ...ids) : [];
        return { data: rows.map(row => JSON.parse(text(row, 'body')) as unknown), account: session.accountId,
          last: available.length > ids.length ? ids.at(-1) : undefined };
      }),
    save: async (ctx: Context, expectedAccount: string, notes: Note[]) => {
      const incoming = await Promise.all(notes.map(async note => {
        const body = JSON.stringify(note);
        return { note, body, fingerprint: await digest(body) };
      }));
      return transaction('write', async q => {
        const session = await activeSession(q, ctx);
        if (!session) return { kind: 'signed_out' } as const;
        if (session.accountId !== expectedAccount) return { kind: 'account_changed' } as const;
        const rows = await select(q, `SELECT id, waktu, hapus, fingerprint FROM anodes_v1_note
          WHERE account_id = ? AND id IN (${marks(notes)})`, session.accountId, ...notes.map(note => note.id));
        const existing = new Map(rows.map(row => [text(row, 'id'), row]));
        const writes: Statement[] = [];
        const results = incoming.map(({ note, body, fingerprint }) => {
          const old = existing.get(note.id);
          if (old?.fingerprint === fingerprint) return { id: note.id, status: 'unchanged' };
          if (old && !(note.hapus && old.hapus === 0) &&
            (old.hapus === 1 && !note.hapus || int(old, 'waktu') >= note.waktu)) {
            return { id: note.id, status: 'conflict' };
          }
          writes.push(stmt(`INSERT INTO anodes_v1_note (account_id, id, waktu, hapus, body, fingerprint)
            VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(account_id, id) DO UPDATE SET
            waktu = excluded.waktu, hapus = excluded.hapus, body = excluded.body, fingerprint = excluded.fingerprint`,
            session.accountId, note.id, note.waktu, Number(note.hapus), body, fingerprint));
          return { id: note.id, status: 'applied' };
        });
        if (writes.length) await q.batch(writes);
        return { kind: 'saved', results } as const;
      });
    },
  };
}
export type Storage = ReturnType<typeof storage>;
