# Research Report: TRAMA Studio Use Cases & Low-Cost TTS for 10–30 min YouTube Videos

- **Date:** 2026-12-30
- **Purpose:** Verified technical foundation for `drafts/pilot-content-suite/`.

## 1. TRAMA Studio Integration Model
- **Repository:** `https://github.com/josechkonn/trama-studio` (`v1.9.1`).
- **License status:** No explicit OSS license declared (`licenseInfo: null`) → **use as an external desktop tool, do NOT fork or redistribute code.**
- **Capabilities usable from briefs:**
  - `Flujo` — kinetic motion graphics, numbers, diagrams, scene-to-scene transforms.
  - `3D Explicativo` — continuous camera walkthrough inside a 3D environment.
  - Supports `16:9` and `9:16`, local voice workflows, and contact-sheet review before delivery.

## 2. TTS Cost Benchmark for Long-Form Narration (10–30 min)

Assumptions: ~140 words/min, ~6 characters/word (including spaces).

| Duration | Words (est.) | Chars (est.) | Kokoro / Piper (Local) | Gemini TTS (~$0.011–$0.0165/1K) | ElevenLabs Turbo ($0.04/1K) | ElevenLabs Standard ($0.08/1K) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **10 min** | 1,400 | 8,400 | **$0.00** | ~$0.09–$0.14 | ~$0.34 | ~$0.67 |
| **15 min** | 2,100 | 12,600 | **$0.00** | ~$0.14–$0.21 | ~$0.50 | ~$1.01 |
| **20 min** | 2,800 | 16,800 | **$0.00** | ~$0.18–$0.28 | ~$0.67 | ~$1.34 |
| **30 min** | 4,200 | 25,200 | **$0.00** | ~$0.28–$0.42 | ~$1.01 | ~$2.02 |

## 3. Recommended Cost-Optimization Strategy
1. **Draft locally with Kokoro TTS (Apache 2.0, 82M params) or Piper TTS (MIT, CPU-only):** $0 marginal cost for full script iteration.
2. **Modular 2–4 min chapters:** if one chapter changes, regenerate only that audio file instead of the entire 30-min track.
3. **Optional cloud final pass:** use Gemini TTS Flash (~$0.30–$0.42 per 30-min episode) when higher conversational expressiveness is needed without ElevenLabs-level cost.

## Sources
- [Kokoro TTS (GitHub)](https://github.com/hexgrad/kokoro)
- [TRAMA Studio (GitHub)](https://github.com/josechkonn/trama-studio)
- [Google Cloud Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [ElevenLabs Pricing](https://elevenlabs.io/pricing)
