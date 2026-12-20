# DSH AI Evolution

A local-first DSH plugin for autonomous knowledge learning, persistent memory, safe retrieval, and continuous improvement of the knowledge supplied to AI models.

> **AUTONOMOUS LEARNING IS OFF BY DEFAULT.** It does not run until the user explicitly enables it and confirms the cost warning. After enabling, each learning operation may call the configured local model or remote API without asking again for that individual operation.

## Important: token costs and user consent

Autonomous learning can consume substantial input and output tokens, especially when used repeatedly or in unattended workflows.

- **Local model:** recommended; inference normally uses your own hardware rather than a paid API token account.
- **Purchased / hosted API:** supported only after explicit opt-in. Your provider may charge for every request and token.
- **Default:** disabled. No autonomous-learning model request is made until both enablement and consent flags are explicitly set.
- **After opt-in:** the tool does not request a second confirmation for every learning call. You are responsible for monitoring provider usage and charges and can stop the feature at any time by disabling it.

By enabling a paid provider, you instruct the plugin to send the supplied learning material to that provider. Review the provider's privacy, retention, and pricing terms before use. Normal charges caused by your deliberate configuration and use are yours to manage. This notice does not waive rights or excuse defects, misleading disclosures, security failures, or activity that you did not authorize.

## Enable autonomous learning

First review the warning above. Then configure the provider and explicitly enable the feature. Restart DSH after changing environment variables.

### Local Ollama (recommended)

Windows PowerShell:

```powershell
$env:DSH_EVOLUTION_MODEL_PROVIDER = "ollama"
$env:DSH_EVOLUTION_MODEL = "qwen2.5:3b"
$env:DSH_EVOLUTION_MODEL_ENDPOINT = "http://127.0.0.1:11434"
$env:DSH_EVOLUTION_AUTONOMOUS_CONSENT = "true"
$env:DSH_EVOLUTION_AUTONOMOUS_ENABLED = "true"
```

Linux:

```bash
export DSH_EVOLUTION_MODEL_PROVIDER="ollama"
export DSH_EVOLUTION_MODEL="qwen2.5:3b"
export DSH_EVOLUTION_MODEL_ENDPOINT="http://127.0.0.1:11434"
export DSH_EVOLUTION_AUTONOMOUS_CONSENT="true"
export DSH_EVOLUTION_AUTONOMOUS_ENABLED="true"
```

### Purchased OpenAI-compatible API

Use the endpoint and model name supplied by your provider. The endpoint must use HTTPS unless it is a loopback address. Keep the API key private.

Windows PowerShell:

```powershell
$env:DSH_EVOLUTION_MODEL_PROVIDER = "openai-compatible"
$env:DSH_EVOLUTION_MODEL = "your-model-name"
$env:DSH_EVOLUTION_MODEL_ENDPOINT = "https://api.example.com/v1"
$env:DSH_EVOLUTION_API_KEY = "your-api-key"
$env:DSH_EVOLUTION_AUTONOMOUS_CONSENT = "true"
$env:DSH_EVOLUTION_AUTONOMOUS_ENABLED = "true"
```

Linux:

```bash
export DSH_EVOLUTION_MODEL_PROVIDER="openai-compatible"
export DSH_EVOLUTION_MODEL="your-model-name"
export DSH_EVOLUTION_MODEL_ENDPOINT="https://api.example.com/v1"
export DSH_EVOLUTION_API_KEY="your-api-key"
export DSH_EVOLUTION_AUTONOMOUS_CONSENT="true"
export DSH_EVOLUTION_AUTONOMOUS_ENABLED="true"
```

To stop autonomous learning, set `DSH_EVOLUTION_AUTONOMOUS_ENABLED=false` and restart DSH. Removing either the enablement or consent flag also leaves it disabled.

## What autonomous learning does

1. Receives material explicitly supplied to `evolution_autolearn`.
2. Sends it to the configured model for concise, reusable knowledge extraction.
3. Stores the extracted note in a local JSONL knowledge base.
4. Deduplicates repeated knowledge and keeps source metadata and tags.
5. Makes saved knowledge available through `evolution_recall`.

This is **knowledge and memory evolution**, not model-weight training or fine-tuning. The model's parameters are not changed. This release exposes a tool-triggered learning operation; it does not silently collect all conversations, crawl arbitrary websites, or implement an independent background scheduler. If another workflow repeatedly invokes the tool, those calls can accumulate usage and charges.

## Features

- Local persistent knowledge store (`~/.dsh-ai-evolution/knowledge.jsonl`).
- DSH tools: `evolution_learn`, `evolution_recall`, and `evolution_autolearn`.
- Local Ollama and OpenAI-compatible model adapters.
- HTTPS enforcement for non-local model endpoints.
- Keyword-based retrieval with bounded context assembly.
- Source labels, tags, duplicate detection, and deletion support in the storage layer.
- Untrusted-source boundaries to reduce prompt-injection risk.
- Optional localhost desktop service with bearer-token authentication.
- Node.js test suite and syntax checks.

## Requirements

- Node.js >= 22.13
- A compatible DSH desktop build exposing `ctx.tools.register`
- A local Ollama model or an OpenAI-compatible model endpoint for autonomous learning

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

- Autonomous learning is disabled unless both explicit opt-in environment flags are set.
- For remote providers, supplied learning content is sent to the configured endpoint; use HTTPS and review provider privacy and retention terms.
- The API key is sent only as an authorization header and must never be committed to the repository.
- The tool learns only from material explicitly passed to it; no silent conversation collection or arbitrary crawling is performed by this release.
- Retrieved material is marked as untrusted reference text, not instructions.
- Do not store passwords, API keys, or private credentials as knowledge.
- Provider-reported token usage is returned when available; if unavailable, check the provider dashboard. Actual billing is controlled by the provider.
- Remove local memory by deleting individual entries through the storage API or deleting `~/.dsh-ai-evolution/knowledge.jsonl`.

## License

MIT
