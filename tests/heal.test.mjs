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

test('previews task-list markers without changing later chunks', () => {
  const s = createStreamHealer();
  assert.equal(s.push('Plan:\r\n  - ['), 'Plan:\r\n  - [ ]');
  assert.equal(s.raw(), 'Plan:\r\n  - [');
  assert.equal(s.push('x'), 'Plan:\r\n  - [x]');
  assert.equal(s.push('] done'), 'Plan:\r\n  - [x] done');
  assert.equal(s.current(), s.raw());
});

test('limits checkbox completion to the last list marker', () => {
  assert.equal(healMarkdown('- ['), '- [ ]');
  assert.equal(healMarkdown('- [ '), '- [ ]');
  assert.equal(healMarkdown('- [X'), '- [X]');
  assert.equal(healMarkdown('- [ ] next'), '- [ ] next');
  assert.equal(healMarkdown('- [\nnext'), '- [\nnext');
  assert.equal(healMarkdown('not a list - ['), 'not a list - []');
  assert.equal(healMarkdown('- [docs'), '- [docs]');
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
