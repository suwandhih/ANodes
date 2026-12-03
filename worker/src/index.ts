import { createClient } from '@libsql/client/web';
import { identityProvider } from './identity.ts';
import { digest, PREFIX, reply, sealingKey } from './protocol.ts';
import { handle } from './router.ts';
import { storage, type Transaction } from './storage.ts';

interface Env {
  SYNC_ENABLED?: string;
  SYNC_ORIGINS?: string;
  SYNC_PROXY_ORIGIN?: string;
  SYNC_PROXY_PUBLIC_ORIGIN?: string;
  SYNC_PROXY_SECRET?: string;
  SYNC_SEAL_SECRET?: string;
  OIDC_ISSUER?: string;
  OIDC_CLIENT_ID?: string;
  OIDC_CLIENT_SECRET?: string;
  TURSO_URL?: string;
  TURSO_TOKEN?: string;
}

function httpsOrigin(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && value === url.origin ? value : undefined;
  } catch { return undefined; }
}
const missing = () => reply(404, { error: 'Rute tidak ditemukan.', code: 'not_found' });
const down = () => reply(503, { error: 'Sinkronisasi belum tersedia.', code: 'sync_unavailable' });

export default {
  async fetch(req: Request, env: Env) {
    const requestUrl = new URL(req.url);
    if (!requestUrl.pathname.startsWith(`${PREFIX}/`) || requestUrl.protocol !== 'https:') return missing();
    const origins = new Set((env.SYNC_ORIGINS ?? '').split(',').map(value => httpsOrigin(value.trim())).filter(Boolean));
    let origin = requestUrl.origin;
    const proxy = httpsOrigin(env.SYNC_PROXY_ORIGIN);
    if (proxy === origin) {
      // A dedicated inbound origin maps to exactly one public origin. No forwarded host is trusted.
      const publicOrigin = httpsOrigin(env.SYNC_PROXY_PUBLIC_ORIGIN);
      const secret = env.SYNC_PROXY_SECRET;
      const presented = req.headers.get('x-anodes-sync-proxy');
      if (!publicOrigin || !origins.has(publicOrigin) || publicOrigin === proxy || !secret || secret.length < 43 ||
        !presented || presented.length !== secret.length || await digest(presented) !== await digest(secret)) return missing();
      origin = publicOrigin;
    } else if (!origins.has(origin)) {
      // With no hosts configured, only harmless capability discovery is available.
      if (!origins.size && requestUrl.pathname === `${PREFIX}/status`) return handle(req, requestUrl, undefined, '');
      return missing();
    }
    const url = new URL(origin);
    url.pathname = requestUrl.pathname;
    url.search = requestUrl.search;
    const { OIDC_ISSUER: issuer, OIDC_CLIENT_ID: clientId, OIDC_CLIENT_SECRET: secret,
      SYNC_SEAL_SECRET: sealSecret, TURSO_URL: tursoUrl, TURSO_TOKEN: authToken } = env;
    if (env.SYNC_ENABLED !== 'true' || !issuer || !clientId || !secret || !sealSecret || sealSecret.length < 43 ||
      !tursoUrl || !authToken) return handle(req, url, undefined, '');

    try {
      const idp = new URL(issuer);
      const dbUrl = new URL(tursoUrl);
      if (idp.protocol !== 'https:' || idp.username || idp.password || idp.hash || idp.search ||
        !['https:', 'libsql:'].includes(dbUrl.protocol) || dbUrl.username || dbUrl.password || dbUrl.search || dbUrl.hash) return down();
      const client = createClient({ url: `https://${dbUrl.host}${dbUrl.pathname}`, authToken });
      try {
        const transaction: Transaction = async (mode, action) => {
          const tx = await client.transaction(mode);
          try {
            const result = await action(tx);
            await tx.commit();
            return result;
          } finally { tx.close(); }
        };
        // Only Cloudflare's connection metadata is used; all proxy traffic can share one bucket.
        const ip = req.headers.get('cf-connecting-ip');
        const network = ip && /^[a-f0-9:.]{1,64}$/i.test(ip) ? ip : 'unknown';
        return await handle(req, url, { db: storage(transaction), provider: identityProvider({ issuer, clientId, secret }),
          key: await sealingKey(sealSecret) }, network);
      } finally { client.close(); }
    } catch { return down(); }
  },
};
