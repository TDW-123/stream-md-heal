# stream-md-heal

[![CI](https://github.com/TDW-123/stream-md-heal/actions/workflows/ci.yml/badge.svg)](https://github.com/TDW-123/stream-md-heal/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

**2.5 KB zero-dependency TypeScript library & CLI that repairs truncated streaming LLM Markdown in real time with zero UI flicker.**

## Why This Exists

When LLMs stream tokens, Markdown parsers break halfway through code fences, tables, links, math blocks, and bold spans — causing flickering UI layout jumps. `stream-md-heal` closes open constructs deterministically on every chunk.

## Before / After

| Streaming chunk | Healed output |
| --- | --- |
| ```` ```ts\nconst a = 1; ```` | ```` ```ts\nconst a = 1;\n``` ```` |
| `This is **very bold` | `This is **very bold**` |
| `- [` | `- [ ]` |
| `See [docs](https://example.com` | `See [docs](https://example.com)` |

## Benchmark

Measured on Node.js (`npm run bench`):

| Workload | Bundle Size | Total Time | Throughput |
| --- | ---: | ---: | --- |
| Truncated MD chunk × 50,000 heals | 2.55 KB | 105.91 ms | **472,100 heals/sec** |

## Quick Start

```ts
import { createStreamHealer, healMarkdown } from 'stream-md-heal';

const healed = healMarkdown('Here is **bold and `code');
// "Here is **bold and `code`**"

const stream = createStreamHealer();
stream.push('```ts\nconst x = ');
stream.current(); // '```ts\nconst x = \n```'
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a healer pass in `src/healers/`.

## 15 Good First Issues

1. Add `html-tag` healer for unclosed inline `<details>`, `<span>`, `<b>` tags
2. Add `blockquote` continuation healer
3. Add `underscore-emphasis` (`__bold__` / `_italic_`) healer
4. Add `footnote` healer for dangling `[^1` references
5. Add `callout` healer for GitHub `> [!NOTE]` blocks
6. ~~Add `task-list` healer for incomplete `- [` checkboxes~~ (implemented)
7. Add `setext-heading` guard preventing bold flicker during streaming
8. Add `mermaid` fence validator/healer
9. Add Web `TransformStream` adapter (`createMarkdownHealStream()`)
10. Add React hook example in docs
11. Add `autolink` healer for incomplete `<https://...` links
12. Add nested code-fence (4-backtick) edge-case tests
13. Add escaping support for literal asterisks in math expressions
14. Add `--stream` line-by-line CLI mode
15. Add fuzz testing harness over random Markdown prefixes

## License

[MIT](LICENSE) © TDW-123
