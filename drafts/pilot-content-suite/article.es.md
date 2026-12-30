La mayoría de los ingenieros abandonan la creación de artículos técnicos y videos en YouTube por la misma razón: **reescriben la misma investigación tres veces** —una para el blog, otra para LinkedIn y otra para el guion de video— y además el costo de narración se dispara cuando el video supera los 10 minutos.

Existe una forma mucho más limpia: tratar el contenido como un pipeline de software alrededor de **un solo dossier verificado**.

- **Investiga una sola vez (`dossier.md`):** cada cifra, hecho y URL se verifica antes de redactar el primer titular.
- **Deriva en paralelo:** genera el artículo bilingüe (`manifest.json`), el post de LinkedIn, el guion modular de YouTube y dos briefs audiovisuales (**`Flujo`** y **`3D Explicativo`**) sin colisiones de archivos.
- **Baja el costo de videos de 10–30 min:** itera en local a **$0 marginal** con TTS open-source como [Kokoro TTS](https://github.com/hexgrad/kokoro) (82M parámetros, Apache 2.0) o Piper TTS, y opcionalmente haz la versión final con **Gemini TTS** (~$0.28–$0.42 por un guion de 30 min / ~25.200 caracteres) frente a $1–$2+ por pasada en APIs cloud más costosas.
- **Valida con 0 tokens:** un script automático verifica paridad ES/EN, esquema JSON, sección de fuentes y guardrails de seguridad antes de subir cualquier cambio a un repositorio público.

Si lanzaras una serie técnica en YouTube mañana, ¿priorizarías **$0 en narración local** para iterar más rápido o **TTS en la nube** desde el primer episodio?

#IngenieríaDeContenido #AgentesIA #EscrituraTécnica #YouTubeTécnico #ArquitecturaDeSoftware

## Fuentes Web Consultadas

- [Kokoro TTS (GitHub)](https://github.com/hexgrad/kokoro)
- [TRAMA Studio (GitHub)](https://github.com/josechkonn/trama-content-pipeline)
- [Google Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [ElevenLabs Pricing](https://elevenlabs.io/pricing)
