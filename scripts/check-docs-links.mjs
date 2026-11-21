/**
 * Validates relative links and image paths in the repository documentation.
 *
 * Checks every markdown file in the repository root, plus every file in docs/
 * and examples/. External URLs (http/https/mailto) and pure anchors are
 * ignored.
 *
 *   node scripts/check-docs-links.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const ROOT = process.cwd();

const ROOT_MARKDOWN = readdirSync('.', { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => entry.name);

const FILES = [
  ...ROOT_MARKDOWN,
  ...readdirSync('docs', { recursive: true })
    .filter((entry) => String(entry).endsWith('.md'))
    .map((entry) => `docs/${String(entry).replace(/\\/g, '/')}`),
  ...readdirSync('examples', { recursive: true })
    .filter((entry) => String(entry).endsWith('.md'))
    .map((entry) => `examples/${String(entry).replace(/\\/g, '/')}`),
];

const LINK_PATTERN = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const EXTERNAL = /^(https?:|mailto:|tel:|#)/i;

let checked = 0;
const broken = [];

for (const file of FILES) {
  const absolute = resolve(ROOT, file);
  if (!existsSync(absolute)) continue;

  const content = readFileSync(absolute, 'utf8');

  for (const match of content.matchAll(LINK_PATTERN)) {
    const rawTarget = match[1];
    if (!rawTarget || EXTERNAL.test(rawTarget)) continue;

    const target = decodeURIComponent(rawTarget.split('#')[0].split('?')[0]);
    if (!target) continue;

    checked += 1;

    const resolved = resolve(dirname(absolute), target);
    if (!existsSync(resolved)) {
      broken.push(`${file} → ${rawTarget}`);
    }
  }
}

if (broken.length > 0) {
  console.error(
    `✖ ${broken.length} broken link(s) found:\n${broken.map((b) => `  - ${b}`).join('\n')}`,
  );
  process.exit(1);
}

console.log(`✓ ${checked} relative documentation link(s) verified across ${FILES.length} files.`);
