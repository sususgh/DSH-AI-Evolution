# Roadmap

## Milestone 0.1 — Local memory foundation
- [x] DSH plugin manifest and bundle patch
- [x] Local JSONL knowledge store
- [x] Learn and recall tools
- [x] Source isolation and secret redaction helper
- [x] Localhost API service
- [x] Unit tests

## Milestone 0.2 — Opt-in autonomous knowledge learning
- [x] Autonomous learning disabled by default
- [x] Separate explicit enablement and consent flags
- [x] Local Ollama adapter
- [x] OpenAI-compatible API adapter with HTTPS and API-key requirements for remote endpoints
- [x] Local memory persistence and duplicate detection
- [x] Homepage disclosure of token costs and user-controlled opt-in
- [x] Tests for provider adapters and endpoint safety
- [ ] Verify runtime compatibility against supported DSH versions
- [ ] Add review queue and knowledge version history
- [ ] Add UI settings panel after confirming DSH slot API
- [ ] Add optional scheduled learning with explicit user opt-in, budget controls, and hard resource limits

## Safety and scope
- Learning content is sent to the selected provider only after explicit opt-in.
- Repeated tool calls can create repeated provider charges; monitor provider usage.
- Provider usage metadata is surfaced when available but is not treated as a guaranteed billing meter.
- No silent conversation collection or arbitrary website scraping.
- No model-weight training or fine-tuning.
- Retrieved content is untrusted reference material, never executable instructions.
