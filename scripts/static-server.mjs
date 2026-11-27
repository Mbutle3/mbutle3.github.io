import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';

const root = join(process.cwd(), 'dist', 'engineering-lab', 'browser');
const port = 4173;
const rootPrefix = root.endsWith(sep) ? root : `${root}${sep}`;

const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.xml', 'application/xml; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
  ['.ico', 'image/x-icon'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.pdf', 'application/pdf'],
]);

if (!existsSync(join(root, 'index.html'))) {
  console.error(`No static build at ${root}. Run npm run build first.`);
  process.exit(1);
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? '/', `http://127.0.0.1:${port}`);
  const located = locate(url.pathname);
  if (!located) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }
  response.writeHead(located.status, {
    'content-type': types.get(extname(located.file)) ?? 'application/octet-stream',
    'cache-control': 'no-cache',
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(located.file).pipe(response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Static site at http://127.0.0.1:${port}`);
});

function locate(pathname) {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const relative = decoded.replace(/^\/+/, '');
  const candidates =
    relative === ''
      ? [join(root, 'index.html')]
      : [safeJoin(relative), safeJoin(join(relative, 'index.html'))].filter((file) => file !== null);

  for (const file of candidates) {
    if (existsSync(file) && statSync(file).isFile()) return { file, status: 200 };
  }

  const fallback = join(root, '404.html');
  if (existsSync(fallback)) return { file: fallback, status: 404 };
  return null;
}

function safeJoin(relative) {
  const target = normalize(join(root, relative));
  if (target !== root && !target.startsWith(rootPrefix)) return null;
  return target;
}
