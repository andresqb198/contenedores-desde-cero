#!/usr/bin/env bash
# Demo en vivo: de una aplicación local a un contenedor.
# Uso: ./run-demo.sh   (desde la carpeta demo/)
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-8000}"   # PORT=8001 ./run-demo.sh si el 8000 está ocupado

step() { printf '\n\033[1;33m$ %s\033[0m\n' "$*"; }

docker rm -f demo-api >/dev/null 2>&1 || true

step "tree ."
ls -1 main.py requirements.txt Dockerfile

step "docker build -t demo-api:1.0 ."
docker build -t demo-api:1.0 . 2>&1 | grep -v -E 'gcloud|credentials|auth|^$|Please run|\$ gcloud|to obtain|If you have|to select' || true

step "docker run -d --name demo-api -p ${PORT}:8000 demo-api:1.0"
docker run -d --name demo-api -p "${PORT}:8000" demo-api:1.0

# Esperar a que la API responda (máx. ~10 s)
for _ in $(seq 1 20); do curl -fs "http://localhost:${PORT}" >/dev/null 2>&1 && break; sleep 0.5; done

step "docker ps --filter name=demo-api"
docker ps --filter name=demo-api --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}'

step "curl http://localhost:${PORT}"
curl -s "http://localhost:${PORT}"; echo

step "docker logs demo-api"
docker logs demo-api 2>&1

step "docker stop demo-api && docker rm demo-api"
docker stop demo-api >/dev/null && docker rm demo-api
