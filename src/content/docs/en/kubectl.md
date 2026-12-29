---
title: kubectl
description: The Kubernetes CLI — inspect resources, roll out and roll back workloads, stream logs, and debug pods.
category: cloud
order: 19
repo: https://github.com/kubernetes/kubectl
---

## Official links

| Type | Link |
|------|------|
| **Reference** | [kubernetes.io/docs/reference/kubectl](https://kubernetes.io/docs/reference/kubectl/) |
| **Cheat sheet** | [kubectl Cheat Sheet](https://kubernetes.io/docs/reference/kubectl/cheatsheet/) |
| **Repository** | [github.com/kubernetes/kubectl](https://github.com/kubernetes/kubectl) |

## Overview

`kubectl` is the command-line client for the Kubernetes API. Typical tasks: listing resources, deploying and updating workloads, reading logs, port-forwarding services locally, and diagnosing why pods fail to start. It selects clusters and credentials from contexts in `~/.kube/config`.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install kubectl` |
| Debian / Ubuntu | Add the official Kubernetes APT repo, then `sudo apt-get install -y kubectl` |
| Linux (binary) | `curl -LO "https://dl.k8s.io/release/$(curl -Ls https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"`, make executable, move to PATH |
| Windows | `winget install -e --id Kubernetes.kubectl` |

Check the client version: `kubectl version --client`.

## Cluster and contexts

| Command | Description |
|------|------|
| `kubectl config get-contexts` | List available contexts |
| `kubectl config current-context` | Show the active context |
| `kubectl config use-context prod` | Switch clusters |
| `kubectl cluster-info` | Show control-plane endpoints |
| `kubectl config view --minify` | Show config for the current context |

## Common commands

| Command | Description |
|------|------|
| `kubectl get pods -A -o wide` | Pods in all namespaces with node info |
| `kubectl get pods -n prod -w` | Watch pods as they change |
| `kubectl get deploy,svc,ingress -n prod` | Multiple resource types at once |
| `kubectl describe pod <pod> -n prod` | Detailed status and events |
| `kubectl logs <pod> -n prod -f --tail 100` | Follow logs |
| `kubectl logs <pod> -n prod --previous` | Logs from the previous (crashed) container |
| `kubectl exec -it <pod> -n prod -- sh` | Shell into a pod |
| `kubectl apply -f app.yaml` | Declarative create/update |
| `kubectl diff -f app.yaml` | Preview what would change |
| `kubectl delete -f app.yaml` | Delete resources from a manifest |
| `kubectl create deployment web --image=nginx:alpine --replicas=2` | Imperative Deployment creation |
| `kubectl scale deploy/web --replicas=4 -n prod` | Scale replicas |
| `kubectl set image deploy/web web=nginx:1.27-alpine -n prod` | Update image and trigger a rollout |
| `kubectl rollout status deploy/web -n prod` | Watch rollout progress |
| `kubectl rollout history deploy/web -n prod` | View rollout history |
| `kubectl rollout undo deploy/web -n prod` | Roll back to the previous revision |
| `kubectl rollout restart deploy/web -n prod` | Trigger a rolling restart |
| `kubectl port-forward svc/web 8080:80 -n prod` | Forward a service port to localhost |
| `kubectl top pods -n prod` | CPU/memory usage (requires metrics-server) |
| `kubectl get events -n prod --sort-by=.lastTimestamp` | Namespace events in time order |
| `kubectl auth can-i create pods -n prod` | Check permissions for the current identity |
| `kubectl explain deploy.spec.strategy` | Read field documentation |
| `kubectl api-resources` | List supported resource kinds |
| `kubectl create deploy web --image=nginx:alpine --dry-run=client -o yaml > web.yaml` | Generate a manifest template |

## Examples

```bash
# 1. Standard CrashLoopBackOff investigation
kubectl get pods -n prod
kubectl describe pod api-7d9f -n prod | tail -30
kubectl logs api-7d9f -n prod --previous --tail 100

# 2. Roll out a new image, watch it, roll back if needed
kubectl set image deploy/web web=nginx:1.27-alpine -n prod
kubectl rollout status deploy/web -n prod --timeout=120s
kubectl rollout undo deploy/web -n prod

# 3. Debug a cluster service locally
kubectl port-forward svc/web 8080:80 -n prod
# in another terminal: curl -s http://localhost:8080/

# 4. Pods in all namespaces that are not running and not completed
kubectl get pods -A --field-selector=status.phase!=Running,status.phase!=Succeeded

# 5. Clean up completed Jobs in a namespace
kubectl delete jobs -n prod --field-selector=status.successful=1
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `The connection to the server localhost:8080 was refused` | Missing kubeconfig or wrong `KUBECONFIG`; check `kubectl config get-contexts` |
| `Unauthorized` / `You must be logged in` | Expired credentials; refresh kubeconfig from your cloud CLI or OIDC |
| `Forbidden` | RBAC permissions; verify with `kubectl auth can-i <verb> <resource>` |
| `ImagePullBackOff` / `ErrImagePull` | Wrong image/tag or missing `imagePullSecrets` for private registries |
| `CrashLoopBackOff` | Application fails to start; inspect events via `describe` and logs with `--previous` |
| `OOMKilled` | Exceeded memory limit; raise `resources.limits.memory` or fix the leak |
| `top pods` reports Metrics API unavailable | metrics-server not installed in the cluster |
| `port-forward` drops | Idle or transient disconnects exit the command; rerun (use `--address 0.0.0.0` only when needed) |

## Related tools

- `helm`: package manager for Kubernetes
- `k9s`: terminal UI for Kubernetes
- `kind` / `minikube`: local test clusters
- [docker](https://opencli.online/docs/docker/): build images locally
- [jq](https://opencli.online/docs/jq/): filter `kubectl -o json` output
- [curl](https://opencli.online/docs/curl/): call the Kubernetes API directly