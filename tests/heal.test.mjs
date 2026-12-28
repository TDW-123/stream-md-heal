import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { createStreamHealer, healMarkdown } from '../dist/index.mjs';

const require = createRequire(import.meta.url);

test('heals code fences, inline code, emphasis, links, tables, and math', () => {
  assert.equal(healMarkdown('```ts\nconst a = 1;'), '```ts\nconst a = 1;\n```');
  assert.equal(healMarkdown('Run `npm test'), 'Run `npm test`');
  assert.equal(healMarkdown('This is **very bold'), 'This is **very bold**');
  assert.equal(healMarkdown('This is ~~struck'), 'This is ~~struck~~');
  assert.equal(healMarkdown('See [docs](https://example.com'), 'See [docs](https://example.com)');
  assert.equal(healMarkdown('| Col A | Col B'), '| Col A | Col B |\n| --- | --- |');
  assert.equal(healMarkdown('$$\nE = mc^2'), '$$\nE = mc^2\n$$');
});

test('streams chunks progressively without mutating raw buffer and supports CJS', () => {
  const cjs = require('../dist/index.cjs');
  const s = createStreamHealer();
  assert.equal(s.push('Hello **wo'), 'Hello **wo**');
  assert.equal(s.push('rld**!'), 'Hello **world**!');
  assert.equal(s.raw(), 'Hello **world**!');
  s.reset();
  assert.equal(s.current(), '');
  assert.equal(cjs.healMarkdown('```js\n1+1'), '```js\n1+1\n```');
});
