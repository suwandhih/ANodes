import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import type { CustomFetch } from 'openid-client';
import { identityProvider } from '../src/identity.ts';
import worker from '../src/index.ts';
import { LOGIN_COOKIE, LOGIN_MS, PAGE_BYTES, PREFIX, SESSION_COOKIE, SESSION_MS, sealingKey } from '../src/protocol.ts';
import { handle } from '../src/router.ts';
import { storage, type Statement, type Transaction } from '../src/storage.ts';

const site = 'https://anodes.example';
const preview = 'https://preview.example';
const providerOrigin = 'https://oidc.example';
const emailA = 'uji-a@example.org';
const emailB = 'uji-b@example.org';
const migration = readFileSync(new URL('../migrations/001_sync_v1.sql', import.meta.url), 'utf8');
const keys = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048,
  publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const publicKey = await crypto.subtle.exportKey('jwk', keys.publicKey);
const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
const json = (body: unknown) => Response.json(body);
const payload = { judul: 'Judul', isi: '<p>Isi uji</p>', kategori: 'Umum', waktu: 100, hapus: false };
const note = (id: string, extra: Record<string, unknown> = {}) => ({ id, ...payload, ...extra });
const post = (body: unknown, headers: Record<string, string> = {}): RequestInit => ({ method: 'POST',
  headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

type Code = { authorization: URL; claims?: Record<string, unknown>; corrupt?: boolean };
async function fixture() {
  const database = new DatabaseSync(':memory:');
  database.exec('CREATE TABLE sinkron (kunci TEXT PRIMARY KEY, data TEXT); INSERT INTO sinkron VALUES (\'legacy\', \'tetap\');');
  database.exec(migration);
  database.exec(migration); // Explicit migrations must be safely repeatable.
  const invite = database.prepare('INSERT INTO anodes_v1_invite(email) VALUES (?)');
  invite.run(emailA); invite.run(emailB);
  const transaction: Transaction = async (mode, action) => {
    database.exec(mode === 'write' ? 'BEGIN IMMEDIATE' : 'BEGIN');
    const execute = async ({ sql, args }: Statement) => ({ rows: database.prepare(sql).all(...args) });
    try {
      const result = await action({ execute, async batch(stmts) { for (const stmt of stmts) await execute(stmt); } });
      database.exec('COMMIT');
      return result;
    } catch (error) { database.exec('ROLLBACK'); throw error; }
  };
  const codes = new Map<string, Code>();
  const calls: string[] = [];
  const mockFetch: CustomFetch = async (input, init) => {
    const url = String(input);
    calls.push(url);
    if (url === `${providerOrigin}/.well-known/openid-configuration`) return json({ issuer: providerOrigin,
      authorization_endpoint: `${providerOrigin}/authorize`, token_endpoint: `${providerOrigin}/token`,
      jwks_uri: `${providerOrigin}/jwks`, code_challenge_methods_supported: ['S256'],
      id_token_signing_alg_values_supported: ['RS256'], response_types_supported: ['code'], subject_types_supported: ['public'],
      token_endpoint_auth_methods_supported: ['client_secret_post'] });
    if (url === `${providerOrigin}/jwks`) return json({ keys: [{ ...publicKey, kid: 'sample-rsa', alg: 'RS256', use: 'sig' }] });
    assert.equal(url, `${providerOrigin}/token`, 'The simulated provider must never call the network');
    const body = new URLSearchParams(String(init?.body));
    assert.equal(body.get('client_id'), 'test-client');
    assert.equal(body.get('client_secret'), 'only-in-test');
    const data = codes.get(body.get('code') ?? '');
    assert(data);
    const { authorization, claims, corrupt } = data;
    assert.equal(body.get('redirect_uri'), authorization.searchParams.get('redirect_uri'));
    const challenge = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(body.get('code_verifier') ?? ''));
    assert.equal(Buffer.from(challenge).toString('base64url'), authorization.searchParams.get('code_challenge'));
    const time = Math.floor(Date.now() / 1000);
    const jwt = `${encode({ alg: 'RS256', kid: 'sample-rsa' })}.${encode({
      iss: providerOrigin, sub: 'sample-a', aud: 'test-client', iat: time, exp: time + 300,
      nonce: authorization.searchParams.get('nonce'), email: emailA, email_verified: true, ...claims,
    })}`;
    const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', keys.privateKey, new TextEncoder().encode(corrupt ? `${jwt}x` : jwt));
    return json({ access_token: 'test-only-token', token_type: 'Bearer', id_token: `${jwt}.${Buffer.from(signature).toString('base64url')}` });
  };
  const provider = identityProvider({ issuer: providerOrigin, clientId: 'test-client', secret: 'only-in-test' }, mockFetch);
  let time = Date.now();
  const db = storage(transaction);
  const key = await sealingKey('simulated-sealing-key-not-for-any-real-environment');
  const deps = { db, provider, key, now: () => time };
  const request = (path: string, init: RequestInit = {}, origin = site) => {
    const url = new URL(`${PREFIX}${path}`, origin);
    const headers = new Headers(init.headers);
    if (init.method === 'POST' && !headers.has('origin')) headers.set('origin', origin);
    return handle(new Request(url, { ...init, headers }), url, deps, '192.0.2.10');
  };
  const start = async (claims?: Code['claims'], origin = site, corrupt?: boolean) => {
    const res = await request('/auth/masuk', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded',
      'Sec-Fetch-Mode': 'navigate', 'Sec-Fetch-Dest': 'document' }, body: '' }, origin);
    assert.equal(res.status, 303);
    const authorization = new URL(res.headers.get('location') ?? '');
    assert.equal(authorization.searchParams.get('code_challenge_method'), 'S256');
    assert.equal(authorization.searchParams.get('scope'), 'openid email');
    assert.equal(authorization.searchParams.get('redirect_uri'), `${origin}${PREFIX}/auth/callback`);
    assert.match(res.headers.get('set-cookie') ?? '', /; Path=\/; Secure; HttpOnly; SameSite=Lax/);
    const code = `sample-${codes.size}`;
    codes.set(code, { authorization, claims, corrupt });
    const path = `/auth/callback?code=${code}&state=${authorization.searchParams.get('state')}`;
    const headers = { Cookie: res.headers.getSetCookie()[0].split(';')[0] };
    return { path, headers, complete: (overrides: Record<string, string> = {}) => request(path, { headers: { ...headers, ...overrides } }, origin) };
  };
  const signIn = async (claims?: Code['claims'], origin = site) => {
    const result = await (await start(claims, origin)).complete();
    assert.equal(result.status, 303, await result.clone().text());
    assert.equal(result.headers.get('location'), '/');
    assert.equal(result.headers.get('referrer-policy'), 'no-referrer');
    const cookies = result.headers.getSetCookie();
    assert(cookies.some(line => line.startsWith(`${LOGIN_COOKIE}=; Max-Age=0`)));
    const session = cookies.find(line => line.startsWith(`${SESSION_COOKIE}=`));
    assert(session);
    assert.match(session, /; Max-Age=28800; Path=\/; Secure; HttpOnly; SameSite=Lax$/);
    const cookie = { Cookie: session.split(';')[0] };
    const info = await (await request('/status', { headers: cookie }, origin)).json();
    const headers = { ...cookie, 'X-ANodes-Account': String(info.accountId) };
    assert.equal(info.status, 'signed_in');
    assert.equal(info.expiresAt, new Date(time + SESSION_MS).toISOString());
    return { headers, account: String(info.accountId), read: (query = '') => request(`/catatan${query}`, { headers }, origin),
      write: (data: unknown[], owner = String(info.accountId)) => request('/catatan/batch', post({ data }, { ...headers, 'X-ANodes-Account': owner }), origin) };
  };
  return { database, request, start, signIn, calls, advance: (ms: number) => { time += ms; } };
}

test('Worker entry fails closed without trusted HTTPS host or configured proxy, with no connections', async () => {
  const status = await worker.fetch(new Request(`${site}${PREFIX}/status`), {});
  assert.deepEqual(await status.json(), { status: 'unavailable' });
  assert.equal((await worker.fetch(new Request(`${site}/pull`), {})).status, 404);
  assert.equal((await worker.fetch(new Request(`http://anodes.example${PREFIX}/status`), {})).status, 404);
  const spoof = { SYNC_ORIGINS: site, SYNC_PROXY_ORIGIN: 'https://relay.example', SYNC_PROXY_PUBLIC_ORIGIN: site,
    SYNC_PROXY_SECRET: 'simulated-proxy-secret-not-for-any-real-environment' };
  assert.equal((await worker.fetch(new Request(`https://other.example${PREFIX}/status`, { headers: { 'X-Forwarded-Host': 'anodes.example' } }), spoof)).status, 404);
  assert.equal((await worker.fetch(new Request(`https://relay.example${PREFIX}/status`), spoof)).status, 404);
  const forwarded = await worker.fetch(new Request(`https://relay.example${PREFIX}/status`, {
    headers: { Origin: site, 'X-ANodes-Sync-Proxy': spoof.SYNC_PROXY_SECRET },
  }), spoof);
  assert.deepEqual(await forwarded.json(), { status: 'unavailable' });
});

test('OIDC verifies email, issuer, audience, nonce and signature; login is one-use, invitation-only and origin-bound', async t => {
  const f = await fixture(); t.after(() => f.database.close());
  for (const claims of [{ email: 'outside@example.org' }, { email_verified: false }, { iss: 'https://other.example' },
    { aud: 'wrong-client' }, { azp: 'wrong-client' }, { nonce: 'wrong-nonce' }, { exp: 1 }]) {
    const response = await (await f.start(claims)).complete();
    assert.equal(response.status, 403);
    assert(!response.headers.getSetCookie().some(line => line.startsWith(`${SESSION_COOKIE}=`)));
  }
  assert.equal((await (await f.start(undefined, site, true)).complete()).status, 403);
  const retry = await f.start();
  assert.equal((await f.request(retry.path, { headers: retry.headers }, preview)).status, 403);
  assert.equal((await retry.complete({ Cookie: `${LOGIN_COOKIE}=${'x'.repeat(43)}` })).status, 403);
  assert.equal((await retry.complete()).status, 303);
  const calls = f.calls.length;
  assert.equal((await retry.complete()).status, 403);
  assert.equal(f.calls.length, calls);
  const timed = await f.start(undefined, preview);
  f.advance(LOGIN_MS);
  assert.equal((await timed.complete()).status, 403);
  const a = await f.signIn({ email: 'uji-a@EXAMPLE.ORG' });
  const phone = await f.signIn({}, preview);
  assert.equal(a.account, phone.account);
  assert.equal((await f.request('/catatan', { headers: a.headers }, preview)).status, 401);
  assert.equal((await (await f.start({ sub: 'not-a' })).complete()).status, 403);
  assert.equal((await (await f.start({ email: emailB })).complete()).status, 403);
});

test('unauthenticated, wrong-origin, wrong-account and revoked sessions cannot access notes', async t => {
  const f = await fixture(); t.after(() => f.database.close());
  assert.equal((await f.request('/catatan')).status, 401);
  assert.equal((await f.request('/catatan/batch', post({ data: [note('same')] }))).status, 401);
  const a = await f.signIn();
  const b = await f.signIn({ email: emailB, sub: 'sample-b' });
  assert.notEqual(a.account, b.account);
  assert.equal((await a.write([note('same')])).status, 200);
  assert.equal((await a.write([note('a-only')])).status, 200);
  assert.deepEqual(await (await b.read()).json(), { data: [], nextCursor: null });
  assert.equal((await b.write([note('same', { waktu: 110 })], a.account)).status, 409);
  assert.equal((await b.write([note('same', { waktu: 120, accountId: a.account })])).status, 400);
  assert.equal((await b.read(`?accountId=${a.account}`)).status, 400);
  assert.equal((await b.write([note('same', { isi: 'B' })])).status, 200);
  const page = await (await a.read('?limit=1')).json();
  assert.equal(page.data[0].id, 'a-only');
  assert.equal((await b.read(`?cursor=${page.nextCursor}`)).status, 400);
  const switched = { ...b.headers, 'X-ANodes-Account': a.account };
  assert.equal((await f.request('/catatan', { headers: switched })).status, 409);
  assert.equal((await f.request('/auth/keluar', post({}, switched))).status, 409);
  assert.equal((await b.read()).status, 200);
  assert.deepEqual((await (await a.read(`?cursor=${page.nextCursor}&limit=1`)).json()).data, [note('same')]);
  assert.equal((await f.request('/catatan/batch', post({ data: [note('same')] }, { ...a.headers, Origin: 'null', 'X-ANodes-Account': a.account }))).status, 403);
  assert.equal((await f.request('/status', { headers: { ...a.headers, Origin: 'https://other.example' } })).status, 403);
  const logout = await f.request('/auth/keluar', post({}, b.headers));
  assert.equal(logout.status, 204);
  assert.equal((await b.read()).status, 401);
  f.database.prepare('UPDATE anodes_v1_invite SET enabled = 0 WHERE email = ?').run(emailA);
  assert.equal((await a.read()).status, 401);
  assert.equal((await a.write([note('a-only')])).status, 401);
  assert.equal((await (await f.start()).complete()).status, 403);
  f.database.prepare('UPDATE anodes_v1_invite SET enabled = 1 WHERE email = ?').run(emailA);
  assert.equal((await a.read()).status, 401, 'Revocation still holds after the invite is re-enabled');
  const renewed = await f.signIn();
  f.advance(SESSION_MS);
  assert.equal((await renewed.read()).status, 401);
});

test('conflicts, tombstones, payload bounds, atomicity and unchanged legacy data', async t => {
  const f = await fixture(); t.after(() => f.database.close());
  const a = await f.signIn();
  const status = async (row: unknown) => (await (await a.write([row])).json()).results[0].status;
  assert.equal(await status(note('same')), 'applied');
  assert.equal(await status(note('same')), 'unchanged');
  assert.equal(await status(note('same', { isi: 'different' })), 'conflict');
  assert.equal(await status(note('same', { waktu: 101 })), 'applied');
  assert.equal(await status(note('same', { waktu: 99 })), 'conflict');
  const deleted = { id: 'same', waktu: 100, hapus: true };
  assert.equal(await status(deleted), 'applied');
  assert.equal(await status(deleted), 'unchanged');
  assert.equal(await status(note('same', { waktu: 102 })), 'conflict');
  assert.equal((await a.write([note('x'), note('x')])).status, 400);
  assert.equal((await a.write([note('oversized', { isi: 'é'.repeat(524289) })])).status, 413);
  assert.equal((await a.write([note('valid'), note('bad', { waktu: 'oops' })])).status, 400);
  f.database.exec(`CREATE TRIGGER reject_test_note BEFORE INSERT ON anodes_v1_note WHEN NEW.id = 'fail'
    BEGIN SELECT RAISE(ABORT, 'simulated store error'); END;`);
  assert.equal((await a.write([note('first'), note('fail')])).status, 503);
  assert.deepEqual((await (await a.read()).json()).data, [deleted]);
  assert.deepEqual(f.database.prepare('SELECT * FROM sinkron').all().map(row => ({ ...row })), [{ kunci: 'legacy', data: 'tetap' }]);
  for (const id of ['n1', 'n2', 'n3', 'n4']) assert.equal(await status(note(id, { isi: '\u0001'.repeat(550000) })), 'applied');
  const page = await a.read('?limit=50');
  const raw = await page.text();
  assert(Buffer.byteLength(raw) <= PAGE_BYTES);
  const first = JSON.parse(raw);
  assert.deepEqual(first.data.map((entry: { id: string }) => entry.id), ['n1']);
  const second = await (await a.read(`?cursor=${first.nextCursor}`)).json();
  assert.equal(second.data[0].id, 'n2');
});

test('login rejects wrong request format and limits requests before identity discovery', async t => {
  const f = await fixture(); t.after(() => f.database.close());
  assert.equal((await f.request('/auth/masuk', post({}))).status, 415);
  assert.equal((await f.request('/auth/masuk', { method: 'POST', headers: { Origin: 'null' } })).status, 403);
  const form = { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: '' };
  assert.equal((await f.request('/auth/masuk', { ...form, body: 'email=uji-a' })).status, 400);
  assert.equal((await f.request('/auth/masuk', { ...form, headers: { ...form.headers, 'Sec-Fetch-Dest': 'iframe' } })).status, 403);
  for (let i = 0; i < 10; i++) await f.start();
  const count = f.calls.length;
  assert.equal((await f.request('/auth/masuk', form)).status, 429);
  assert.equal(f.calls.length, count);
});
