Most engineers abandon technical writing and YouTube for the same reason: **they rewrite the same research three times** — once for a blog post, once for LinkedIn, and once for a video script — and then get hit with steep voiceover costs when stretching past 10 minutes.

There is a cleaner way: treat content like a software pipeline built around **one verified dossier**.

- **Research once (`dossier.md`):** every claim, metric, and URL is verified before writing a single headline.
- **Branch in parallel:** generate a bilingual blog entry (`manifest.json`), a LinkedIn post, a modular YouTube script, and audiovisual briefs (`Flujo` and `3D Explicativo`) without stepping on each other's files.
- **Keep 10–30 min narration cheap:** iterate locally at **$0 marginal cost** with open-source TTS like [Kokoro TTS](https://github.com/hexgrad/kokoro) (82M params, Apache 2.0) or Piper TTS, and optionally switch to **Gemini TTS** (~$0.28–$0.42 for a 30-min script of ~25,200 chars) instead of paying $1–$2+ per pass on higher-priced cloud APIs.
- **Validate with 0 LLM tokens:** an automated script enforces bilingual parity, schema compliance, source sections, and a strict security gate before anything reaches a public repository.

If you were launching a technical YouTube series tomorrow, would you start with **$0 local narration** to iterate faster or **cloud TTS** from day one?

#ContentEngineering #AIAgents #TechnicalWriting #YouTubeAutomation #SystemsEngineering

## Sources

- [Kokoro TTS (GitHub)](https://github.com/hexgrad/kokoro)
- [TRAMA Studio (GitHub)](https://github.com/josechkonn/trama-studio)
- [Google Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [ElevenLabs Pricing](https://elevenlabs.io/pricing)
