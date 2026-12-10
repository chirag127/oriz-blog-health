// Runs after `next build` (output: 'export', basePath '/blog/health').
// - Next.js 16 static export writes RSC segment prefetch files as nested folders
//   (x/__next.x/__PAGE__.txt), but the client router requests flat dotted names (x/__next.x.__PAGE__.txt).
//   A static host has no rewrite, so flatten them here (same fix as oriz-documents).
// - Checks that no HTML page points at an unprefixed /_next/ URL (every asset must be under the base path).
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BASE_PATH = '/blog/health';
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const flattened = flattenSegments(out);
const bad = htmlFiles(out).filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`Unprefixed /_next/ URLs (expected ${BASE_PATH}/_next/) in: ${bad.join(', ')}`);
  process.exit(1);
}
if (!existsSync(join(out, '404.html'))) {
  console.error('Missing out/404.html (wrangler not_found_handling "404-page" needs it).');
  process.exit(1);
}
console.log(`postbuild: flattened ${flattened} RSC segment files; all assets under ${BASE_PATH}/_next/.`);
