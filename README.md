# Blank

Dockerized monorepo:
- Frontend: React + Vite + Tailwind + HeroUI + Apollo
- Backend: FastAPI (Python)
- Data: Postgres + Hasura GraphQL

## Run

docker compose up -d --build
# wait ~10–20s for db + hasura to be ready, then:
bash scripts/configure_hasura.sh

- Frontend: http://localhost:5173
- Backend: http://localhost:8000/health
- Hasura Console: http://localhost:8080/console (admin secret in `.env`)

# Replace BLANK with project name
