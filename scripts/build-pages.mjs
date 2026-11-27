import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const stashDir = path.join(rootDir, '.pages-stash');

const targets = [
  {
    src: path.join(rootDir, 'src', 'app', 'api'),
    stash: path.join(stashDir, 'api'),
  },
  {
    src: path.join(rootDir, 'src', 'middleware.ts'),
    stash: path.join(stashDir, 'middleware.ts'),
  },
];

function moveSafe(fromPath, toPath) {
  if (!fs.existsSync(fromPath)) return false;
  fs.mkdirSync(path.dirname(toPath), { recursive: true });
  try {
    fs.renameSync(fromPath, toPath);
  } catch {
    fs.cpSync(fromPath, toPath, { recursive: true });
    fs.rmSync(fromPath, { recursive: true, force: true });
  }
  return true;
}

let restored = false;
function restoreAll() {
  if (restored) return;
  restored = true;
  for (const item of targets) {
    if (fs.existsSync(item.stash) && !fs.existsSync(item.src)) {
      moveSafe(item.stash, item.src);
    }
  }
  fs.rmSync(stashDir, { recursive: true, force: true });
  fs.rmSync(path.join(rootDir, '.next', 'types'), { recursive: true, force: true });
}

process.on('SIGINT', () => {
  restoreAll();
  process.exit(130);
});
process.on('SIGTERM', () => {
  restoreAll();
  process.exit(143);
});

try {
  // Clean previous .next build artifacts so stale route types do not interfere
  fs.rmSync(path.join(rootDir, '.next'), { recursive: true, force: true });
  fs.rmSync(path.join(rootDir, 'out'), { recursive: true, force: true });
  fs.rmSync(stashDir, { recursive: true, force: true });

  for (const item of targets) {
    moveSafe(item.src, item.stash);
  }

  const nextBin = path.join(rootDir, 'node_modules', 'next', 'dist', 'bin', 'next');
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').trim();
  console.log(
    `[build:pages] Building static export for GitHub Pages (basePath: "${basePath || '/'}")...`
  );

  execFileSync(process.execPath, [nextBin, 'build'], {
    cwd: rootDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: 'true',
      NEXT_PUBLIC_STATIC_EXPORT: 'true',
      NEXT_PUBLIC_BASE_PATH: basePath,
    },
  });

  const outDir = path.join(rootDir, 'out');
  fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
  console.log('[build:pages] Static export ready in ./out');
} finally {
  restoreAll();
}
