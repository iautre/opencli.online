---
title: docker
description: Container runtime CLI — build images, run containers, mount volumes, and orchestrate services with Compose.
category: cloud
order: 18
repo: https://github.com/docker/cli
---

## Official links

| Type | Link |
|------|------|
| **Website** | [docker.com](https://www.docker.com/) |
| **Documentation** | [docs.docker.com](https://docs.docker.com/) |
| **CLI repository** | [github.com/docker/cli](https://github.com/docker/cli) |

## Overview

Docker packages an application and its dependencies into an image that runs consistently anywhere. Day-to-day work centers on `docker run`, `docker build`, `docker compose` for multi-service stacks, plus logs, exec, and cleanup commands for troubleshooting.

## Install

| Platform | Command |
|------|------|
| macOS / Windows | Install Docker Desktop (download or `brew install --cask docker`) |
| Debian / Ubuntu | Add the official Docker APT repo, then `sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin` |
| Arch Linux | `sudo pacman -S docker docker-compose` |
| Verify | `docker run --rm hello-world` |

On Linux, allow your user to run Docker without sudo (re-login required):

```bash
sudo usermod -aG docker "$USER"
```

## Common commands

| Command | Description |
|------|------|
| `docker run -d --name web -p 8080:80 nginx:alpine` | Run in background and publish a port |
| `docker run --rm -it ubuntu:24.04 bash` | Interactive container, removed on exit |
| `docker run --rm -v "$PWD":/work -w /work node:22 npm test` | Mount current directory and run a command |
| `docker run -d --name db -e POSTGRES_PASSWORD=secret -v pgdata:/var/lib/postgresql/data postgres:16` | Env vars plus a named volume |
| `docker ps` / `docker ps -a` | Running / all containers |
| `docker logs -f --tail 100 web` | Follow container logs |
| `docker exec -it web sh` | Shell into a running container |
| `docker stop web` / `docker rm web` | Stop / remove a container |
| `docker images` | List local images |
| `docker pull node:22-alpine` | Pull an image |
| `docker build -t myapp:1.0 .` | Build from `./Dockerfile` |
| `docker build -t myapp:1.0 -f Dockerfile.prod .` | Build with a specific Dockerfile |
| `docker tag myapp:1.0 registry.example.com/team/myapp:1.0` | Tag for a registry |
| `docker push registry.example.com/team/myapp:1.0` | Push to a registry |
| `docker inspect web` | Full container JSON config |
| `docker stats` | Live resource usage |
| `docker cp web:/etc/nginx/nginx.conf ./nginx.conf` | Copy files between container and host |
| `docker network ls` / `docker network create appnet` | Manage networks |
| `docker volume ls` | Manage volumes |
| `docker system df` | Disk usage breakdown |
| `docker compose up -d` | Start services in the background |
| `docker compose up -d --build` | Rebuild images and start |
| `docker compose down` | Stop and remove containers and networks (`-v` also removes volumes) |
| `docker compose logs -f web` | Follow service logs |
| `docker compose exec web sh` | Shell into a service container |
| `docker system prune` | Remove unused containers, networks, and dangling images (`-a --volumes` is aggressive — use with care) |

## Examples

```bash
# 1. Multi-stage build and run
cat > Dockerfile <<'EOF'
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
EOF
docker build -t myapp:1.0 .
docker run -d --name myapp -p 8080:80 myapp:1.0
curl -sI http://localhost:8080/

# 2. Compose stack: web + api
cat > compose.yaml <<'EOF'
services:
  web:
    build: .
    ports:
      - "8080:80"
    depends_on:
      - api
  api:
    image: node:22-alpine
    working_dir: /app
    command: node server.js
    volumes:
      - ./api:/app
      - api_node_modules:/app/node_modules
volumes:
  api_node_modules:
EOF
docker compose up -d --build
docker compose logs -f api

# 3. Throwaway PostgreSQL for local development
docker run -d --name pg-dev -p 5432:5432 \
  -e POSTGRES_PASSWORD=devpass -e POSTGRES_DB=app \
  postgres:16-alpine

# 4. Reclaim disk space safely — inspect first, prune in stages
docker system df
docker image prune
docker builder prune
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `permission denied ... docker.sock` | User not in the `docker` group: `sudo usermod -aG docker $USER`, then re-login |
| `Cannot connect to the Docker daemon` | Docker Desktop not running or `sudo systemctl start docker` |
| `port is already allocated` | Host port in use; map another one (`-p 8081:80`) or find the occupant |
| `manifest unknown` / `pull access denied` | Wrong image name/tag; private images need `docker login` |
| Container exits immediately | Check `docker ps -a` exit code and `docker logs <name>` |
| Disk filling up | Find the culprit with `docker system df`; prune carefully (`docker system prune -a --volumes`) |
| Code changes don't appear in image | Build cache hit; use `--no-cache` and review `.dockerignore` |
| Can't reach host services from inside container | Container has its own network; use `host.docker.internal` (Docker Desktop) or the host IP |

## Related tools

- `podman`: daemonless container engine
- [kubectl](https://opencli.online/en/docs/kubectl/): orchestrate containers in Kubernetes
- [wrangler](https://opencli.online/en/docs/wrangler/): deploy to Cloudflare Workers
