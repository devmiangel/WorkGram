# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

WorkGram is a web flowchart editor: no accounts, no backend, all data stays in the browser. Sprint 0 (foundation) is scaffolded: tooling, design tokens, CI workflows and two placeholder routes. The domain model, persistence and editor are not implemented yet (sprint 1 onwards, see `desarrollo/hoja-de-ruta.md`). Empty folders under `src/` hold a `.gitkeep`. The design documentation in `source of truth/` is written in Spanish.

Libraries from `arquitectura/stack.md` (Zod, Dexie, Zustand, React Flow and so on) are installed in the sprint that first uses them.

## The documentation is binding

Start at `source of truth/index.md`, which maps one file to each topic. Its rules:

- If something is not written there, it is not decided.
- Each fact is defined in one file and linked from the others. The exception is the "Datos clave" table in `index.md`: changing one of those figures means updating the table and every file that cites it.
- Important architecture decisions are recorded as an ADR in `decisiones.md` **before** being implemented. ADRs are never deleted, only marked as replaced.
- A code change that contradicts a document updates that document in the same PR.
- Links between documents are relative.

Quote the `source of truth/` path in shell commands.

## Commands

The scripts match `desarrollo/integracion-continua.md`, and CI uses them as written. CI runs Node.js 22; locally 22.22 or later is required.

| Command | Does |
| --- | --- |
| `npm run dev` | Vite dev server on `localhost:5173` |
| `npm run build` | `tsc -b && vite build` into `dist/` |
| `npm run lint` | ESLint (including `eslint-plugin-boundaries`) and `prettier --check` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest with coverage |
| `npm run size` | `size-limit` budget check |
| `npm run e2e` | Playwright on three browsers. Without `BASE_URL` it builds and serves through Wrangler; CI points it at the preview URL |
| `npm run preview:local` | Build, then `wrangler dev` (production-like routing and headers) |
| `npm run deploy` | Build, then `wrangler deploy` |

Single tests: `npx vitest run src/path/file.test.ts -t "name"` and `npx playwright test tests/e2e/file.spec.ts -g "name"`.

Unit tests sit next to their source file. Playwright tests go in `tests/e2e/`, test diagrams (including a 1,000-node one) in `tests/fixtures/`.

## Architecture

Local-first React 19 SPA with two routes: `/` (gallery of local diagrams) and `/d/:id` (editor). Layers are presentation → state → domain, with services working on the domain model.

**The `.workgram` model is the single source of truth.** It is a versioned Zod schema (`schemaVersion` plus chained migrations). Everything read from IndexedDB or imported from a file is validated against it, and imports regenerate all IDs and always create a new diagram.

**Edit flow:** canvas event → adapter in `render/reactflow/` translates it to a named command → the diagram's store applies it → zundo records history → autosave writes to IndexedDB 500 ms after the last edit, only if this tab holds the edit lock → BroadcastChannel refreshes read-only tabs.

- **State:** one Zustand store per open diagram (`createDiagramStore`), never a global "current diagram". All modifications go through commands, shared by shortcuts, menus and toolbar. Only `doc` enters history (200 steps, a whole drag is one step). Viewport changes are persisted in `doc.viewport` without creating a history step.
- **Canvas:** React Flow sits behind the `CanvasRenderer` interface so it can later be replaced by PixiJS by changing only `src/render/`.
- **Export:** generated from the model, never from the screen (`html-to-image` is rejected, ADR-007). A custom SVG serializer is the base; PNG and PDF derive from that SVG. Each format is a `FormatAdapter` in `src/services/io/`.
- **Persistence:** Dexie tables `diagrams` (gallery metadata and thumbnail), `contents` (full doc and revision) and `assets` (image blobs keyed by SHA-256; nodes hold only an `assetId`). Dexie migrations and `schemaVersion` changes must stay readable by the previous release, because a rollback does not roll back user data.
- **One editor per diagram:** Web Lock `diagram:<id>`; other tabs open read-only and can request control over the BroadcastChannel `workgram`.
- **Workers:** ELK auto-layout, imports, exports and image compression run off the main thread.

## Import boundaries

Enforced by `npm run lint` (`eslint.config.js`: `eslint-plugin-boundaries` for folders, `no-restricted-imports` for packages):

| Folder under `src/` | May import | Never imports |
| --- | --- | --- |
| `domain/` | `zod` only | React, React Flow, Dexie, browser APIs |
| `state/` | `domain/` | `render/`, `services/storage/` directly |
| `render/reactflow/` | `domain/`, `state/`, `ui/` | `services/` |
| `services/` | `domain/` | `render/`, `features/` |
| `features/` | all of the above | `@xyflow/react` |
| `ui/` | Radix, Tailwind, Lucide | `domain/`, `state/` |

`@xyflow/react` is imported only inside `src/render/reactflow/`, and its types never reach the store, persistence or export.

TypeScript stays below 6.1 (`typescript-eslint` limit). A single `tsconfig.json` covers everything, so `tsc --noEmit` checks all files. Tailwind is v4: there is no `tailwind.config`; aliases live in `src/ui/styles.css`.

## Constraints on every change

- Initial JavaScript under 350 KB compressed: split by route and lazy-load ELK, jsPDF, importers and exporters. Performance target is ≥ 55 fps with 1,000 nodes.
- Coverage of at least 90 % in `domain/` and `services/io/`.
- No hand-written colors or sizes: use the `--wg-*` tokens in `src/ui/tokens.css`. Everything works in light and dark themes, by keyboard, at WCAG AA.
- UI language is Spanish.
- The CSP in `public/_headers` allows only same-origin code and fonts. A new external source needs a justification in `decisiones.md` and an update to `operacion/cabeceras-y-cache.md`.
- Hosting is Cloudflare Workers Static Assets, not Pages (ADR-008).

File naming: React components in PascalCase, other files in kebab-case, commands as verb + object (`alignSelection`).

## Git

`main` is protected: work on `feat/`, `fix/`, `docs/` or `chore/` branches and squash-merge through a PR. Commits and PR titles use Conventional Commits with Spanish descriptions, e.g. `fix(storage): liberar el candado al cerrar la pestaña`. The full checklist for finishing a story is in `desarrollo/definicion-de-terminado.md`.
