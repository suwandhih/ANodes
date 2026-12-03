import type { IncomingMessage, ServerResponse } from 'node:http';

const prefix = '/api/sinkron';
const limit = 4 * 1024 * 1024;
const cookieNames = new Set(['__Host-anodes_session', '__Host-anodes_login']);
const routes = new Map<string, { method: string; type?: string; max?: number; query?: boolean }>([
  ['/status', { method: 'GET' }],
  ['/auth/masuk', { method: 'POST', type: 'application/x-www-form-urlencoded', max: 256 }],
  ['/auth/callback', { method: 'GET', query: true }],
  ['/auth/keluar', { method: 'POST', type: 'application/json', max: 256 }],
  ['/catatan', { method: 'GET', query: true }],
  ['/catatan/batch', { method: 'POST', type: 'application/json', max: limit }],
]);

function httpsOrigin(value: string | undefined) {
  try {
    const url = new URL(value ?? '');
    return url.protocol === 'https:' && url.origin === value && /^https:\/\/[a-z0-9.:[\]-]+$/i.test(value) ? value : undefined;
  } catch { return undefined; }
}

export function configSync(env: NodeJS.ProcessEnv) {
  if (env.ANODES_PREVIEW_SYNC !== 'true') return undefined;
  const origin = httpsOrigin(env.ANODES_PREVIEW_ORIGIN);
  const relay = httpsOrigin(env.ANODES_PREVIEW_SYNC_RELAY);
  const key = env.ANODES_PREVIEW_SYNC_SECRET;
  if (!origin || !relay || origin === relay || !key || !/^[A-Za-z0-9_-]{43,256}$/.test(key)) {
    throw new Error('Preview sync requires distinct HTTPS origins and a valid server-side relay secret.');
  }
  return { origin, relay, key };
}

type Config = NonNullable<ReturnType<typeof configSync>>;
function error(response: ServerResponse, status: number, code: string, message: string) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }).end(JSON.stringify({ code, error: message }));
}
const unavailable = (response: ServerResponse) => error(response, 503, 'sync_unavailable', 'Sinkronisasi belum tersedia.');

export async function proxySync(request: IncomingMessage, response: ServerResponse, config: Config | undefined,
  fetchRelay: typeof fetch = fetch) {
  const raw = request.url ?? '';
  const path = raw.split('?', 1)[0];
  const suffix = path.slice(prefix.length);
  const route = routes.get(suffix);
  response.setHeader('Referrer-Policy', 'no-referrer');
  if (!config || !path.startsWith(prefix + '/') || !route) return error(response, 404, 'not_found', 'Rute tidak ditemukan.');
  if (request.method !== route.method) {
    response.setHeader('Allow', route.method);
    return error(response, 405, 'method_not_allowed', 'Metode tidak didukung.');
  }
  if (raw.length > 8192 || !route.query && raw.includes('?')) return error(response, 400, 'invalid_request', 'Permintaan tidak valid.');
  const { origin, relay, key } = config;
  const source = request.headers.origin;
  const site = request.headers['sec-fetch-site'];
  const mode = request.headers['sec-fetch-mode'];
  const dest = request.headers['sec-fetch-dest'];
  const callback = suffix === '/auth/callback';
  if (route.method === 'POST' && source !== origin || !callback && source !== undefined && source !== origin ||
      !callback && site === 'cross-site' || suffix === '/auth/masuk' && (mode !== 'navigate' || dest !== 'document') ||
      callback && dest !== 'document') return error(response, 403, 'access_denied', 'Akses sinkronisasi ditolak.');
  const headers = new Headers({ 'X-ANodes-Sync-Proxy': key, Accept: 'application/json' });
  for (const name of ['origin', 'sec-fetch-site', 'sec-fetch-mode', 'sec-fetch-dest', 'x-anodes-account']) {
    const value = request.headers[name];
    if (typeof value === 'string') headers.set(name, value);
  }
  const cookies = (request.headers.cookie ?? '').split(';').map(c => c.trim()).filter(c => cookieNames.has(c.split('=', 1)[0]));
  if (cookies.length) headers.set('Cookie', cookies.join('; '));
  let body: Uint8Array<ArrayBuffer> | undefined;
  if (route.type && route.max !== undefined) {
    if (request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase() !== route.type) {
      return error(response, 415, 'unsupported_media_type', 'Format permintaan tidak didukung.');
    }
    if (Number(request.headers['content-length'] ?? 0) > route.max) return error(response, 413, 'payload_too_large', 'Permintaan terlalu besar.');
    const chunks: Buffer[] = [];
    let received = 0;
    for await (const chunk of request.iterator({ destroyOnReturn: false }) as AsyncIterable<Buffer>) {
      received += chunk.length;
      if (received > route.max) return error(response, 413, 'payload_too_large', 'Permintaan terlalu besar.');
      chunks.push(chunk);
    }
    body = new Uint8Array(Buffer.concat(chunks, received));
    headers.set('Content-Type', route.type);
  }
  const target = new URL(relay);
  target.pathname = path;
  if (route.query && raw.includes('?')) target.search = raw.slice(path.length);
  const abort = new AbortController();
  response.once('close', () => abort.abort());
  try {
    const result = await fetchRelay(target, { method: route.method, headers, body, redirect: 'manual',
      signal: AbortSignal.any([abort.signal, AbortSignal.timeout(30_000)]) });
    const varyCookie = result.headers.getSetCookie();
    const finish = (status: number) => { if (varyCookie.length) response.setHeader('Set-Cookie', varyCookie); response.writeHead(status); };
    if (varyCookie.length > 2 || varyCookie.some(c => !/^__Host-anodes_(?:session|login)=(?:[A-Za-z0-9_-]{43})?; Max-Age=(?:0|600|28800); Path=\/; Secure; HttpOnly; SameSite=Lax$/.test(c))) {
      await result.body?.cancel(); return unavailable(response);
    }
    if (result.status === 303) {
      const location = result.headers.get('location');
      await result.body?.cancel();
      if (!location || (callback ? location !== '/' : suffix !== '/auth/masuk' || !location.startsWith('https://'))) {
        return unavailable(response);
      }
      const redirect = new URL(location, origin);
      if (redirect.username || redirect.password || redirect.protocol !== 'https:') return unavailable(response);
      response.setHeader('Location', location);
      finish(303); response.end(); return;
    }
    if (result.status === 204 && suffix === '/auth/keluar') { finish(204); response.end(); return; }
    if (result.status < 200 || result.status >= 600 || result.status >= 300 && result.status < 400 ||
       !/^application\/json\b/i.test(result.headers.get('content-type') ?? '') || !result.body) {
      await result.body?.cancel(); return unavailable(response);
    }
    const reader = result.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel(); return unavailable(response); }
      chunks.push(value);
    }
    const retry = result.headers.get('retry-after');
    if (retry && /^\d{1,8}$/.test(retry)) response.setHeader('Retry-After', retry);
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    finish(result.status); response.end(Buffer.concat(chunks, size));
  } catch {
    if (!response.destroyed && !response.headersSent) unavailable(response);
  }
}
