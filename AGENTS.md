# AGENTS.md

This is a Prettier plugin package named `@aforemendude/prettier-plugin-wrap-comments`. It wraps eligible JavaScript and
TypeScript comments as Markdown while leaving Prettier's built-in printers in charge of normal formatting.

- The package entry point is `src/index.ts`.
- `src/plugin/` contains parser and printer integration, including delegated parsing and native-printer layout probing.
- `src/comments/wrap-comments.ts` coordinates comment rewriting. The other `src/comments/` modules handle comment
  analysis and wrapping; shared helpers live in `src/utils/`.
- `dist/` is generated output. Do not edit it by hand; run `npm run build`.

## Development Commands

- Use Node.js 22.12 or newer.
- Run `npm run format:check` to validate formatting.
- Run `npm run typecheck` to type-check the source, tests, and Vitest configuration.
- Run `npm run test` for behavior changes, or `npm run test:unit` / `npm run test:integration` for one suite.
- Run `npm run verify` before publish-oriented changes; it checks formatting, types, the build, and tests.
- If npm cannot write to its default cache, set `npm_config_cache=/tmp/npm-cache`.

## TypeScript Rules

- Do not loosen compiler options to make a change pass. Retain `strict` and `noUncheckedIndexedAccess`, and fix type
  errors with explicit guards or narrower types.
- Because `module` and `moduleResolution` are `nodenext`, internal relative imports must use `.js` specifiers even when
  importing `.ts` source files.
- Avoid comma-separated variable declarators; introduce each variable with its own `const` or `let` statement.
  Destructuring declarations are allowed.
- For multi-line strings, prefer an array of lines followed by `.join(newline)` instead of embedding line breaks or
  newline escapes in a string or template literal.

## Tests And Fixtures

- Unit tests live under `test/unit/`, import source modules directly, and generally mirror the `src/` layout.
- `test/integration/format.test.ts` runs the Prettier integration fixtures under `test/integration/fixtures/`. Each
  fixture directory must contain only `config.json`, `original.<ext>.txt`, and `expected.<ext>.txt`, where `<ext>` is
  `js`, `jsx`, `ts`, or `tsx`. Update `expectedFixtureCount` when adding a fixture, and keep the exact file-shape and
  idempotency assertions intact.
- The harness defaults to `babel` for `.js`/`.jsx` and `typescript` for `.ts`/`.tsx`. Override `parser` in `config.json`
  when needed, as the `babel-ts` fixtures do.
- Keep integration fixtures ASCII-only. Cover non-ASCII cases in unit tests with escaped characters. Keep each fixture
  narrow and behavior-specific; avoid unrelated long code lines that trigger ordinary Prettier line breaking.

## Behavior And Documentation

- Keep README behavior claims synchronized with the current source and fixtures.
- For README-only requests, stay documentation-only unless the user asks for behavior changes.
- Preserve the established skip rules for JSDoc, bang-preserved, TypeScript triple-slash, Flow type, empty, and
  directive comments, plus exact `prettier-ignore` handling, unless the task explicitly changes them.
- If parsing fails during parser preprocessing, return the preprocessed source unchanged. Keep that failure mode stable
  unless the task specifically asks otherwise.
