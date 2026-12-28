import { mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { build } from 'esbuild';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
await Promise.all([
  build({ entryPoints: ['src/index.ts'], bundle: true, platform: 'node', target: 'node20', format: 'esm', minify: true, outfile: 'dist/index.mjs' }),
  build({ entryPoints: ['src/index.ts'], bundle: true, platform: 'node', target: 'node20', format: 'cjs', minify: true, outfile: 'dist/index.cjs' }),
  build({ entryPoints: ['src/cli.ts'], bundle: true, platform: 'node', target: 'node20', format: 'esm', outfile: 'dist/cli.mjs', banner: { js: '#!/usr/bin/env node' } }),
]);
execSync('npx tsc --emitDeclarationOnly', { stdio: 'inherit' });
console.log('Built stream-md-heal');
