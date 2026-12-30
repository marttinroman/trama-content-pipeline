## Context

`trama-content-pipeline` is an editorial and audiovisual control repo governed by `orq` (`OpenSpec + LLM Wiki + ICM + QMD`). TRAMA Studio is used strictly as an external tool (no fork, no license assumed).

## Decisions

1. **One dossier, five outputs:** blog ES/EN, `manifest.json`, LinkedIn ES/EN, YouTube long-form script (10–30 min), and dual TRAMA briefs (`Flujo` + `3D Explicativo`).
2. **Parallel DAG execution:** after `ed-02` (`dossier.md`), text (`ed-03`) and audiovisual (`ed-04`) have disjoint `owns_paths`.
3. **Low-cost TTS first:** modular 2–4 min chapters using local TTS ($0 marginal) for iteration before optional cloud narration.
4. **0-token security gate:** `scripts/validate-draft.ts` blocks unsafe content before Git push.
