import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const HOST = process.env['HOST'] ?? '127.0.0.1';
const PORT = Number(process.env['PORT'] ?? 4173);
const DIST_DIR = path.resolve(process.cwd(), 'dist', 'perfume-ui', 'browser');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_TYPES[ext] ?? 'application/octet-stream';
}

async function resolveSafeFile(urlPathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const relativePath = decodedPath.replace(/^\/+/, '');
  const candidate = path.resolve(DIST_DIR, relativePath || 'index.html');

  if (candidate !== DIST_DIR && !candidate.startsWith(DIST_DIR + path.sep)) {
    return null;
  }

  try {
    const stat = await fs.stat(candidate);
    if (stat.isFile()) {
      return candidate;
    }
    if (stat.isDirectory()) {
      const indexInDir = path.join(candidate, 'index.html');
      const indexStat = await fs.stat(indexInDir);
      if (indexStat.isFile()) {
        return indexInDir;
      }
    }
  } catch {
    // Fall through to SPA fallback check below.
  }

  // Do not mask missing static assets (files with extensions) with index.html.
  if (path.extname(decodedPath)) {
    return undefined;
  }

  const fallbackIndex = path.join(DIST_DIR, 'index.html');
  try {
    const stat = await fs.stat(fallbackIndex);
    if (stat.isFile()) {
      return fallbackIndex;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

const server = http.createServer(async (req, res) => {
  const method = req.method ?? 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const parsedUrl = new URL(req.url ?? '/', `http://${HOST}:${PORT}`);
  const resolved = await resolveSafeFile(parsedUrl.pathname);

  if (resolved === null) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (resolved === undefined) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  try {
    const content = await fs.readFile(resolved);
    res.writeHead(200, {
      'Content-Type': getMimeType(resolved),
      'Content-Length': content.byteLength,
      'Cache-Control': 'no-store',
    });
    if (method === 'HEAD') {
      res.end();
    } else {
      res.end(content);
    }
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Serving ${DIST_DIR} at http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, closing static server...`);
  server.close(() => {
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 2000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
