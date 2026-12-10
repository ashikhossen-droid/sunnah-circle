import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const root = path.resolve(import.meta.dirname, '..');
const outRoot = path.join(root, '.cloudflare', 'output', 'v1');
const workerDir = path.join(outRoot, 'workers', 'default');
const bundleDir = path.join(workerDir, 'bundle');
const assetsDir = path.join(workerDir, 'assets');
const pagesDistDir = path.join(root, 'dist');
const uploadsSrc = path.resolve(root, '..', 'backend-api', 'uploads');
const uploadsDest = path.join(assetsDir, 'uploads');

fs.rmSync(path.join(root, '.cloudflare'), { recursive: true, force: true });
fs.mkdirSync(bundleDir, { recursive: true });
fs.mkdirSync(uploadsDest, { recursive: true });
fs.mkdirSync(pagesDistDir, { recursive: true });

// 1. Standalone API Worker bundle
await build({
  entryPoints: [path.join(root, 'src', 'index.js')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  mainFields: ['browser', 'module', 'main'],
  conditions: ['workerd', 'worker', 'browser', 'import'],
  minify: true,
  outfile: path.join(bundleDir, 'index.mjs')
});

// 2. Pages Advanced Mode _worker.js bundle (serves SPA + /api/* + /uploads/*)
await build({
  entryPoints: [path.join(root, 'src', 'pages-worker.js')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  mainFields: ['browser', 'module', 'main'],
  conditions: ['workerd', 'worker', 'browser', 'import'],
  minify: true,
  outfile: path.join(pagesDistDir, '_worker.js')
});

if (fs.existsSync(uploadsSrc)) {
  fs.cpSync(uploadsSrc, uploadsDest, { recursive: true });
}

fs.writeFileSync(
  path.join(outRoot, 'config.json'),
  JSON.stringify({
    producer: { name: 'cf', version: '1.0.0-rc.7' },
    buildContext: { isPreview: false }
  })
);

fs.writeFileSync(
  path.join(workerDir, 'worker.config.json'),
  JSON.stringify({
    name: 'sunnah-circle-api',
    compatibilityDate: '2026-12-10',
    compatibilityFlags: ['nodejs_compat'],
    assets: {
      notFoundHandling: 'none',
      runWorkerFirst: ['/api/*', '/']
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true }
    },
    env: {
      DB: {
        type: 'd1',
        id: '663fe97b-1179-457d-a49d-8c35533e99b1',
        name: 'sunnah-circle-db'
      },
      ASSETS: {
        type: 'assets'
      },
      JWT_SECRET: {
        type: 'secret'
      }
    },
    manifest: {
      type: 'complete',
      mainModule: 'index.mjs',
      modules: {
        'index.mjs': { type: 'esm' }
      }
    }
  })
);

console.log('Built sunnah-circle-api and Pages _worker.js successfully.');
