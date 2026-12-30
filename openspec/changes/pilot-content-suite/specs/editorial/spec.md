## ADDED Requirements

### Requirement: Single Verified Dossier
Every content piece SHALL originate from a verified `dossier.md` containing explicit source links before generating channel-specific derivatives.

#### Scenario: Complete pilot package
- **WHEN** `validate-draft.ts` checks `drafts/pilot-content-suite/`
- **THEN** `dossier.md`, `article.en.md`, `article.es.md`, `manifest.json`, `linkedin.md`, `youtube-script.md`, `trama-brief-flujo.md`, `trama-brief-3d.md`, and `trama-eval.md` MUST all exist and be non-empty.

### Requirement: Bilingual Portfolio Schema Parity
Every draft `manifest.json` SHALL match the `marttinroman.github.io/data/blog-data.js` schema with both `en` and `es` populated for `title`, `summary`, `body`, and `media`.

#### Scenario: Schema validation passes
- **WHEN** `scripts/verify.sh 5` runs
- **THEN** `manifest.json` passes all required field and bilingual parity checks.

### Requirement: Dual TRAMA Studio Experimental Briefs
The pipeline SHALL generate both `Flujo` and `3D Explicativo` briefs plus an evaluation rubric (`trama-eval.md`) without forking TRAMA Studio.

#### Scenario: Style comparison ready
- **WHEN** the pilot finishes
- **THEN** both style briefs are ready to paste into the external TRAMA Studio desktop app.

### Requirement: Fail-Closed Security Gate
The validator SHALL reject any draft containing local paths (`/Users/`), secret prefixes (`waka_`), or credential assignments (`API_KEY=`, `TOKEN=`, `SECRET_KEY=`, `PASSWORD=`).

#### Scenario: Leaked secret blocked
- **WHEN** a draft file contains a forbidden pattern
- **THEN** `scripts/validate-draft.ts` exits non-zero.
