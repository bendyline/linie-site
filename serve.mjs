#!/usr/bin/env node
// Serves this folder on localhost, the way GitHub Pages serves it, to look at the site before a
// push. Without dependencies, like the site itself: nothing to install, nothing to build.
//
//   npm run preview          serve, and open the home page
//   npm run preview:docs     serve, and open the documentation
//   npm start                serve only; PORT or a number picks the port (default 8000)
import { spawn } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname);
const args = process.argv.slice(2);
const openAt = args.indexOf('--open');
const openPath = openAt === -1 ? null : (args[openAt + 1] ?? '/');
const port = Number(process.env.PORT ?? args.find((arg) => /^\d+$/.test(arg)) ?? 8000);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

/** The file for a request, or null when the path would leave this folder. */
function fileFor(url) {
  const path = decodeURIComponent(url.split(/[?#]/)[0]);
  const file = resolve(join(root, normalize(path)));
  return file === root || file.startsWith(root + sep) ? file : null;
}

const server = createServer(async (request, response) => {
  const url = request.url ?? '/';
  const send = (status, text) => {
    response.writeHead(status, { 'content-type': 'text/plain; charset=utf-8' });
    response.end(text);
  };
  let file = fileFor(url);
  if (!file) return send(403, 'Forbidden');
  try {
    if ((await stat(file)).isDirectory()) {
      // As on GitHub Pages: a folder without its slash is sent to the address with one.
      const path = url.split(/[?#]/)[0];
      if (!path.endsWith('/')) {
        response.writeHead(301, { location: `${path}/` });
        return response.end();
      }
      file = join(file, 'index.html');
      await stat(file);
    }
  } catch {
    return send(404, `Not found: ${url}`);
  }
  response.writeHead(200, {
    'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'cache-control': 'no-cache',
  });
  createReadStream(file).pipe(response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Linie site → http://localhost:${port}/`);
  console.log(`Docs       → http://localhost:${port}/docs/`);
  if (openPath === null) return;
  const address = `http://localhost:${port}${openPath.startsWith('/') ? openPath : `/${openPath}`}`;
  const command =
    process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer' : 'xdg-open';
  spawn(command, [address], { stdio: 'ignore', detached: true }).unref();
});
