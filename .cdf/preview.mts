import { createServer } from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { open, readFile, realpath } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';

const root = await realpath(resolve(import.meta.dirname, '..'));
const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Preview requires a valid PORT.');
}

const syncScript = '<script src="js/sinkron.js"></script>';
const syncButton = '<button data-aksi="sinkron">☁️ Sinkron…</button>';
const assetPath = /^\/(?:css\/(?:[\w-]+\/)*[\w-]+\.css|(?:js|plugin)\/(?:[\w-]+\/)*[\w-]+\.js)$/;
const contentTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
]);

function finish(response: ServerResponse, status: number): void {
  response.writeHead(status).end();
}

async function serve(request: IncomingMessage, response: ServerResponse): Promise<void> {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    return finish(response, 405);
  }

  const path = request.url?.split('?', 1)[0] ?? '';
  if (path === '/' || path === '/index.html') {
    const html = await readFile(resolve(root, 'index.html'), 'utf8');
    // Fail closed if the imported markup changes instead of serving live sync.
    if (html.split(syncScript).length !== 2 || html.split(syncButton).length !== 2) {
      throw new Error('The static app’s sync markup changed; update the Preview isolation.');
    }
    const offlineHtml = html.replace(syncScript, '').replace(syncButton,
      '<button type="button" disabled>☁️ Sinkron dinonaktifkan di Preview</button>');
    response.setHeader('Content-Security-Policy', "connect-src 'self'");
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(request.method === 'HEAD' ? undefined : offlineHtml);
    return;
  }

  const contentType = contentTypes.get(extname(path));
  if (!contentType || !assetPath.test(path) || path === '/js/sinkron.js') {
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

createServer((request, response) => {
  void serve(request, response).catch((error: unknown) => {
    if (response.destroyed) return;
    console.error({ op: 'serve-offline-preview', error });
    if (response.headersSent) response.destroy();
    else finish(response, 500);
  });
}).listen(port, '0.0.0.0', () => console.log('ANodes Preview: live sync is disabled.'));
