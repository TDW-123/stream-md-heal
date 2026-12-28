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

test('heals every prefix of realistic streamed Markdown without losing raw text', () => {
  const documents = [
    [
      '# Getting started',
      '',
      'Install **the package** with `npm install`.',
      'Read [the guide](https://example.com/docs) and ![diagram](diagram.png).',
      '',
      '| Command | Description |',
      '| --- | --- |',
      '| build | Compile the project |',
      '',
      '```ts',
      'const message = "Hello 🌍";',
      'console.log(message);',
      '```',
    ].join('\n'),
    [
      '## Notes',
      '',
      '- *Emphasis* and ~~obsolete~~ instructions',
      '- A nested **bold and _italic_** phrase',
      '',
      '$$',
      'E = mc^2',
      '$$',
      '',
      '> Unicode: café, தமிழ், 🎉',
    ].join('\n'),
  ];

  for (const document of documents) {
    const stream = createStreamHealer();
    assert.equal(stream.raw(), '');
    assert.equal(stream.current(), healMarkdown(''));

    for (let end = 1; end <= document.length; end += 1) {
      const prefix = document.slice(0, end);
      const healed = healMarkdown(prefix);
      assert.equal(typeof healed, 'string', `prefix length ${end}`);
      assert.equal(stream.push(document.slice(end - 1, end)), healed);
      assert.equal(stream.current(), healed);
      assert.equal(stream.raw(), prefix);
    }

    assert.equal(stream.raw(), document);
    stream.reset();
    assert.equal(stream.raw(), '');
    assert.equal(stream.current(), '');
  }
});
