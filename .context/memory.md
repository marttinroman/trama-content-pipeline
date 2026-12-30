# Memoria Compacta — `trama-content-pipeline`

> Límite sugerido: ≤ 150 líneas. Histórico en `.context/journal/YYYY-MM.md`.

## Invariantes del Proyecto
- Un solo `dossier.md` verificado alimenta blog ES/EN, LinkedIn, YouTube largo (10–30 min) y briefs de TRAMA Studio (`Flujo` y `3D Explicativo`).
- TRAMA Studio se usa exclusivamente como app externa (sin *fork*).
- Todo draft debe pasar `scripts/verify.sh 5` (esquema `blog-data.js`, paridad ES/EN, fuentes y cero secretos/rutas locales).
- Multimedia pesada (`*.mp4`, `*.wav`, `*.mp3`, `drafts/*/assets/raw/`) nunca entra a Git.

## Gotchas Conocidos
- `article.en.md` exige `## Sources`; `article.es.md` exige `## Fuentes`.
- Dividir guiones de 10–30 min en capítulos de 2–4 min para evitar regenerar todo el audio al editar.
