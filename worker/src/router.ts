import type { Provider } from './identity.ts';
import type { Context, Storage } from './storage.ts';
import {
  ApiError, LOGIN_COOKIE, LOGIN_MS, PAGE_BYTES, PREFIX, SESSION_COOKIE, SESSION_MS, batch,
  cookie, cursorFor, denied, digest, exact, getCookie, invalid, object, pageQuery, readBody, readJson,
  reply, seal, token, tokenPattern, unavailable,
} from './protocol.ts';

type Dependencies = { db: Storage; provider: Provider; key: CryptoKey; now?: () => number };
const routes = new Map([
  [`${PREFIX}/status`, 'GET'], [`${PREFIX}/auth/masuk`, 'POST'], [`${PREFIX}/auth/callback`, 'GET'],
  [`${PREFIX}/auth/keluar`, 'POST'], [`${PREFIX}/catatan`, 'GET'], [`${PREFIX}/catatan/batch`, 'POST'],
]);
const signIn = () => new ApiError(401, 'sign_in_required', 'Masuk untuk menyinkronkan catatan.');
const failure = (error: ApiError, headers?: HeadersInit) => reply(error.status, { error: error.message, code: error.code }, headers);
const clearLogin = () => cookie(LOGIN_COOKIE, '', 0);

export async function handle(req: Request, url: URL, dependencies: Dependencies | undefined, network: string) {
  const { pathname, searchParams, origin } = url;
  const method = routes.get(pathname);
  if (!method) return failure(new ApiError(404, 'not_found', 'Rute tidak ditemukan.'));
  if (req.method !== method) return failure(new ApiError(405, 'method_not_allowed', 'Metode tidak didukung.'), { Allow: method });
  const callback = pathname === `${PREFIX}/auth/callback`;
  const status = pathname === `${PREFIX}/status`;
  try {
    const requestOrigin = req.headers.get('origin');
    if (method === 'POST' ? requestOrigin !== origin : !callback && (
      requestOrigin !== null && requestOrigin !== origin || req.headers.get('sec-fetch-site') === 'cross-site'
    )) throw denied();
    if (pathname !== `${PREFIX}/catatan` && !callback && url.search) throw invalid();
    if (!dependencies) {
      if (status) return reply(200, { status: 'unavailable' });
      throw unavailable();
    }
    const { db, provider, key } = dependencies;
    const clock = dependencies.now ?? Date.now;
    const context = async (value: string): Promise<Context> => ({ hash: await digest(value), origin, now: clock() });
    const sessionToken = getCookie(req, SESSION_COOKIE);

    if (pathname === `${PREFIX}/auth/masuk`) {
      const mode = req.headers.get('sec-fetch-mode');
      const destination = req.headers.get('sec-fetch-dest');
      if (mode !== null && mode !== 'navigate' || destination !== null && destination !== 'document') throw denied();
      if (await readBody(req, 'application/x-www-form-urlencoded', 256) !== '') throw invalid();
      const now = clock();
      const windowEnd = (Math.floor(now / LOGIN_MS) + 1) * LOGIN_MS;
      const bucket = await seal(key, `login\n${origin}\n${windowEnd}\n${network}`);
      if (!await db.reserveLogin(bucket, windowEnd, now)) {
        return failure(new ApiError(429, 'rate_limited', 'Terlalu banyak percobaan. Coba lagi nanti.'),
          { 'Retry-After': String(Math.ceil((windowEnd - now) / 1000)) });
      }
      const attempt = await provider.authorize(origin);
      const browser = token();
      await db.beginLogin({ state: attempt.state, verifier: attempt.verifier, nonce: attempt.nonce,
        browserHash: await digest(browser), origin }, clock());
      return reply(303, undefined, { Location: attempt.url.href, 'Set-Cookie': cookie(LOGIN_COOKIE, browser, LOGIN_MS / 1000) });
    }

    if (callback) {
      const destination = req.headers.get('sec-fetch-dest');
      const browser = getCookie(req, LOGIN_COOKIE);
      const state = searchParams.get('state');
      if (destination !== null && destination !== 'document' || !browser || !state || !tokenPattern.test(state) ||
        searchParams.getAll('state').length !== 1 || url.href.length > 8192) throw denied();
      const attempt = await db.consumeLogin(state, await context(browser));
      if (!attempt || searchParams.has('error') || searchParams.getAll('code').length !== 1 || !searchParams.get('code')) throw denied();
      // Preserve the actual query for the OIDC library; use the configured canonical URL, never a forwarded host.
      const session = token();
      let identity;
      try { identity = await provider.verify(url, attempt); } catch { throw denied(); }
      if (!await db.createSession(identity, await context(session), sessionToken ? await digest(sessionToken) : undefined)) throw denied();
      const headers = new Headers({ Location: '/' });
      headers.append('Set-Cookie', clearLogin());
      headers.append('Set-Cookie', cookie(SESSION_COOKIE, session, SESSION_MS / 1000));
      return reply(303, undefined, headers);
    }

    if (pathname === `${PREFIX}/auth/keluar`) {
      const body = await readJson(req, 256);
      if (!object(body) || !exact(body, [])) throw invalid();
      if (sessionToken) {
        const account = req.headers.get('x-anodes-account');
        const result = await db.revoke(await context(sessionToken), account);
        if (result === 'account_changed') throw new ApiError(409, 'account_changed', 'Akun berubah. Sesi lain tidak ditutup.');
      }
      return reply(204, undefined, { 'Set-Cookie': cookie(SESSION_COOKIE, '', 0) });
    }

    if (status) {
      const session = sessionToken ? await db.session(await context(sessionToken)) : null;
      return reply(200, session ? { ...session, status: 'signed_in', expiresAt: new Date(session.expiresAt).toISOString() }
        : { status: 'signed_out' });
    }

    if (!sessionToken) throw signIn();
    if (pathname === `${PREFIX}/catatan`) {
      const page = await db.page(await context(sessionToken), account => {
        if (req.headers.get('x-anodes-account') !== account) {
          throw new ApiError(409, 'account_changed', 'Akun berubah. Catatan tidak dibaca.');
        }
        return pageQuery(searchParams, key, account);
      });
      if (!page) throw signIn();
      return reply(200, { data: page.data, nextCursor: page.last ? await cursorFor(key, page.account, page.last) : null });
    }
    // Reject unauthenticated uploads before reading the body and check again inside the write transaction.
    const active = await db.session(await context(sessionToken));
    if (!active) throw signIn();
    const account = req.headers.get('x-anodes-account');
    if (account !== active.accountId) throw new ApiError(409, 'account_changed', 'Akun berubah. Antrean belum dikirim.');
    const notes = batch(await readJson(req, PAGE_BYTES));
    const result = await db.save(await context(sessionToken), account, notes);
    if (result.kind === 'signed_out') throw signIn();
    if (result.kind === 'account_changed') throw new ApiError(409, 'account_changed', 'Akun berubah. Antrean belum dikirim.');
    return reply(200, { results: result.results });
  } catch (error) {
    const known = error instanceof ApiError ? error : unavailable();
    return failure(known, callback ? { 'Set-Cookie': clearLogin() } : undefined);
  }
}
