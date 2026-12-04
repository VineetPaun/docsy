# Docsy

Docsy is a document research app. Create notebooks, add documents or web sources, and ask questions answered from the notebook's indexed content with citations.

## Features

- Organize sources and saved conversations in notebooks.
- Upload PDF, DOCX, TXT, or Markdown files (up to 10 MB). Scanned PDFs without a text layer and legacy `.doc` files are not supported.
- Import article URLs and YouTube videos with available transcripts.
- Search sources with hybrid semantic and keyword retrieval, then chat with citations that link back to the source passage.
- Choose an AI model from the live OpenRouter catalogue.
- Search the web, create research reports, and generate audio overviews when the related API keys are configured.
- Sync notebook data across sessions with Convex and sign in with Clerk.

## How it works

The Next.js app uses Clerk for authentication and Convex for notebook, document, and conversation data. Uploaded files and imported web content are extracted and split into passages. Gemini creates embeddings; Qdrant stores dense vectors and BM25 sparse vectors for hybrid retrieval. Chat requests retrieve passages from the selected notebook and send those passages to the chosen OpenRouter model. Answers include citations to the retrieved passages.

```text
Browser → Next.js app/API → Convex (app data)
                       ├→ Gemini embeddings → Qdrant (source passages)
                       ├→ OpenRouter (chat and research)
                       ├→ Tavily or Serper (web search)
                       └→ ElevenLabs (audio overviews)
```

## Tech stack

- [Next.js](https://nextjs.org/) App Router, React, and TypeScript
- [Convex](https://convex.dev/) database and server functions
- [Clerk](https://clerk.com/) authentication
- [Qdrant](https://qdrant.tech/) vector database
- [Google Gemini](https://ai.google.dev/) embeddings (`gemini-embedding-001`)
- [OpenRouter](https://openrouter.ai/) model gateway
- Tailwind CSS and shadcn/ui components

## Run locally

### Prerequisites

- [Bun](https://bun.sh/)
- A Convex deployment and Clerk application
- Qdrant (local or hosted)
- API keys for OpenRouter and Google Gemini to use chat and retrieval

Web search and audio overviews are optional and need their own provider keys. See `.env.example` for the full list and for which features each variable enables.

### 1. Install dependencies and configure the app

```bash
git clone https://github.com/VineetPaun/docsy.git
cd docsy
bun install
cp .env.example .env.local
```

Fill in the Clerk keys, OpenRouter key, Google API key, and Qdrant URL in `.env.local`. `NEXT_PUBLIC_CONVEX_URL` and `CONVEX_DEPLOYMENT` are populated by the Convex CLI during setup. The Clerk keys are required for the server to start; chat and retrieval also require their provider configuration.

### 2. Configure Convex and Clerk

In one terminal, start the Convex development deployment:

```bash
bunx convex dev
```

Follow the CLI prompts to create or select a deployment. It writes the Convex URL and deployment name to `.env.local`.

In the Clerk Dashboard:

1. Create a JWT template named exactly `convex`.
2. Add a webhook for `https://<deployment>.convex.site/clerk-webhook` and subscribe to `user.created`, `user.updated`, and `user.deleted`.
3. Copy the webhook signing secret for the Convex environment configuration below.

Set the following on the Convex deployment; Convex functions do not read values from `.env.local`:

```bash
bunx convex env set CLERK_JWT_ISSUER_DOMAIN https://<your-instance>.clerk.accounts.dev
bunx convex env set CLERK_WEBHOOK_SECRET whsec_...
bunx convex env set QDRANT_URL https://<your-qdrant-instance>
bunx convex env set QDRANT_API_KEY <your-qdrant-api-key>
```

`QDRANT_API_KEY` may be omitted for a local Qdrant instance. The `convex` JWT template and Clerk webhook are needed for authenticated Convex access and for creating user records after signup.

### 3. Start Next.js

In a second terminal:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Use [`.env.example`](.env.example) as the source of truth. In brief:

| Purpose                    | Variables                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------ |
| App and authentication     | `NEXT_PUBLIC_CONVEX_URL`, `CONVEX_DEPLOYMENT`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` |
| Chat and retrieval         | `OPENROUTER_API_KEY`, `GOOGLE_API_KEY` (or `GEMINI_API_KEY`), `QDRANT_URL`, `QDRANT_API_KEY`           |
| Web search                 | `TAVILY_API_KEY` or `SERPER_API_KEY`                                                                   |
| Audio overviews            | `ELEVENLABS_API_KEY`, optionally `ELEVENLABS_VOICE_ID`                                                 |
| Monitoring and attribution | `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN`, `HELICONE_API_KEY`, `NEXT_PUBLIC_APP_URL`                      |

Sentry source-map uploads additionally use `SENTRY_ORG`, `SENTRY_PROJECT`, and `SENTRY_AUTH_TOKEN`. Clerk's Convex issuer domain, webhook secret, and Qdrant credentials belong in the Convex deployment environment, not `.env.local`.

## Project commands

| Command               | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| `bun dev`             | Start the Next.js development server                         |
| `bun run build`       | Build the production app                                     |
| `bun run start`       | Serve a production build                                     |
| `bun run lint`        | Run ESLint                                                   |
| `bun run test:convex` | Run the Vitest suite                                         |
| `bun run e2e`         | Run Playwright end-to-end tests                              |
| `bun run eval`        | Run retrieval evaluation using `eval/questions.example.json` |
