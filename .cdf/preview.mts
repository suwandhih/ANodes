import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { open, readFile, realpath } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { configSync, proxySync } from './sync-proxy.mts';

const root = await realpath(resolve(import.meta.dirname, '..'));
const syncMarker = '<meta name="anodes-sinkron" content="off">';
const assetPath = /^\/(?:css\/(?:[\w-]+\/)*[\w-]+\.css|(?:js|plugin)\/(?:[\w-]+\/)*[\w-]+\.js)$/;
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
]);

function finish(response: ServerResponse, status: number): void {
  response.writeHead(status).end();
}

async function serve(request: IncomingMessage, response: ServerResponse, config: ReturnType<typeof configSync>,
  fetchRelay?: typeof fetch): Promise<void> {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');
  const path = request.url?.split('?', 1)[0] ?? '';
  if (path.startsWith('/api/sinkron/')) return proxySync(request, response, config, fetchRelay);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    return finish(response, 405);
  }

  if (path === '/' || path === '/index.html') {
    const html = await readFile(resolve(root, 'index.html'), 'utf8');
    if (html.split(syncMarker).length !== 2) throw new Error('Preview requires the default offline sync marker.');
    const page = config ? html.replace(syncMarker, `<meta name="anodes-sinkron" content="${config.origin}">`) : html;
    // A same-origin form POST must retain its Origin header. Do not send the
    // page URL to another origin; the callback itself still uses no-referrer.
    response.setHeader('Referrer-Policy', 'same-origin');
    response.setHeader('Content-Security-Policy', "connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self' https:");
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(request.method === 'HEAD' ? undefined : page);
    return;
  }

  const contentType = contentTypes.get(extname(path));
  if (!contentType || !assetPath.test(path)) {
    return finish(response, 404);
  }
  try {
    const candidate = resolve(root, `.${path}`);
    // Do not expose aliases to private files, even within the asset directories.
    if (await realpath(candidate) !== candidate) return finish(response, 404);
    const file = await open(candidate, 'r');
    try {
      const stat = await file.stat();
      if (!stat.isFile()) return finish(response, 404);
      response.setHeader('Content-Type', contentType);
      response.setHeader('Content-Length', stat.size);
      if (request.method === 'HEAD') return finish(response, 200);
      await pipeline(file.createReadStream({ autoClose: false }), response);
    } finally {
      await file.close();
    }
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return finish(response, 404);
    }
    throw error;
  }
}

export function createPreview(env: NodeJS.ProcessEnv, fetchRelay?: typeof fetch) {
  const config = configSync(env);
  return createServer({ requestTimeout: 30_000 }, (request, response) => {
    void serve(request, response, config, fetchRelay).catch(() => {
      if (response.destroyed) return;
      console.error({ op: 'serve-preview', status: 500 });
      if (response.headersSent) response.destroy();
      else finish(response, 500);
    });
  });
}

if (import.meta.main) {
  const port = Number(process.env.PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Preview requires a valid PORT.');
  createPreview(process.env).listen(port, '0.0.0.0', () => console.log('ANodes Preview ready.'));
}
