# Dossier: Multi-Channel Technical Content Pipeline (Low-Cost Long-Form Video + Blog + LinkedIn)

- **Slug:** `pilot-content-suite`
- **Date:** `2026-12-30`
- **Audience:** Software engineers, SDETs, CTOs, and technical creators building repeatable content workflows.
- **Channels:** Blog (`marttinroman.github.io`), LinkedIn (ES/EN), YouTube (10–30 min), TRAMA Studio (`Flujo` + `3D Explicativo`).

## Core Thesis
Treating technical content like software — **one verified dossier, structured specs, automated privacy/parity checks, and local-first narration** — lets a single engineer ship blog posts, LinkedIn takeaways, and 10–30 minute YouTube explainers for **under $0.50 per episode** (or **$0** locally).

## Verified Facts & Metrics
- **Kokoro TTS (82M, Apache 2.0)** and **Piper TTS (MIT)** run locally at **$0 marginal cost per character** — Source: [Kokoro TTS](https://github.com/hexgrad/kokoro).
- **Google Gemini TTS** costs roughly **$0.011–$0.0165 per 1K characters equivalent**, translating to **~$0.28–$0.42 for a 30-min script (~25,200 chars)** — Source: [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing).
- **ElevenLabs** API rates are roughly **$0.04/1K (Flash/Turbo)** to **$0.08/1K (Standard)** (~$1.01–$2.02 per 30-min script) — Source: [ElevenLabs Pricing](https://elevenlabs.io/pricing).
- **TRAMA Studio (`v1.9.1`)** offers `Flujo` and `3D Explicativo` styles and works as an external desktop tool (no license declared publicly, so used without forking) — Source: [TRAMA Studio](https://github.com/josechkonn/trama-studio).

## Key Technical Takeaways
- Separate **truth & facts (`dossier.md`)** from **channel formatting** (blog, LinkedIn, YouTube, TRAMA briefs).
- Split 10–30 min YouTube scripts into **independent 2–4 min chapters** so edits never regenerate the entire episode.
- Run a **0-token validator** (`validate-draft.ts`) checking bilingual parity, schema compliance, sources, and forbidden patterns before every push.

## Closing Question
When scaling technical education to long-form video, would you optimize first for **$0 local iteration (Kokoro/Piper)** or **maximum vocal expressiveness in the cloud (Gemini TTS / ElevenLabs)**?

## Sources
- [Kokoro TTS (GitHub)](https://github.com/hexgrad/kokoro)
- [TRAMA Studio (GitHub)](https://github.com/josechkonn/trama-studio)
- [Google Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [ElevenLabs Pricing](https://elevenlabs.io/pricing)
