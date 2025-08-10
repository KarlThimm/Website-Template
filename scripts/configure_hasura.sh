#!/usr/bin/env bash
set -euo pipefail

HASURA_ENDPOINT="${HASURA_ENDPOINT:-http://localhost:8080}"
HASURA_ADMIN_SECRET="${HASURA_ADMIN_SECRET:-devsecret}"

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
