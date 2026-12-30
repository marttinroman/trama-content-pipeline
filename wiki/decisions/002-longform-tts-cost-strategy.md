# ADR 002: Low-Cost Narration Strategy for 10–30 min YouTube Videos

- **Status:** Accepted
- **Date:** 2026-12-30

## Decision
1. Structure long-form scripts into independent 2–4 min chapters.
2. Iterate drafts locally at **$0 marginal cost** using **Kokoro TTS** (Apache 2.0) or **Piper TTS** (MIT).
3. Use **Gemini TTS Flash** (~$0.28–$0.42 per 30-min episode) only as an optional final cloud pass.
4. Reserve higher-cost cloud TTS (e.g., ElevenLabs) for special episodes where voice cloning is strictly required.
