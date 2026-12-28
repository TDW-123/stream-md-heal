# Contributing to stream-md-heal

## First PR in 2 Minutes
1. Create `src/healers/<name>.ts` implementing `MarkdownHealer`.
2. Register it in `src/healers/registry.ts`.
3. Add edge-case tests in `tests/heal.test.mjs`.
4. Run `npm run typecheck && npm run build && npm test`.
5. Open a PR.
