/** Host half of the design style picker: serves preview images. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PREVIEW_DIR = path.join(HERE, 'previews');
const SLUG_RE = /^[a-z0-9][a-z0-9._-]*$/i;

function sendJson(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(payload));
}

export function apply(ctx) {
  ctx.inject(['webServer'], function registerDesignStyleRoutes(webCtx) {
    const webServer = webCtx.webServer;

    webCtx.effect(() => webServer.register({
      kind: 'exact',
      path: '/design-style-picker/preview',
      auth: 'required',
      async handler(req, res) {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405, { allow: 'GET, HEAD' });
          res.end();
          return;
        }
        try {
          const url = new URL(req.url || '', 'http://localhost');
          const slug = String(url.searchParams.get('slug') || '');
          if (!SLUG_RE.test(slug)) {
            sendJson(res, 400, { ok: false, error: 'invalid slug' });
            return;
          }
          const svg = await readFile(path.join(PREVIEW_DIR, slug + '.svg'));
          res.writeHead(200, {
            'content-type': 'image/svg+xml; charset=utf-8',
            'cache-control': 'public, max-age=3600',
            'x-content-type-options': 'nosniff',
          });
          res.end(req.method === 'HEAD' ? undefined : svg);
        } catch (error) {
          sendJson(res, 404, { ok: false, error: 'preview not found' });
        }
      },
    }), 'design-style-picker: preview route');
  });
}
