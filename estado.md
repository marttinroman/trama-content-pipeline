---
estado: detenido
hito: hito-1
modo: hybrid
---

# Estado Operativo — trama-content-pipeline

Controla la ejecución editando `estado: corriendo` o `estado: detenido` en el encabezado YAML.

## Notas y Decisiones del Operador

_Esta sección se preserva intacta cada vez que `orq status --render` actualiza las tablas._

<!-- ORQ:BEGIN_AUTO -->
## Resumen (pilot-content-suite)

Actualizado: `2026-12-30T23:13:35Z`

| Estado | Cantidad |
| --- | ---: |
| `pending` | 0 |
| `in_progress` | 0 |
| `in_review` | 0 |
| `in_train` | 0 |
| `interrupted` | 0 |
| `blocked` | 0 |
| `done` | 5 |

## Paquetes

| ID | Estado | Tier | Intentos | Depende de | Rutas (`owns_paths`) | Título |
| --- | --- | --- | ---: | --- | --- | --- |
| `ed-01` | `done` | `critical` | 1 | - | `templates/**, scripts/validate-draft.ts, scripts/verify.sh` | Plantillas editoriales, esquema blog-data.js y validador 0 tokens |
| `ed-02` | `done` | `standard` | 1 | ed-01 | `researcher/**, drafts/pilot-content-suite/dossier.md` | Investigación verificada (TTS 10-30 min + TRAMA) y dossier |
| `ed-03` | `done` | `standard` | 1 | ed-02 | `drafts/pilot-content-suite/article.en.md, drafts/pilot-content-suite/article.es.md, drafts/pilot-content-suite/manifest.json, drafts/pilot-content-suite/linkedin.md` | Artículo ES/EN, manifest.json (blog-data.js) y post LinkedIn |
| `ed-04` | `done` | `fast` | 1 | ed-02 | `drafts/pilot-content-suite/youtube-script.md, drafts/pilot-content-suite/trama-brief-flujo.md, drafts/pilot-content-suite/trama-brief-3d.md, drafts/pilot-content-suite/trama-eval.md` | Guion YouTube 10-30 min + briefs TRAMA Flujo y 3D Explicativo |
| `ed-05` | `done` | `fast` | 1 | ed-03, ed-04 | `wiki/**, .context/memory.md` | Verify nivel 5, LLM Wiki, memoria ICM y repo público seguro |

## Pendientes bloqueantes (Nivel 5)

- Ninguno.
<!-- ORQ:END_AUTO -->
