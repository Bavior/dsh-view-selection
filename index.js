/** Host half of the design style picker: serves preview images, bundled DESIGN.md content and the Chinese style catalog. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PREVIEW_DIR = path.join(HERE, 'previews');
const DESIGN_DIR = path.join(HERE, 'design-md');
const CATALOG_ZH_FILE = path.join(HERE, 'catalog.zh.json');
const SLUG_RE = /^[a-z0-9][a-z0-9._-]*$/i;

function sendJson(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(payload));
}

function methodNotAllowed(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD') return false;
  res.writeHead(405, { allow: 'GET, HEAD' });
  res.end();
  return true;
}

function requestSlug(req) {
  const url = new URL(req.url || '', 'http://localhost');
  return String(url.searchParams.get('slug') || '');
}

export function apply(ctx) {
  ctx.inject(['webServer'], function registerDesignStyleRoutes(webCtx) {
    const webServer = webCtx.webServer;

    webCtx.effect(() => webServer.register({
      kind: 'exact',
      path: '/design-style-picker/preview',
      auth: 'required',
      async handler(req, res) {
        if (methodNotAllowed(req, res)) return;
        try {
          const slug = requestSlug(req);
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

    webCtx.effect(() => webServer.register({
      kind: 'exact',
      path: '/design-style-picker/content',
      auth: 'required',
      async handler(req, res) {
        if (methodNotAllowed(req, res)) return;
        try {
          const slug = requestSlug(req);
          if (!SLUG_RE.test(slug)) {
            sendJson(res, 400, { ok: false, error: 'invalid slug' });
            return;
          }
          const markdown = await readFile(path.join(DESIGN_DIR, slug, 'DESIGN.md'));
          res.writeHead(200, {
            'content-type': 'text/markdown; charset=utf-8',
            'cache-control': 'public, max-age=3600',
            'x-content-type-options': 'nosniff',
          });
          res.end(req.method === 'HEAD' ? undefined : markdown);
        } catch (error) {
          sendJson(res, 404, { ok: false, error: 'DESIGN.md not found' });
        }
      },
    }), 'design-style-picker: content route');

    webCtx.effect(() => webServer.register({
      kind: 'exact',
      path: '/design-style-picker/catalog-zh',
      auth: 'required',
      async handler(req, res) {
        if (methodNotAllowed(req, res)) return;
        try {
          const catalog = await readFile(CATALOG_ZH_FILE);
          res.writeHead(200, {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'public, max-age=3600',
            'x-content-type-options': 'nosniff',
          });
          res.end(req.method === 'HEAD' ? undefined : catalog);
        } catch (error) {
          sendJson(res, 404, { ok: false, error: 'catalog not found' });
        }
      },
    }), 'design-style-picker: zh catalog route');
  });
}
