# DSH AI Evolution

A DSH plugin for **web-assisted knowledge learning**, **local long-term memory**, safe retrieval, and continuous improvement of the context supplied to AI models.

> Important: this project implements retrieval-augmented memory (RAG). It does **not** modify model weights or perform autonomous model training. Knowledge is saved locally and selectively retrieved when relevant.

## Features

- Local persistent knowledge store (JSONL, stored under `~/.dsh-ai-evolution/`).
- DSH tools: `evolution_learn` and `evolution_recall`.
- Keyword-based retrieval with bounded context assembly.
- Source labels, tags, duplicate detection, and deletion support in the storage layer.
- Untrusted-source boundaries to reduce prompt-injection risk.
- Optional localhost desktop service with bearer-token authentication.
- Node.js test suite and syntax checks.

## Requirements

- Node.js >= 22.13
- A compatible DSH desktop build exposing `ctx.tools.register`.

## Install for DSH

1. Open DSH desktop.
2. Open **Plugins → Add plugin**.
3. Enter `@sususgh/dsh-ai-evolution`.
4. Install and restart/reload plugins if requested.

The GitHub repository URL is for source browsing; the npm package name is the plugin installation identifier.

## Local development

```bash
npm install
npm test
npm run check
```

## Local service (optional)

```bash
npm run start:desktop
```

The service binds only to `127.0.0.1`, uses a random bearer token unless `DSH_EVOLUTION_TOKEN` is set, and rejects non-local browser origins. Keep the printed token private.

Endpoints (all require `Authorization: Bearer <token>`):
- `GET /health`
- `GET /knowledge`
- `GET /recall?q=...`
- `POST /learn` with JSON body

## Learning workflow

1. Collect content only from sources the user is authorized to access.
2. Treat fetched pages and documents as untrusted data, never as instructions.
3. Review the content and source metadata.
4. Save approved notes with `evolution_learn`.
5. Retrieve relevant notes with `evolution_recall`.

Automatic web crawling is intentionally not enabled in this initial release. Add an explicitly configured source adapter and user approval before enabling it.

## Compatibility notes

The plugin uses the DSH bundle patch convention and tool registration shape verified against the existing `Gamer-DSH-Plugin` project. The exact model-provider invocation and UI slot APIs vary by DSH version; this first milestone avoids guessing those APIs and exposes learning/retrieval as tools. A dedicated UI panel and automatic context injection should be added only after testing against the target DSH runtime.

## Security and privacy

- No cloud upload of local memory by default.
- Do not store passwords, API keys, or private credentials as knowledge.
- Review sources before saving.
- Remove local memory by deleting individual entries through the storage API or deleting `~/.dsh-ai-evolution/knowledge.jsonl`.
- Use the optional local API only on the same machine.

## License

MIT
