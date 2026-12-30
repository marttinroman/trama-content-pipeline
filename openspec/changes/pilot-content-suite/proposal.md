# Proposal: pilot-content-suite

## Why

Validate the complete `trama-content-pipeline` editorial & audiovisual workflow end-to-end using **`orq-init` + `orq-plan` + `OpenSpec` + `LLM Wiki` + `ICM` + `QMD`** and **`/researcher`**, turning one verified dossier into every target channel:
- Bilingual blog post compatible with `marttinroman.github.io/data/blog-data.js`
- LinkedIn post (ES/EN)
- Long-form YouTube script (`10–30 min`) with low-cost TTS narration strategy
- Two TRAMA Studio briefs (`Flujo` and `3D Explicativo`) plus a comparison rubric

## What Changes

- Add reusable templates (`templates/`) and `article.schema.json` matching `marttinroman.github.io`.
- Add deterministic 0-token validator (`scripts/validate-draft.ts`) and `scripts/verify.sh` levels 1–5.
- Run verified research saved under `researcher/trama-and-longform-tts.md`.
- Produce complete pilot draft under `drafts/pilot-content-suite/`.
- Document decisions in `wiki/` and publish safely as a public GitHub repository.

## Impact

- Zero runtime LLM tokens for validation (`validate-draft.ts`).
- Strict security gate prevents leaking `.env`, tokens, local paths, or heavy media into Git.
