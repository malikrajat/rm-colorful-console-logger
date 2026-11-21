/*
 * Copies the repository-level documentation and legal files into dist/ so the
 * published package is self-contained.
 *
 * Uses only node:fs (Node >= 18) so the build has no third-party dependency.
 */
import { copyFileSync, cpSync, existsSync, mkdirSync } from 'node:fs';

const DIST = 'dist';

const FILES = ['CHANGELOG.md', 'LICENSE', 'README.md', '.npmignore', '.gitignore'];

mkdirSync(DIST, { recursive: true });

for (const file of FILES) {
  if (existsSync(file)) {
    copyFileSync(file, `${DIST}/${file}`);
  }
}

if (existsSync('assets')) {
  cpSync('assets', `${DIST}/assets`, { recursive: true });
}

console.log('Extra files copied successfully!');
