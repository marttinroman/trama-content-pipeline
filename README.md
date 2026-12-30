# trama-content-pipeline

> Pipeline editorial y audiovisual para transformar ideas técnicas en **artículos publicados en [`marttinroman.github.io`](https://github.com/marttinroman/marttinroman.github.io)** y **videos complementarios producidos con [TRAMA Studio](https://github.com/josechkonn/trama-studio)** (usado como herramienta externa, sin *fork*).

---

## 1. Idea inicial

Publicar contenido técnico de calidad (artículos, tutoriales, casos de estudio y videos cortos) suele fragmentarse en dos flujos separados: escribir el post en Markdown por un lado, y volver a investigar, guionizar y producir un video desde cero por el otro.

Este proyecto unifica ambos entregables bajo **una sola fuente de verdad (dossier + Markdown)** conectada con:

- **OpenSpec** — Especificación de cada publicación (`proposal.md`, esquema narrativo, checklist de verificación).
- **LLM Wiki** — Notas enlazadas de temas, conceptos reutilizables y decisiones editoriales.
- **ICM (Interpretable Context Methodology)** — Estado legible (`estado.md`) y cola editorial (`queue.json`).
- **QMD** — Búsqueda semántica local (0 tokens) sobre artículos previos, notas de `wiki/` y repositorios propios.
- **TRAMA Studio (herramienta externa)** — Generación audiovisual a partir del dossier/guion ya aprobado.

---

## 2. Por qué usar TRAMA Studio como herramienta y NO hacer fork

| Criterio | Usar TRAMA Studio como herramienta externa | Hacer *fork* |
| --- | --- | --- |
| **Licencia** | Sin riesgo legal al usarlo como app local | El repositorio **`josechkonn/trama-studio` no declara licencia pública (`licenseInfo: null`)** — no conviene bifurcar ni redistribuir código sin permiso explícito del autor |
| **Mantenimiento** | Recibes releases oficiales (`v1.9.1+`) con DMG/AppImage/EXE | Debes mantener Electron 45 + React 19 + Remotion 3D + Python/Whisper/FFmpeg |
| **Alineación de stack** | Funciona con tu sesión existente de **Antigravity**, Claude Code o Codex | Te acopla a un stack audiovisual pesado innecesario para un blog estático |
| **Valor real** | Te entrega el pipeline de 11 pasos (guion, voz TTS, Remotion 3D, hoja de contactos, MP4 + portada) | Alto costo de divergencia antes de validar el flujo editorial |

> **Conclusión:** Mantén TRAMA Studio como aplicación de escritorio externa. Este repositorio solo gestiona la **preparación de fuentes, dossier, artículo Markdown, paquete de handoff para TRAMA** y la **publicación en `marttinroman.github.io`**.

---

## 3. Flujo editorial propuesto

```mermaid
flowchart LR
    A["1. Idea / Repo propio"] --> B["2. Investigación + QMD<br/>(dossier.md)"]
    B --> C["3. Artículo Markdown<br/>(marttinroman.github.io)"]
    B --> D["4. Guion / Handoff<br/>(trama-brief.md)"]
    D --> E["5. TRAMA Studio<br/>(app externa → MP4 + portada)"]
    C --> F["6. Publicación + Embed"]
    E --> F
    F --> G["7. Métricas + LLM Wiki<br/>(aprendizajes)"]
```

1. **Idea & Dossier (`dossier.md`):** Se recopilan datos reales del proyecto, capturas, código y referencias usando `qmd query` sobre tus repos locales y notas.
2. **Artículo (`article.md`):** Redacción estructurada en el formato de `marttinroman.github.io` (`blog/` / `content/`).
3. **Brief audiovisual (`trama-brief.md`):** Versión condensada del dossier con tono, duración (`16:9` o `9:16`), estilo sugerido de TRAMA (`Flujo`, `3D Explicativo`, `Tutorial Web`, etc.) y puntos clave.
4. **Producción en TRAMA Studio:** Se pega el `trama-brief.md` en la app externa, se revisa la hoja de contactos y se exporta el MP4 + portada.
5. **Publicación & Retroalimentación:** Se publica el artículo + video en el portafolio y se guardan aprendizajes (qué funcionó, retención, preguntas frecuentes) en `wiki/`.

---

## 4. Estructura objetivo del repositorio

```text
trama-content-pipeline/
├── README.md
├── estado.md                  # Tablero ICM (corriendo / detenido)
├── queue.json                 # Cola editorial (DAG de piezas)
├── openspec/                  # Especificaciones de series/publicaciones
├── wiki/                      # LLM Wiki (conceptos, tonos, aprendizajes)
├── .context/                  # Memoria compacta + journal mensual
├── drafts/                    # Piezas en preparación
│   └── <slug>/
│       ├── dossier.md
│       ├── article.md         # Formato marttinroman.github.io
│       ├── trama-brief.md     # Handoff listo para TRAMA Studio
│       └── assets/            # Capturas, portada, clips
└── scripts/
    └── verify.sh              # Validación de frontmatter, enlaces y formato
```

---

## 5. Próximos pasos sugeridos

1. Definir la plantilla de `article.md` compatible con el frontmatter de `marttinroman.github.io`.
2. Inicializar el stack con `orq-init` (`openspec/`, `wiki/`, `.context/`, `qmd`).
3. Producir una **pieza piloto** completa (p. ej. un artículo sobre `multi-agent-orchestrator` o `e2e-framework-boilerplate`) y pasar su `trama-brief.md` por TRAMA Studio.
4. Medir cuánto tiempo ahorra frente al flujo manual antes de automatizar cualquier paso adicional.
