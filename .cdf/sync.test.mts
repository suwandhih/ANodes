import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { request } from 'node:http';
import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { runInNewContext } from 'node:vm';
import { createPreview } from './preview.mts';

const origin = 'https://anodes.example.test';
const relay = 'https://relay.example.test';
const config = { ANODES_PREVIEW_SYNC: 'true', ANODES_PREVIEW_ORIGIN: origin,
  ANODES_PREVIEW_SYNC_RELAY: relay, ANODES_PREVIEW_SYNC_SECRET: 'k'.repeat(43) };
const nextTurn = () => new Promise<void>(resolve => setImmediate(resolve));
const storeCode = await readFile(new URL('../js/store.js', import.meta.url), 'utf8');
const syncCode = await readFile(new URL('../js/sinkron.js', import.meta.url), 'utf8');
const asJson = (value: unknown) => JSON.stringify(value);
const note = (id: string, judul = id, waktu = 1) => ({ id, waktu, judul, kategori: 'Umum', isi: '<p>Contoh</p>', hapus: false });
const headers = { Origin: origin, 'Sec-Fetch-Site': 'same-origin' };
const cookie = (name: string, value: string, age: number) =>
  `__Host-anodes_${name}=${value}; Max-Age=${age}; Path=/; Secure; HttpOnly; SameSite=Lax`;

async function preview(t: TestContext, env: NodeJS.ProcessEnv, mock: typeof fetch) {
  const server = createPreview(env, mock);
  server.listen(0, '127.0.0.1');
  t.after(() => { server.close(); server.closeAllConnections(); });
  await once(server, 'listening');
  const addr = server.address();
  assert(addr && typeof addr !== 'string');
  return (path: string, options?: { method?: string; headers?: Record<string, string>; body?: string }) =>
    new Promise<Response>((resolve, reject) => {
      // Use raw HTTP to represent browser-only navigation metadata faithfully.
      const req = request({ host: '127.0.0.1', port: addr.port, path, method: options?.method,
        headers: options?.headers }, res => {
        const chunks: Buffer[] = [];
        res.on('data', chunk => chunks.push(chunk));
        res.on('error', reject);
        res.on('end', () => {
          const received = new Headers();
          for (const [name, values] of Object.entries(res.headersDistinct)) {
            for (const value of values ?? []) received.append(name, value);
          }
          resolve(new Response(chunks.length ? new Uint8Array(Buffer.concat(chunks)) : null,
            { status: res.statusCode, headers: received }));
        });
      });
      req.on('error', reject);
      req.end(options?.body);
    });
}

test('Preview default serves offline assets, rejects API and never calls any relay', async t => {
  let requests = 0;
  const get = await preview(t, { ...config, ANODES_PREVIEW_SYNC: 'false' }, async () => { requests++; throw Error('network'); });
  const page = await get('/');
  const html = await page.text();
  assert.match(html, /anodes-sinkron" content="off"/);
  assert.match(html, /<script src="js\/sinkron.js"><\/script>/);
  assert.match(html, /File|Impor/);
  assert.match(page.headers.get('content-security-policy') ?? '', /connect-src 'self'/);
  for (const path of ['/api/sinkron/status', '/worker/worker.js', '/worker/src/index.ts', '/.cdf/sync-proxy.mts']) {
    assert.equal((await get(path)).status, 404, path);
  }
  assert.equal((await get('/js/sinkron.js')).status, 200);
  assert.equal(requests, 0);
  assert.throws(() => createPreview({ ...config, ANODES_PREVIEW_SYNC_RELAY: 'http://relay.example.test' }), /HTTPS/);
});

test('Configured Preview forwards the fixed contract only and preserves first-party cookies and redirects', async t => {
  const requests: Array<{ url: URL; init: RequestInit | undefined }> = [];
  const loginCookie = cookie('login', 'a'.repeat(43), 600);
  const sessionCookie = cookie('session', 'b'.repeat(43), 28_800);
  const get = await preview(t, config, async (input, init) => {
    const url = new URL(String(input));
    requests.push({ url, init });
    assert.equal(url.origin, relay);
    assert.equal(init?.redirect, 'manual');
    assert.equal(new Headers(init?.headers).get('x-anodes-sync-proxy'), config.ANODES_PREVIEW_SYNC_SECRET);
    if (url.pathname.endsWith('/masuk')) return new Response(null, { status: 303,
      headers: { Location: 'https://id.example.test/authorize', 'Set-Cookie': loginCookie } });
    if (url.searchParams.get('state') === 'invalid-redirect') return new Response(null, { status: 303, headers: { Location: 'https://outside.example.test' } });
    if (url.pathname.endsWith('/callback')) return new Response(null, { status: 303,
      headers: [['Location', '/'], ['Set-Cookie', cookie('login', '', 0)], ['Set-Cookie', sessionCookie]] });
    if (url.pathname.endsWith('/keluar')) return new Response(null, { status: 204, headers: { 'Set-Cookie': cookie('session', '', 0) } });
    return Response.json({ data: [], nextCursor: null });
  });
  const page = await get('/');
  assert.equal(page.headers.get('referrer-policy'), 'same-origin');
  const html = await page.text();
  assert(html.includes(`anodes-sinkron" content="${origin}"`));
  assert(!html.includes(relay) && !html.includes(config.ANODES_PREVIEW_SYNC_SECRET));
  assert.equal((await get('/api/sinkron/not-a-route')).status, 404);
  assert.equal((await get('/api/sinkron/catatan?cursor=x', { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
  assert.equal((await get('/api/sinkron/auth/keluar', { method: 'POST', headers: { Origin: 'null' } })).status, 403);
  assert.equal(requests.length, 0);
  const nav = { 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate' };
  const login = await get('/api/sinkron/auth/masuk', { method: 'POST', headers: { ...headers, ...nav,
    'Content-Type': 'application/x-www-form-urlencoded' }, body: '' });
  assert.equal(login.status, 303);
  assert.equal(login.headers.get('location'), 'https://id.example.test/authorize');
  assert.deepEqual(login.headers.getSetCookie(), [loginCookie]);
  const callback = await get('/api/sinkron/auth/callback?state=example&code=sample', { headers: { ...nav,
    Cookie: 'portal=private; ' + loginCookie.split(';')[0], 'X-Forwarded-Host': 'untrusted.example.test' } });
  assert.equal(callback.status, 303);
  assert.equal(callback.headers.get('location'), '/');
  assert.deepEqual(callback.headers.getSetCookie(), [cookie('login', '', 0), sessionCookie]);
  assert.equal(new Headers(requests[1].init?.headers).get('cookie'), loginCookie.split(';')[0]);
  assert.equal(new Headers(requests[1].init?.headers).get('x-forwarded-host'), null);
  assert.equal(requests[1].url.search, '?state=example&code=sample');
  assert.equal((await get('/api/sinkron/auth/callback?state=invalid-redirect', { headers: nav })).status, 503);
  const out = await get('/api/sinkron/auth/keluar', { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json',
    'X-ANodes-Account': 'account-a', Cookie: sessionCookie.split(';')[0] }, body: '{}' });
  assert.equal(out.status, 204);
  assert.deepEqual(out.headers.getSetCookie(), [cookie('session', '', 0)]);
  assert.equal(new Headers(requests.at(-1)?.init?.headers).get('x-anodes-account'), 'account-a');
  assert.equal(out.headers.get('cache-control'), 'no-store');
});

function client({ protocol = 'https:', marker = origin, framed = false, mock = async () => { throw Error('Unexpected request'); } }: {
  protocol?: string; marker?: string; framed?: boolean; mock?: typeof fetch;
} = {}) {
  const local = new Map([['anodes-catatan-v1', asJson({ kategori: ['Umum'], catatan: [note('lokal')], aktifId: 'lokal' })]]);
  const window = Object.assign(new EventTarget(), { top: {}, self: {}, ANodesHtmlCatatan: { saring: (s: string) => s } });
  if (!framed) window.top = window.self;
  const document = Object.assign(new EventTarget(), { querySelector: () => ({ content: marker }), hidden: false });
  // This exercises store/session state only; it does not simulate rendering or DOM sanitizing.
  const ctx = { window, document, location: { protocol, origin }, localStorage: {
    getItem: (key: string) => local.get(key) ?? null, setItem: (key: string, value: string) => local.set(key, value),
  }, navigator: { locks: { request: async (_name: string, _options: unknown, action: (lock: object) => Promise<void>) => action({}) } },
  Date, URL, Event, TextEncoder, crypto, AbortController, AbortSignal, fetch: mock,
  setTimeout: () => 1, clearTimeout: () => {}, setInterval: () => 1 };
  runInNewContext(storeCode, ctx, { filename: 'js/store.js' });
  runInNewContext(syncCode, ctx, { filename: 'js/sinkron.js' });
  return Object.assign(window, { local }) as typeof window & { local: typeof local;
    ANodesStore: { ekspor(): string; impor(s: string): { ok: boolean }; antrean(): unknown[]; daftar(): Array<ReturnType<typeof note>>;
      simpan(id: string, title: string, text: string, category: string): boolean; buang(id: string): boolean };
    ANodesSinkron: { mulai(save: () => boolean): void; periksa(): Promise<void>; sekarang(): Promise<void>; keluar(): Promise<void>;
      keadaan(): { akun?: string; status: string } };
  };
}

const signed = (id: string) => Response.json({ status: 'signed_in', accountId: id, email: `${id}@example.test`, expiresAt: new Date(Date.now() + 60_000).toISOString() });

test('Unconfigured HTTPS, local HTML, and an iframe all stay offline', async () => {
  let calls = 0;
  for (const opts of [{ marker: 'off' }, { protocol: 'file:' }, { framed: true }]) {
    const w = client({ ...opts, mock: async () => { calls++; return signed('a'); } });
    w.ANodesSinkron.mulai(() => true);
    await w.ANodesSinkron.sekarang();
    assert.equal(w.ANodesSinkron.keadaan().status, 'framed' in opts ? 'embedded' : 'unavailable');
    assert.equal(w.ANodesStore.daftar()[0].id, 'lokal');
  }
  assert.equal(calls, 0);
});

test('Backup is explicit, stale reads cannot merge, and queues survive an account change without leaking', async () => {
  let account = 'a';
  let abortPull: ((r: Response) => void) | undefined;
  let pauseRead = false;
  let rejectWrite = true;
  const writes: Array<{ owner: string | null; body: string }> = [];
  const w = client({ mock: async (input, init) => {
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    const path = String(input);
    if (path.endsWith('/status')) return account ? signed(account) : Response.json({ status: 'signed_out' });
    const owner = new Headers(init?.headers).get('x-anodes-account');
    if (owner !== account) return new Response(null, { status: 409 });
    if (path.endsWith('/keluar')) { account = ''; return new Response(null, { status: 204 }); }
    if (path.endsWith('/batch')) {
      const body = String(init?.body);
      writes.push({ owner, body });
      if (rejectWrite) return new Response(null, { status: 503 });
      const data = JSON.parse(body).data as Array<ReturnType<typeof note>>;
      return Response.json({ results: data.map(c => ({ id: c.id, status: 'applied' })) });
    }
    if (pauseRead) return new Promise(resolve => { abortPull = resolve; });
    return Response.json({ data: [note('shared', `Milik ${account}`)], nextCursor: null });
  } });
  const { ANodesStore: store, ANodesSinkron: sync } = w;
  const backup = store.ekspor();
  const original = w.local.get('anodes-catatan-v1');
  sync.mulai(() => true);
  await sync.sekarang();
  assert.equal(store.daftar()[0].judul, 'Milik a');
  assert.equal(store.daftar().length, 1);
  assert.equal(writes.length, 0);
  assert(store.impor(backup).ok);
  assert.equal(store.antrean().length, 1);
  await sync.sekarang();
  assert.equal(writes[0].owner, 'a');
  assert(!writes[0].body.includes('"id":"lokal"'));
  assert.equal(store.antrean().length, 1);
  account = 'b';
  await sync.sekarang();
  assert.equal(sync.keadaan().akun, undefined);
  assert.equal(store.daftar()[0].id, 'lokal');
  await sync.periksa();
  assert.equal(store.daftar()[0].judul, 'Milik b');
  assert.equal(store.daftar().length, 1);
  assert.equal(writes.length, 1);
  pauseRead = true;
  const old = sync.sekarang();
  await nextTurn();
  assert(abortPull);
  await sync.keluar();
  abortPull(Response.json({ data: [note('late-b')], nextCursor: null }));
  await old;
  assert.equal(store.daftar()[0].id, 'lokal');
  assert.equal(store.daftar().length, 1);
  assert.equal(original, w.local.get('anodes-catatan-v1'));
  pauseRead = false;
  rejectWrite = false;
  account = 'a';
  await sync.periksa();
  assert.equal(writes[1].owner, 'a');
  assert.equal(writes[1].body, writes[0].body);
  assert.equal(store.antrean().length, 0);
});
