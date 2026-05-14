import { existsSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(currentDir, '..');

for (const relativePath of ['dist', 'node_modules', 'playwright-report', 'test-results', '.turbo']) {
  const targetPath = resolve(projectRoot, relativePath);

  if (existsSync(targetPath)) {
    rmSync(targetPath, { force: true, recursive: true });
  }
}
