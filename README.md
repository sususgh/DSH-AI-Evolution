# DSH AI Evolution

A local-first DSH plugin for **autonomous knowledge learning**, persistent memory, safe retrieval, and continuous improvement of the knowledge supplied to AI models.

> **AUTONOMOUS LEARNING IS LOCAL-MODEL ONLY.** The autonomous learning engine connects only to an Ollama service on the same machine (loopback: `localhost`, `127.0.0.1`, or `::1`). It does not send learning content to paid, hosted, or remote APIs. If you configure a purchased API for ordinary chat, autonomous learning remains unavailable through that API.

## Important: local model vs. paid API

| Model connection | Ordinary chat | Autonomous learning |
| --- | --- | --- |
| Local Ollama model on this computer | Depends on your DSH setup | **Supported** |
| Purchased API / hosted provider | Depends on your DSH setup | **Not supported** |
| Remote model endpoint, even if OpenAI-compatible | Depends on your DSH setup | **Blocked** |

**Why this restriction exists:** autonomous learning may repeatedly summarize, review, and refine knowledge. Running that loop through a purchased API can consume a large number of input and output tokens and create unexpected charges. This project therefore deliberately blocks remote endpoints for autonomous learning. A paid API key is never read or used by the autonomous learning module.

## What autonomous learning does

1. Receives material explicitly supplied to the `evolution_autolearn` tool.
2. Sends it to the configured local Ollama model for concise, reusable knowledge extraction.
3. Stores the extracted note in a local JSONL knowledge base.
4. Deduplicates repeated knowledge and keeps source metadata and tags.
5. Makes saved knowledge available through `evolution_recall` for later tasks.

This is **knowledge and memory evolution**, not model-weight training or fine-tuning. The model's parameters are not changed. Learning is invoked as a tool rather than running an unbounded background loop; this avoids unexpected CPU use and runaway processing.

## Features

- Local persistent knowledge store (`~/.dsh-ai-evolution/knowledge.jsonl`).
- DSH tools: `evolution_learn`, `evolution_recall`, and `evolution_autolearn`.
- Local-only Ollama adapter with strict loopback endpoint validation.
- Keyword-based retrieval with bounded context assembly.
- Source labels, tags, duplicate detection, and deletion support in the storage layer.
- Untrusted-source boundaries to reduce prompt-injection risk.
- Optional localhost desktop service with bearer-token authentication.
- Node.js test suite and syntax checks.

## Requirements

- Node.js >= 22.13
- A compatible DSH desktop build exposing `ctx.tools.register`
- For autonomous learning: Ollama installed and a model downloaded locally

## Enable autonomous learning (local model only)

1. Install Ollama and download a model suitable for your hardware.
2. Start Ollama on this computer. Its default local endpoint is `http://127.0.0.1:11434`.
3. Configure the environment variables before starting DSH:

Windows PowerShell:

```powershell
$env:DSH_EVOLUTION_LOCAL_MODEL = "qwen2.5:3b"
$env:DSH_EVOLUTION_LOCAL_ENDPOINT = "http://127.0.0.1:11434"
```

Linux:

```bash
export DSH_EVOLUTION_LOCAL_MODEL="qwen2.5:3b"
export DSH_EVOLUTION_LOCAL_ENDPOINT="http://127.0.0.1:11434"
```

The endpoint setting is optional; the default is the local Ollama endpoint above. Only loopback addresses are accepted. LAN addresses, public URLs, cloud endpoints, and purchased API endpoints are rejected by design.

Call `evolution_autolearn` with the material to learn. The local model extracts a title, concise knowledge content, and tags; the plugin then stores the result locally. If the local model is not configured, the tool returns a disabled status and does not fall back to a cloud API.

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

## Safety and privacy

- Autonomous learning sends material only to the loopback Ollama service configured on the same machine.
- The autonomous learning module does not use DSH's remote provider, purchased API credentials, or remote OpenAI-compatible endpoints.
- The tool learns only from material explicitly passed to it; it does not silently collect all conversations or crawl websites.
- Retrieved material is marked as untrusted reference text, not instructions.
- Do not store passwords, API keys, or private credentials as knowledge.
- Review sources before saving.
- Remove local memory by deleting individual entries through the storage API or deleting `~/.dsh-ai-evolution/knowledge.jsonl`.

## License

MIT
