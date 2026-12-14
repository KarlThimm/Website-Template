# Blank

Dockerized monorepo:
- Frontend: React + Vite + Tailwind + HeroUI + Apollo
- Backend: FastAPI (Python)
- Data: Postgres + Hasura GraphQL

## Setup

Create your local `.env` from the example and fill in strong values:

cp .env.example .env
# generate a value for each: openssl rand -hex 32

`.env` is git-ignored. Never commit it.

## Run

docker compose up -d --build
# wait ~10–20s for db + hasura to be ready, then:
bash scripts/configure_hasura.sh

- Frontend: http://localhost:5173
- Backend: http://localhost:8000/health
- Hasura Console: http://localhost:8080/console (admin secret in `.env`)

All ports are bound to `127.0.0.1`, so the services are only reachable from your own machine.

> Note: `configure_hasura.sh` lets the unauthenticated `public` role read and insert `athletes` rows. That's fine for local development; set up real auth and permissions before deploying anywhere.

# Replace BLANK with project name
