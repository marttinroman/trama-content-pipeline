# ADR 001: Use TRAMA Studio as an External Tool (No Fork)

- **Status:** Accepted
- **Date:** 2026-12-30

## Context
`josechkonn/trama-studio` provides strong audiovisual production workflows (`Flujo`, `3D Explicativo`, Remotion 3D, TTS, contact sheets), but does not declare an explicit open-source license (`licenseInfo: null`).

## Decision
Use TRAMA Studio strictly as an external desktop application fed by `trama-brief-flujo.md` and `trama-brief-3d.md`. Do **not** fork or redistribute its code.

## Consequences
- Zero licensing risk and zero Electron/Remotion maintenance burden.
- Briefs stay portable and reusable with any future video engine.
