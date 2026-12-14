#!/usr/bin/env bash
set -euo pipefail

# Load values from the repo's .env file if it exists (never commit .env).
ENV_FILE="$(cd "$(dirname "$0")/.." && pwd)/.env"
if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
fi

HASURA_ENDPOINT="${HASURA_ENDPOINT:-http://localhost:8080}"
HASURA_ADMIN_SECRET="${HASURA_ADMIN_SECRET:-${HASURA_GRAPHQL_ADMIN_SECRET:-}}"

if [ -z "$HASURA_ADMIN_SECRET" ]; then
  echo "Error: no Hasura admin secret set. Copy .env.example to .env and fill in HASURA_GRAPHQL_ADMIN_SECRET." >&2
  exit 1
fi

echo "Tracking table public.athletes…"
curl -sS -X POST "$HASURA_ENDPOINT/v1/metadata" \
  -H "Content-Type: application/json" \
  -H "x-hasura-admin-secret: $HASURA_ADMIN_SECRET" \
  -d '{"type":"pg_track_table","args":{"source":"default","table":{"schema":"public","name":"athletes"}}}' >/dev/null || true

echo "Granting SELECT permission to role public…"
curl -sS -X POST "$HASURA_ENDPOINT/v1/metadata" \
  -H "Content-Type: application/json" \
  -H "x-hasura-admin-secret: $HASURA_ADMIN_SECRET" \
  -d '{
    "type":"pg_create_select_permission",
    "args":{
      "source":"default",
      "table":{"schema":"public","name":"athletes"},
      "role":"public",
      "permission":{"columns":["id","name","sport","created_at"],"filter":{}}
    }
  }' >/dev/null || true

echo "Granting INSERT permission to role public…"
curl -sS -X POST "$HASURA_ENDPOINT/v1/metadata" \
  -H "Content-Type: application/json" \
  -H "x-hasura-admin-secret: $HASURA_ADMIN_SECRET" \
  -d '{
    "type":"pg_create_insert_permission",
    "args":{
      "source":"default",
      "table":{"schema":"public","name":"athletes"},
      "role":"public",
      "permission":{"check":{},"columns":["name","sport"]}
    }
  }' >/dev/null || true

echo "Done."
