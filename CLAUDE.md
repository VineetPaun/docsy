# CLAUDE.md

Orientation for agents working in this repo. Keep this file short — it loads into every session.

## Instructions

The purpose of this file is to identify common mistakes and confusion points that agents may encounter while working on this project. If you encounter anything in the project that surprises you, add it to the "Read before writing code" traps below so future agents don't hit the same issue, keep going, and mention it in your final summary. Don't stop mid-task to report it.

Whatever code you write, make sure it's production-ready.
Maintain a proper folder structure and naming convention.
Always add comments in every file. If there is not any comment in any file or function then add it.
Always complete a given task.

ALWAYS respond in caveman skill mode (invoke `caveman` skill at session start).
ALWAYS use frontend skill while creating/editing frontend and check for responsiveness with UI in dark mode.

**ALWAYS build UI from shadcn components.** Check `components/ui/` first, then the shadcn registry — pull it in with the CLI (`bunx shadcn@latest add <name>`). ⚠️ The CLI can write `import { cn } from "cn"` and install an unrelated npm package named `cn`; after every `add`, point the import at `@/lib/utils` and `bun remove cn`. Only hand-write a component when shadcn genuinely has no equivalent, and say so when you do. Never re-implement a dialog, dropdown, tooltip, table, or form control that shadcn already ships.

**When a documented issue is fully fixed, delete the point from the markdown file** — `TODO.md`, `SECURITY.md`, or any other doc. No ✅ markers, no strikethrough, no "DONE" rows; the entry is simply removed. If a finding is only partly resolved, rewrite it to describe only the work that remains. Keep section numbers stable (never renumber — gaps mean something was closed).

Don't ever start the server or browser to verify changes after completion, as it's likely running.
Before finishing a task, run the checks in "Before you claim something works" (`bunx tsc --noEmit`, `bun test`, `bun run test:convex`) yourself. Don't wait to be asked.
Dont ever write consoles. Also remove the others if you find them.

## Working mode

- Any change touching more than 2 files: plan first. Use plan mode or `/writing-plans`, or write the plan to `docs/plans/YYYY-MM-DD-<slug>.md` before editing code.
- After I approve a plan, execute it to the end without checking in. Don't ask questions mid-run; make the reasonable call and list it under "Decisions" in the final summary.
- Run independent work as parallel subagents in one message (e.g. separate `TODO.md` items that touch different files). Work that shares a file stays sequential.
- Never discard work: no `git restore`, `git checkout -- <file>`, `git checkout HEAD`, `git reset --hard`, `git clean -f`, `git stash drop` or `git revert`. Fix forward with a new edit. If you truly need to undo, ask me first.

## What Docsy is

A NotebookLM-style RAG app. A user creates a **notebook**, adds **sources** (PDF/DOCX/TXT uploads, web URLs, YouTube videos), and chats with an LLM that answers only from those sources with inline `[1]` citations that open the cited passage. Also generates podcast-style "audio overviews."

**Stack:** Next.js 16 (App Router) · Convex (DB + file storage + reactive queries) · Clerk (auth) · Qdrant (vectors) · OpenRouter (LLM gateway) · Google Gemini (embeddings) · ElevenLabs (TTS) · Tailwind 4 + shadcn/ui · Bun.

## Commands

```bash
bun install
bunx convex dev      # terminal 1 — backend + codegen. Required; app is non-functional without it
bun dev              # terminal 2 — Next.js on :3000
bunx tsc --noEmit    # typecheck (TypeScript 7 native compiler)
bun run lint         # ⚠️ CURRENTLY CRASHES — see trap #8
bun run eval <id>    # retrieval eval against eval/questions.json (AUDIT §7)
bun run test:convex  # vitest — registered Convex functions (see below)
bun run format       # prettier — CI checks this
bun run e2e          # Playwright + the axe pass; needs a booted app
```

CI (`.github/workflows/ci.yml`) runs `tsc --noEmit`, `eslint`, `bun test` and `bun run test:convex` on push and PR — not `next build`, which needs a real Clerk key. **The `eslint` step is red on every push** until trap #8 is resolved; the rest are the signal.

**There are two test runners, and you need both.**

`bun test` covers the pure helpers in `lib/` (chunking and page attribution, magic-byte sniffing, fixed-window maths, the embeddings retry predicate, the OpenRouter catalogue filter, narration splitting, the boot env check, the source fence, the storage ceiling, the upload pool, follow-up rewriting, the snippet/blob split, the BM25 encoder and the hybrid query shape) plus, in `tests/`, the cascade and **all nine route handlers** — `chat-route.test.ts` for the streaming one, `api-routes.test.ts` for the rest. Those assert the contract the wrapper owes a caller: 401 before the handler runs, 429 before the first paid call, 403 on a notebook you do not own, 400 on bad input, 503 naming the missing variable, and a generic 500 that leaks nothing.

⚠️ **Writing a route test: spread the real module into every `mock.module`.** Bun replaces a module wholesale and the replacement outlives the file, so `mock.module("@/lib/convex-server", () => ({ requireNotebookOwner }))` deletes every other export — for every _later_ test file too. Write `({ ...convexServer, requireNotebookOwner })`. The symptom is `SyntaxError: Export named 'x' not found`, in a file that passes when run alone.

`bun run test:convex` runs **vitest**, for the registered Convex functions in `tests/convex/*.vitest.ts` — ownership on every read and write, the notebook and source caps, the storage quota, the rate limiter, webhook replay and account deletion. A second runner is unavoidable: `convex-test` needs a Vite module graph (`import.meta.glob`) and an edge-runtime VM, neither of which `bun test` provides. Specs are named `*.vitest.ts` precisely so `bun test`, which claims `*.test.ts` anywhere in the tree, does not try to run them. Neither runner needs a deployment — the schema and `convex/_generated` are committed.

`bun run e2e` is the browser layer: the landing specs and an `axe` WCAG A/AA pass over the landing page run against nothing but a booted app; the dashboard, notebook and signed-in accessibility specs skip themselves unless `E2E_CLERK_EMAIL` / `E2E_CLERK_PASSWORD` are set. Every spec runs twice, desktop and iPhone width. CI's `browser` job builds the app and runs all of this, but **only when the `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` repo secrets exist** — without them every step reports skipped with a notice rather than failing.

Still untested end-to-end: the AI paths. A green suite says the guards hold, not that retrieval retrieves.

## ⚠️ Read before writing code

These are the traps that cause agents to do the wrong thing here.

**1. Convex auth: never take a user id as an argument.** Identity comes from the verified Clerk JWT, via the helpers in `convex/lib/auth.ts` — `getUser(ctx)` in queries (returns null when anonymous), `requireUser(ctx)` in mutations (throws), plus `requireOwnedNotebook` / `requireOwnedDocument` for ownership. Convex functions are public HTTP endpoints, so a client-supplied `clerkId` lets any caller be any user; that was this repo's worst bug and it is fixed — don't reintroduce it.

⚠️ **The whole thing hangs on `CLERK_JWT_ISSUER_DOMAIN` being set on the _Convex deployment_** (`bunx convex env set …`, not `.env.local`). Missing → `ctx.auth.getUserIdentity()` is null for every request → every query returns empty and every mutation throws `Unauthenticated`. If the app looks logged-out while Clerk clearly has a session, check that first.

**2. Missing env vars fail quietly, in different ways.** `/api/chat`, `/api/web-search` and `/api/research` now return **503 naming the variable** — the fabricated "demo" responses are gone. `/api/chat` joined them — no `QDRANT_URL` or embeddings key is a 503 too, since the raw-text fallback that covered for them is gone, so **chat does not work at all without a live Qdrant**. One still degrades silently: no `ELEVENLABS_API_KEY` gives a script with no audio. Copy `.env.example` → `.env.local`; it lists every var and what breaks without it.

**3. `proxy.ts` is the middleware.** Next 16 renamed `middleware.ts` → `proxy.ts`. Don't create `middleware.ts`; it won't run. It now protects every route except the landing page and the Clerk auth pages, and returns a JSON 401 (not a redirect) for `/api/*`.

**4. `convex/_generated/` is generated output.** Committed, but never hand-edit. If `api.*` types look wrong, run `bunx convex dev` to regenerate.

**5. The dead canvas fields are mid-migration — finish it, don't shortcut it.** The canvas editor was removed in `4d9decb`; `canvasContent` / `canvasHtml` / `canvasLastEditedAt` still sit in `convex/schema.ts`. Deleting those three lines fails the push while any row still carries the field — Convex validates the rows at rest against the new schema. The migrate step is written (`internal.notebooks.clearCanvasFields`); what remains is to run it and then narrow:

```bash
bunx convex run notebooks:clearCanvasFields      # repeat until cleared: 0
bunx convex run notebooks:canvasFieldsRemaining  # expect { remaining: 0 }
```

Then delete the three fields from `convex/schema.ts`, push, and delete both functions. Until that lands, don't touch the fields.

**5b. Every API route must authenticate — and authorize.** New routes start with `requireApiAuth()` from `lib/api-auth.ts`. A session only proves the caller is _some_ user, so any route handed a `notebookId` / `documentId` from the request also calls `requireNotebookOwner()` / `requireDocumentOwner()` from `lib/convex-server.ts`. Those fail **closed** — they need a Clerk JWT template named `convex`, and without it every guarded route 403s. They also read Convex, so a caller must delete vectors _before_ the Convex row, never after (see `app/notebook/[id]/page.tsx`). A route that spends money (LLM, TTS, web search) also calls `enforceRateLimit()` from `lib/rate-limit.ts` before the first paid call — and the budget name is all the caller passes; the numbers stay server-side in `convex/users.ts`, because an argument-supplied window is one a caller can reset. Also: any route that fetches a user-supplied URL goes through `safeFetchText()` / `assertPublicUrl()` from `lib/url-guard.ts`. Never call bare `fetch()` on a URL that came from a request body. If one route calls another server-to-server, forward the caller's `cookie` header (see `/api/research`) or the inner call 401s silently.

**5c. A new file in `convex/` won't typecheck until codegen runs.** `convex/_generated/api.d.ts` lists modules explicitly, so `internal.myNewModule.foo` is a type error until `bunx convex dev` regenerates it — and codegen needs a configured deployment. Adding an export to an _existing_ module works immediately. `convex/http.ts` is exempt (it is found by convention, not through `api`). This is why `purgeVectors` lives in `convex/documents.ts` rather than its own `cleanup.ts`.

**5c-2. No hyphens in `convex/` filenames.** Convex rejects the whole push, not just the file: `InvalidConfig: lib/rate-limit-window.js is not a valid path to a Convex module`. Path components allow only alphanumerics, underscores and periods, so `convex/` uses camelCase (`rateLimitWindow.ts`) while `lib/` outside it stays kebab-case. Renaming does _not_ break `bun test` — the test imports the path directly, not through `api`.

**5d. Uploads are typed by their bytes.** `lib/file-type.ts` `sniffFileType()` decides; `file.type` is browser-supplied and ignored. **Every** upload path — including plain text, which the browser could read locally — must go through `/api/process-document`, because that route is where the sniff happens. Adding a client-side shortcut to "save a round trip" reopens the hole. The duplication that used to live here is gone: every ingestion path imports `extractTextFromFile`, `indexDocument` and the accepted-type map from `lib/source-upload.ts`. Keep it that way — one copy.

**5d-2. PDF parsing needs two things, and local dev hides the second.** (a) `serverExternalPackages` in `next.config.ts` keeps `pdf-parse`, `pdfjs-dist` and `@napi-rs/canvas` out of the bundle. (b) `app/api/process-document/route.ts` imports `pdf-parse/worker` **before** `pdf-parse`, calls `PDFParse.setWorker(getData())` and passes `CanvasFactory`. pdf.js reaches `@napi-rs/canvas` only through a dynamic require, so Vercel's file trace drops it, and `pdf.mjs` then runs `new DOMMatrix()` at import time and throws. That kills the whole route, DOCX and TXT included, with an HTML 500. It works locally because dev reads the full `node_modules`. The client shows only `Could not read <file>`: that fallback in `lib/source-upload.ts` means the route returned **non-JSON**, i.e. a crash outside the handler. To test what Vercel will ship, copy just the files in `.next/server/app/api/<route>/route.js.nft.json` into an empty folder and run there. (c) Functions run on **Node**, not Bun: there is deliberately no `vercel.json` `bunVersion`. Vercel's Bun runtime resolved pdf.js's module paths to `''` (`ResolveMessage: Cannot find module '@napi-rs/canvas' from ''`), which local Bun does not reproduce. Bun still installs and builds.

**5f. Storage is quota'd, and the counter is incremental.** `users.storageBytes` is maintained by `convex/lib/quota.ts`, not recomputed. Any new path that stores or rewrites source content must call `addStorageBytes` (and `assertStorageHeadroom` before writing), or the quota silently drifts. Size comes from `ctx.db.system.get(storageId)`, never from an argument — a client-declared size is a client-declared quota.

**5e. Four env vars live on the Convex deployment, not in `.env.local`.** `CLERK_JWT_ISSUER_DOMAIN`, `CLERK_WEBHOOK_SECRET`, `QDRANT_URL`, `QDRANT_API_KEY` (`bunx convex env set …`). Each fails silently and differently. The two that bite hardest: no registered Clerk webhook → **no `users` row is ever created, so every mutation throws "User not provisioned"**; no `QDRANT_URL` on Convex → deletes look fine but vectors survive and deleted docs return as ghost citations.

**6. `convex/` is fully typed now — keep it that way.** The `/* eslint-disable no-explicit-any */` headers and `ctx: any, args: any` annotations are gone; Convex infers both from the `args:` validators. Don't reintroduce `any` to silence an error.

**7. Prettier is installed and CI checks it.** `bun run format` before committing, or the `format:check` step fails. `convex/_generated/` and `components/ui/` are ignored on purpose — both are generated by a tool that will overwrite your formatting.

**7b. Re-skinning a shadcn primitive with Tailwind classes half-works.** `tailwind-merge` only dedupes classes with the _same_ variant, so the Button's `[a]:hover:bg-primary/80` survives your `hover:bg-x` (and wins on specificity), and Tabs' `dark:data-active:*` survives your `data-active:*`. For a full re-skin, put the rules in a scoped, **unlayered** CSS file (unlayered beats Tailwind's `@layer utilities`) — see `components/landing/catalog.css`. Portalled primitives (Tooltip, Dialog) render under `<body>`, outside that wrapper, so its CSS variables and `next/font` variable never reach them: pass the font's `.variable` and a skin class to the content and scope the tokens to both.

**8. `bun run lint` crashes, on purpose — don't "fix" it by downgrading TypeScript.** `typescript@7` is the native compiler and ships **no JS compiler API** (`typescript/lib/typescript.js` is gone; the package's only root export is a version stub). `typescript-eslint@8`, which `eslint-config-next` pulls in, `require()`s that API, so eslint dies before linting a single file with `TypeError: Cannot read properties of undefined (reading 'Cjs')`. There is no released typescript-eslint that supports TS 7 — this is upstream, not a misconfiguration, and it was accepted knowingly when TS 7 landed. Re-check `typescript-eslint`'s `typescript` peer range (`>=4.8.4 <6.1.0` as of the upgrade) before trying again. Two related consequences:

- **eslint must stay on 9.x.** eslint 10 removed the internal `FlatESLint` that `@typescript-eslint/utils` extends → `TypeError: Class extends value undefined`. Independent of the TS 7 problem; both must clear before either bump.
- **`next build` needs `experimental.useTypeScriptCli: true`** (already set in `next.config.ts`). Next can't use the missing compiler API, so it spawns the `tsc` CLI instead. Remove that flag and the build throws `TypeScript 7.0.2 does not provide the compiler API required by Next.js`.

## Layout

```
app/
  api/                  9 route handlers — all require a Clerk session; search,
                        embeddings, chat and audio-overview also verify
                        notebook/document ownership via lib/convex-server.ts.
                        models/ serves the live OpenRouter catalogue to the picker
  dashboard/            notebook list
  notebook/[id]/        main app: sources panel (left) + chat (right)
  sign-in|sign-up|...   Clerk auth pages
components/
  ui/                   shadcn primitives — add via `bunx shadcn@latest add`,
                        never hand-write; build all new UI on top of these
                        (tabs.tsx: note Radix's Tabs root ships
                        `data-horizontal:flex-col`, which out-specifies a plain
                        `md:flex-row` — see the notebook page for the override)
  landing/              the home page (Card Catalog): sections, content.ts
                        for its copy, and catalog.css, its scoped unlayered
                        skin (trap 7b) and light/dark tokens
  sources/              the sources panel, split (AUDIT §6.2) — sources-panel.tsx
                        is composition only; one file per concern plus
                        hooks/use-document-upload.ts (extract → store → index,
                        3 files in flight), hooks/use-reindex-source.ts and
                        hooks/use-audio-overview.ts
  chat/                 the chat panel, split the same way — notebook-chat.tsx
                        is composition only; hooks/use-chat.ts owns streaming
convex/
  auth.config.ts        trusts the Clerk JWT issuer — see trap #1
  http.ts               Clerk webhook (/clerk-webhook) — the ONLY writer of
                        users rows; Svix-verified
  lib/auth.ts           getUser / requireUser / requireOwned* — use these,
                        never a user id from args
  lib/cascade.ts        purgeDocument / purgeNotebook — every delete path goes
                        through here, or something gets orphaned
  lib/rateLimitWindow.ts    pure window decision, tested from lib/rate-limit.test.ts
                        (camelCase: Convex rejects hyphens in module paths)
  lib/quota.ts          storage accounting — every path that stores or frees
                        source content goes through here (trap 5f)
  notebooks.ts          notebook CRUD + clearCanvasFields, the pending
                        widen→migrate→narrow for the dead canvas fields (trap 5)
  *.ts                  schema + queries/mutations
lib/
  api-auth.ts           requireApiAuth() — the 401 guard every route calls
  env.ts                assertRequiredEnv() — called from instrumentation.ts, so
                        a missing Clerk key stops the server instead of turning
                        every request into a confusing auth failure. Only the
                        boot-required vars belong here; feature keys 503 by name
  rate-limit.ts         enforceRateLimit() — 429 guard on the paid routes;
                        budgets live in convex/users.ts, never in the caller
  convex-server.ts      requireNotebookOwner / requireDocumentOwner — the 403
                        guard for any route handed an id from the request body
  url-guard.ts          SSRF-safe fetch for user-supplied URLs
  file-type.ts          sniffFileType() — magic bytes decide an upload's type;
                        file.type is never trusted
  prompt-guard.ts       fenceSourceData() / SOURCE_DATA_RULE — source text and
                        web snippets are untrusted; they go in a <source_data>
                        block, never straight into a prompt (ROADMAP §3.4)
  tts-chunks.ts         splitForTts() / concatAudio() — narration is split into
                        ≤5,000-char ElevenLabs requests and the MP3s joined, so
                        a long script is narrated in full
  source-upload.ts      the one copy of the client ingestion helpers — accepted
                        types, extractTextFromFile(), indexDocument(). Every
                        upload path uses it (trap 5d)
  concurrency.ts        mapWithConcurrency() — bounded parallel uploads
  query-rewrite.ts      turns "what about the second one?" into a standalone
                        search query, and only when the question needs it
  convex-error.ts       convexErrorMessage() — a ConvexError's readable text is
                        on `.data`, not `.message`. Use it wherever a cap or
                        quota error reaches a toast
  mock-data.ts          dashboard placeholders when Convex isn't configured
  openrouter.ts         catalogue fetched from OpenRouter (1h cache) + chat call.
                        resolveModel() is the server-side gate on which model a
                        request may use — never trust a body-supplied slug
  embeddings.ts         Gemini embeddings (@google/genai, gemini-embedding-001
                        at 768 dims, retried on 429). Changing the model or the
                        dimensionality means bumping the Qdrant collection
                        version in BOTH lib/qdrant.ts and convex/documents.ts
  qdrant.ts             vector store + chunking. Hybrid: every point has a
                        `dense` and a `bm25` vector, fused with RRF. Changing
                        the vector layout means bumping the collection version
                        in BOTH lib/qdrant.ts and convex/documents.ts; old
                        sources then need the row's reindex action
  bm25.ts               sparse keyword vectors (hashed tokens, TF weights;
                        Qdrant applies IDF via `modifier: "idf"`)
```

**Observability, both optional and both inert unless keyed:** `SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN` (`instrumentation.ts`, `instrumentation-client.ts` — traces, replay and PII deliberately off, because this UI is full of the user's own documents) and `HELICONE_API_KEY`, which swaps OpenRouter's base URL for Helicone's pass-through gateway in `postCompletion`. No wrapper, no dependency, byte-identical requests when unset.

**Data lives in three places:** Convex (metadata + extracted text), Qdrant (vectors), Convex storage (raw files). Deletion is cascaded for you — `convex/lib/cascade.ts` (`purgeDocument` / `purgeNotebook`) covers all three plus messages and audio overviews. **Never delete a document or notebook row directly; call the cascade helper.** Vectors go via a scheduled `internal.documents.purgeVectors` action, because Convex mutations have no network access.

## Conventions

- **Components:** kebab-case files, PascalCase named exports (`export function SourcesPanel`). `audio-player.tsx` uses a default export — an outlier, don't copy it.
- **Client/server:** 28 of 38 components are `"use client"`. Landing sections, `components/ui/` primitives, and `app/layout.tsx` are server components. Pages under `dashboard/` and `notebook/` are client components that gate on `useUser()` — a pattern worth converting, not extending.
- **Imports:** `@/*` path alias.
- **Toasts:** `sonner` (`toast.success` / `.error`). Don't add another toast library.
- **Icons:** `@hugeicons/react` + `@hugeicons/core-free-icons` only — `<HugeiconsIcon icon={PlayIcon} strokeWidth={2} className="w-4 h-4" />`. `lucide-react` and `@base-ui/react` were uninstalled on 2026-08-10; don't reintroduce either.
- **Convex access:** `useQuery` / `useMutation` from `convex/react`, with `"skip"` when args aren't ready.

## Before you claim something works

- `bunx tsc --noEmit` clean, `bun test` green **and `bun run test:convex` green** — the second one is where the Convex mutations are covered. `bun run lint` cannot pass right now (trap #8) — don't treat its crash as your regression, and don't count it as evidence either way
- If you touched retrieval, ingestion, or prompts, verify end-to-end with a real upload — unit-level correctness means little here, and AI failures are silent
- Don't assert runtime behaviour you didn't execute. `node_modules` may not even be installed

## Further reading

| Doc                                | Contents                                                                                                                                                       |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [TODO.md](TODO.md)                 | The active execution list — ordered tasks with acceptance criteria and open decisions. **Start here if you're here to do work.**                               |
| [SECURITY.md](SECURITY.md)         | The reporting channel, what is in scope, and the accepted security residuals with the file that implements each decision.                                      |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Local setup, the two non-negotiable rules (no user id as a Convex argument; every route through `withApiHandler`), and the docs-are-part-of-the-change policy. |

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->
