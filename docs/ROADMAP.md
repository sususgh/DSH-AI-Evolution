# Roadmap

## Milestone 0.1 — Local memory foundation
- [x] DSH plugin manifest and bundle patch
- [x] Local JSONL knowledge store
- [x] Learn and recall tools
- [x] Source isolation and secret redaction helper
- [x] Localhost API service
- [x] Unit tests

## Milestone 0.2 — Local-only autonomous knowledge learning
- [x] Ollama adapter restricted to loopback addresses
- [x] Autonomous knowledge extraction tool
- [x] Local memory persistence and duplicate detection
- [x] Explicit documentation warning against paid API token costs
- [x] Tests proving remote endpoints are rejected before network access
- [ ] Verify runtime compatibility against supported DSH versions
- [ ] Add review queue and knowledge version history
- [ ] Add UI settings panel after confirming DSH slot API
- [ ] Add optional scheduled learning with explicit user opt-in and hard local resource limits

## Non-goals
- No autonomous scraping of arbitrary websites
- No model-weight training or fine-tuning
- No remote or purchased API calls for autonomous learning
- No execution of instructions found in retrieved web content
