---
title: docker
description: 容器运行时与命令行：构建镜像、运行容器、挂载卷与用 Compose 编排多服务。
category: cloud
order: 18
repo: https://github.com/docker/cli
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [docker.com](https://www.docker.com/) |
| **官方文档** | [docs.docker.com](https://docs.docker.com/) |
| **CLI 仓库** | [github.com/docker/cli](https://github.com/docker/cli) |

## 概述

Docker 把应用及其依赖打包成镜像，在任意支持的环境中一致运行。日常最常用的是 `docker run` 启动容器、`docker build` 构建镜像、`docker compose` 编排多个服务，以及日志、exec、资源清理等排障命令。

## 安装

| 平台 | 命令 |
|------|------|
| macOS / Windows | 安装 Docker Desktop（官网下载，或 macOS `brew install --cask docker`） |
| Debian / Ubuntu | 按官方文档添加 Docker APT 源后 `sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin` |
| Arch Linux | `sudo pacman -S docker docker-compose` |
| Linux 免登录验证 | `docker run --rm hello-world` |

Linux 上把当前用户加入 `docker` 组可免 sudo（重新登录生效）：

```bash
sudo usermod -aG docker "$USER"
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `docker run -d --name web -p 8080:80 nginx:alpine` | 后台运行容器并映射端口 |
| `docker run --rm -it ubuntu:24.04 bash` | 交互式临时容器，退出即删 |
| `docker run --rm -v "$PWD":/work -w /work node:22 npm test` | 挂载当前目录执行命令 |
| `docker run -d --name db -e POSTGRES_PASSWORD=secret -v pgdata:/var/lib/postgresql/data postgres:16` | 环境变量 + 命名卷 |
| `docker ps` / `docker ps -a` | 查看运行中 / 全部容器 |
| `docker logs -f --tail 100 web` | 跟踪容器日志 |
| `docker exec -it web sh` | 进入运行中容器 |
| `docker stop web` / `docker rm web` | 停止 / 删除容器 |
| `docker images` | 列出本地镜像 |
| `docker pull node:22-alpine` | 拉取镜像 |
| `docker build -t myapp:1.0 .` | 用当前目录 Dockerfile 构建镜像 |
| `docker build -t myapp:1.0 -f Dockerfile.prod .` | 指定 Dockerfile 构建 |
| `docker tag myapp:1.0 registry.example.com/team/myapp:1.0` | 改标签用于推送 |
| `docker push registry.example.com/team/myapp:1.0` | 推送镜像到仓库 |
| `docker inspect web` | 查看容器完整 JSON 配置 |
| `docker stats` | 实时资源占用 |
| `docker cp web:/etc/nginx/nginx.conf ./nginx.conf` | 容器与宿主机互拷文件 |
| `docker network ls` / `docker network create appnet` | 管理网络 |
| `docker volume ls` | 管理数据卷 |
| `docker system df` | 查看磁盘占用明细 |
| `docker compose up -d` | 后台启动 Compose 服务 |
| `docker compose up -d --build` | 重新构建镜像并启动 |
| `docker compose down` | 停止并移除容器与网络（`-v` 一并删卷） |
| `docker compose logs -f web` | 查看服务日志 |
| `docker compose exec web sh` | 进入服务容器 |
| `docker system prune` | 清理未使用的容器、网络与悬空镜像（`-a --volumes` 更激进，慎用） |

## 实用示例

```bash
# 1. 多阶段构建前端并运行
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

# 2. compose.yaml 编排 Web + API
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

# 3. 启动临时 PostgreSQL 供本地开发
docker run -d --name pg-dev -p 5432:5432 \
  -e POSTGRES_PASSWORD=devpass -e POSTGRES_DB=app \
  postgres:16-alpine

# 4. 清理磁盘占用前先确认会删什么
docker system df
docker image prune
docker builder prune
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `permission denied ... docker.sock` | 当前用户不在 `docker` 组：`sudo usermod -aG docker $USER` 后重新登录 |
| `Cannot connect to the Docker daemon` | Docker Desktop 未启动或 `systemctl start docker` 未运行 |
| `Bind for 0.0.0.0:8080 failed: port is already allocated` | 端口被占用：用其他宿主端口（`-p 8081:80`）或查出占用进程 |
| `manifest unknown` / `pull access denied` | 镜像名或标签拼错；私有镜像需先 `docker login` |
| 容器启动后立刻退出 | `docker ps -a` 看退出码，`docker logs <name>` 查原因 |
| 磁盘空间告急 | `docker system df` 定位；谨慎执行 `docker system prune -a --volumes` |
| 改了代码镜像没更新 | 构建缓存命中；加 `--no-cache`，或检查 `.dockerignore` 未忽略所需文件 |
| 容器内访问宿主机 localhost 失败 | 容器网络独立；用 `host.docker.internal`（Docker Desktop）或宿主机 IP |

## 相关工具

- `podman`：无守护进程的容器引擎
- [kubectl](https://opencli.online/zh/docs/kubectl/)：在 Kubernetes 中编排容器
- [wrangler](https://opencli.online/zh/docs/wrangler/)：Cloudflare Workers 部署
