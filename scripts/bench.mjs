import { performance } from 'node:perf_hooks';
import { healMarkdown } from '../dist/index.mjs';
const truncated = '# Title\n\nHere is **bold and `code and [docs](https://example.com\n```ts\nconst x = 1;';
const iterations = 50_000;
const start = performance.now();
for (let i = 0; i < iterations; i += 1) healMarkdown(truncated);
const elapsedMs = performance.now() - start;
console.log(JSON.stringify({ workload: 'truncated md chunk x 50,000 heals', elapsedMs: Number(elapsedMs.toFixed(2)), healsPerSec: Math.round((iterations / elapsedMs) * 1000) }, null, 2));
