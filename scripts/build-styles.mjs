import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(currentDir, '..');
const distDir = resolve(projectRoot, 'dist');

mkdirSync(distDir, { recursive: true });

for (const fileName of ['styles.css', 'foundation.css', 'components.css']) {
  const sourcePath = resolve(projectRoot, 'src', 'styles', fileName);
  const targetPath = resolve(distDir, fileName);

  if (!existsSync(sourcePath)) {
    throw new Error(`Expected style asset to exist: ${sourcePath}`);
  }

  cpSync(sourcePath, targetPath);
}
