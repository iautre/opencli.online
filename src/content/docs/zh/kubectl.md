---
title: kubectl
description: Kubernetes 官方命令行：查询资源、滚动发布、回滚、日志与排障速查。
category: cloud
order: 19
repo: https://github.com/kubernetes/kubectl
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方文档** | [kubernetes.io/docs/reference/kubectl](https://kubernetes.io/docs/reference/kubectl/) |
| **速查表** | [kubectl Cheat Sheet](https://kubernetes.io/docs/reference/kubectl/cheatsheet/) |
| **开源仓库** | [github.com/kubernetes/kubectl](https://github.com/kubernetes/kubectl) |

## 概述

`kubectl` 是与 Kubernetes API Server 交互的命令行客户端。日常操作包括查看集群资源、部署与更新工作负载、查看日志、端口转发、以及定位 Pod 启动失败的原因。它读取 `~/.kube/config` 中的上下文来连接不同集群。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install kubectl` |
| Debian / Ubuntu | 按官方文档添加 Kubernetes APT 源后 `sudo apt-get install -y kubectl` |
| Linux（二进制） | `curl -LO "https://dl.k8s.io/release/$(curl -Ls https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"`，加执行权限后移到 PATH |
| Windows | `winget install -e --id Kubernetes.kubectl` |

安装后验证：`kubectl version --client`。

## 集群与上下文

| 命令 | 说明 |
|------|------|
| `kubectl config get-contexts` | 查看所有可用上下文 |
| `kubectl config current-context` | 当前上下文 |
| `kubectl config use-context prod` | 切换集群上下文 |
| `kubectl cluster-info` | 查看集群服务地址 |
| `kubectl config view --minify` | 查看当前上下文对应的配置 |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `kubectl get pods -A -o wide` | 列出所有命名空间的 Pod 与所在节点 |
| `kubectl get pods -n prod -w` | 持续观察 Pod 状态变化 |
| `kubectl get deploy,svc,ingress -n prod` | 一次查看多个资源 |
| `kubectl describe pod <pod> -n prod` | 查看事件与详细状态 |
| `kubectl logs <pod> -n prod -f --tail 100` | 跟踪日志 |
| `kubectl logs <pod> -n prod --previous` | 查看上一次（崩溃前）的日志 |
| `kubectl exec -it <pod> -n prod -- sh` | 进入容器 |
| `kubectl apply -f app.yaml` | 声明式创建 / 更新资源 |
| `kubectl diff -f app.yaml` | 查看将要发生的变化 |
| `kubectl delete -f app.yaml` | 删除清单中的资源 |
| `kubectl create deployment web --image=nginx:alpine --replicas=2` | 命令式创建 Deployment |
| `kubectl scale deploy/web --replicas=4 -n prod` | 扩缩容 |
| `kubectl set image deploy/web web=nginx:1.27-alpine -n prod` | 更新镜像触发滚动发布 |
| `kubectl rollout status deploy/web -n prod` | 观察发布进度 |
| `kubectl rollout history deploy/web -n prod` | 查看发布历史 |
| `kubectl rollout undo deploy/web -n prod` | 回滚到上一版本 |
| `kubectl rollout restart deploy/web -n prod` | 触发滚动重启 |
| `kubectl port-forward svc/web 8080:80 -n prod` | 把集群服务映射到本地端口 |
| `kubectl top pods -n prod` | 查看 CPU / 内存占用（需 metrics-server） |
| `kubectl get events -n prod --sort-by=.lastTimestamp` | 按时间查看命名空间事件 |
| `kubectl auth can-i create pods -n prod` | 检查当前身份权限 |
| `kubectl explain deploy.spec.strategy` | 速查字段文档 |
| `kubectl api-resources` | 列出集群支持的所有资源类型 |
| `kubectl create deploy web --image=nginx:alpine --dry-run=client -o yaml > web.yaml` | 干跑生成清单模板 |

## 实用示例

```bash
# 1. 排查 CrashLoopBackOff 的标准顺序
kubectl get pods -n prod
kubectl describe pod api-7d9f -n prod | tail -30
kubectl logs api-7d9f -n prod --previous --tail 100

# 2. 发布新镜像并观察，出问题立即回滚
kubectl set image deploy/web web=nginx:1.27-alpine -n prod
kubectl rollout status deploy/web -n prod --timeout=120s
kubectl rollout undo deploy/web -n prod

# 3. 本地调试集群内服务
kubectl port-forward svc/web 8080:80 -n prod
# 另一个终端：curl -s http://localhost:8080/

# 4. 所有命名空间的异常 Pod（非 Running / Completed）
kubectl get pods -A --field-selector=status.phase!=Running,status.phase!=Succeeded

# 5. 清理命名空间中已完成的 Job
kubectl delete jobs -n prod --field-selector=status.successful=1
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `The connection to the server localhost:8080 was refused` | 未配置 kubeconfig 或 `KUBECONFIG` 指错；用 `kubectl config get-contexts` 检查 |
| `Unauthorized` / `You must be logged in` | 凭证过期；重新从云厂商或 OIDC 获取 kubeconfig |
| `Forbidden` | RBAC 权限不足；用 `kubectl auth can-i <verb> <resource>` 核对 |
| `ImagePullBackOff` / `ErrImagePull` | 镜像名或标签错误、私有仓库缺 `imagePullSecrets` |
| `CrashLoopBackOff` | 应用启动失败；`describe` 看事件，`logs --previous` 看崩溃输出 |
| `OOMKilled` | 超出内存限制；提高 `resources.limits.memory` 或排查内存泄漏 |
| `top pods` 报 `Metrics API not available` | 集群未安装 metrics-server |
| `port-forward` 自动断开 | 连接空闲或瞬断会退出；重新执行，或用 `--address 0.0.0.0` 监听所有网卡（注意安全） |

## 相关工具

- `helm`：Kubernetes 包管理
- `k9s`：终端 Kubernetes 管理界面
- `kind` / `minikube`：本地创建测试集群
- [docker](https://opencli.online/zh/docs/docker/)：本地构建镜像
- [jq](https://opencli.online/zh/docs/jq/)：过滤 `kubectl -o json` 输出
- [curl](https://opencli.online/zh/docs/curl/)：直接调用 Kubernetes API