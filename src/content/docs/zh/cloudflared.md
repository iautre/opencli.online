---
title: cloudflared
description: Cloudflare Tunnel 客户端：无需公网 IP 与端口映射，把本地服务安全暴露到互联网。
category: network
order: 17
repo: https://github.com/cloudflare/cloudflared
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/cloudflare/cloudflared](https://github.com/cloudflare/cloudflared) |
| **官方文档** | [Cloudflare Tunnel 文档](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) |

## 概述

`cloudflared` 通过出站连接在本地服务与 Cloudflare 边缘之间建立隧道。它不需要公网 IP、路由器端口映射或开放防火墙入站端口，就能把本机 HTTP / SSH / TCP 服务挂到自定义域名上，也能用一条命令生成临时公网地址做演示。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install cloudflared` |
| Debian / Ubuntu | 从 Releases 下载 `.deb` 后 `sudo dpkg -i cloudflared-linux-amd64.deb` |
| Linux 通用 | 从 Releases 下载二进制，`chmod +x` 后移到 `/usr/local/bin/` |
| Windows | `winget install --id Cloudflare.cloudflared` |
| 容器镜像 | `docker run --rm cloudflare/cloudflared:latest --version` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `cloudflared --version` | 查看版本 |
| `cloudflared tunnel login` | 浏览器授权并生成证书 `~/.cloudflared/cert.pem` |
| `cloudflared tunnel create <name>` | 创建隧道并生成凭证 JSON |
| `cloudflared tunnel list` | 列出账号下所有隧道 |
| `cloudflared tunnel info <name>` | 查看隧道连接与状态 |
| `cloudflared tunnel route dns <name> <hostname>` | 为隧道添加域名 CNAME 记录 |
| `cloudflared tunnel run <name>` | 前台运行隧道 |
| `cloudflared tunnel --url http://localhost:8080` | 创建临时公开地址（TryCloudflare，无需登录） |
| `cloudflared tunnel ingress validate` | 校验 `config.yml` 的 ingress 规则 |
| `cloudflared tunnel ingress rule <url>` | 查看某个 URL 实际命中哪条规则 |
| `cloudflared tunnel cleanup <name>` | 清理隧道的旧连接 |
| `cloudflared tunnel delete <name>` | 删除隧道 |
| `cloudflared service install` | 注册为系统服务常驻（Linux 需 sudo） |
| `cloudflared service uninstall` | 卸载系统服务 |
| `cloudflared tunnel run --token <TOKEN>` | 用控制台 Zero Trust 生成的 Token 运行 |

## 配置文件示例 `~/.cloudflared/config.yml`

```yaml
tunnel: <TUNNEL-ID>
credentials-file: /root/.cloudflared/<TUNNEL-ID>.json

ingress:
  - hostname: app.example.com
    service: http://localhost:8080
  - hostname: ssh.example.com
    service: ssh://localhost:22
  - service: http_status:404
```

> ingress 规则自上而下匹配，**最后一条必须是无 hostname 的兜底规则**（如 `http_status:404`）。配置完成后先运行 `cloudflared tunnel ingress validate`。

## 实用示例

```bash
# 1. 临时分享本地服务（生成随机 https 地址，命令保持运行）
cloudflared tunnel --url http://localhost:3000

# 2. 正式命名隧道：创建 → 绑定域名 → 校验 → 运行
cloudflared tunnel login
cloudflared tunnel create opencli-dev
cloudflared tunnel route dns opencli-dev dev.example.com
# …编辑 ~/.cloudflared/config.yml 写入 ingress…
cloudflared tunnel ingress validate
cloudflared tunnel run opencli-dev

# 3. 安装为系统服务，开机自启（先配好 config.yml）
sudo cloudflared service install
sudo systemctl status cloudflared

# 4. 在容器内使用控制台下发的 Token 运行
docker run -d --name cloudflared --restart unless-stopped \
  cloudflare/cloudflared:latest tunnel --no-autoupdate run --token "$TUNNEL_TOKEN"
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| 无法初始化隧道 / 找不到证书 | 先执行 `cloudflared tunnel login`；迁移机器时一并带上 `~/.cloudflared/cert.pem` |
| `tunnel with name already exists` | 名称重复：`cloudflared tunnel list` 查看已有隧道或换名 |
| 访问域名 1033 / 502 错误 | 隧道进程未运行或运行节点与 DNS 记录不匹配；检查 `cloudflared tunnel info` 与 systemd 状态 |
| 访问域名 404 | ingress 规则未命中或缺兜底规则；用 `cloudflared tunnel ingress rule https://域名` 验证 |
| `ingress validate` 报错 | 入口规则最后一行缺 catch-all，或 YAML 缩进错误 |
| 临时隧道（trycloudflare）连不上 | 网络无法出站访问 Cloudflare；检查代理、防火墙与 DNS |
| 服务启动权限不足 | `cloudflared service install` 需 `sudo` / 管理员权限；查看 `systemctl status cloudflared` 日志 |

## 相关工具

- [docker](https://opencli.online/zh/docs/docker/)：容器化运行 cloudflared
- [curl](https://opencli.online/zh/docs/curl/)：验证隧道后的 HTTP 响应
- `ngrok`、`frp`：同类内网穿透工具
