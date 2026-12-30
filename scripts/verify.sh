#!/usr/bin/env bash
set -euo pipefail

LEVEL="${1:-2}"
echo "[verify] level=${LEVEL}"

case "$LEVEL" in
  1)
    echo "[verify] Level 1: JSON schema & queue syntax"
    jq empty queue.json
    jq empty templates/article.schema.json
    ;;
  2)
    echo "[verify] Level 2: validate drafts"
    bun run scripts/validate-draft.ts --all
    ;;
  3|4|5)
    echo "[verify] Level ${LEVEL}: full editorial verification"
    jq empty queue.json
    jq empty templates/article.schema.json
    bun run scripts/validate-draft.ts --all
    openspec validate --strict pilot-content-suite
    orq validate .
    ;;
  *)
    echo "Unknown verify level: $LEVEL" >&2
    exit 2
    ;;
esac
