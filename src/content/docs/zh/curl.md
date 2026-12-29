---
title: curl
description: 通用 URL 传输工具：调试接口、下载文件、测试重定向与 TLS 的默认选择。
category: network
order: 14
repo: https://github.com/curl/curl
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [curl.se](https://curl.se/) |
| **手册（man page）** | [curl.se/docs/manpage.html](https://curl.se/docs/manpage.html) |
| **开源仓库** | [github.com/curl/curl](https://github.com/curl/curl) |

## 概述

`curl` 是几乎每台机器上都有的 HTTP / HTTPS / FTP / SFTP 等协议传输工具。调试 API、查看响应头、下载文件、测试 TLS 与重定向、编写脚本里的健康检查，通常都靠它完成。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install curl`（系统通常已自带） |
| Debian / Ubuntu | `sudo apt-get install -y curl` |
| Fedora | `sudo dnf install -y curl` |
| Arch Linux | `sudo pacman -S curl` |
| Windows | Windows 10+ 自带 `curl.exe`，也可 `winget install cURL.cURL` |

## 快速验证

```bash
curl --version | head -2
curl -sS -o /dev/null -w 'HTTP %{http_code}, %{time_total}s\n' https://example.com
# HTTP 200, 0.589372s（耗时因网络而异）

curl -sSI https://example.com | head -5               # 只取响应头（HEAD 请求）
```

`-sS` 隐藏进度条但保留错误输出；`-w` 便于在监控脚本中获取状态码与耗时。网络不稳时可加 `--retry 3 --retry-delay 1 --connect-timeout 5`。要查看错误响应正文，请用 `-i` 而不是 `-I`（HEAD 请求没有正文）。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `curl https://example.com` | 输出响应体 |
| `curl -I https://example.com` | 只看响应头（HEAD 请求） |
| `curl -i https://example.com` | 响应头 + 响应体 |
| `curl -v https://example.com` | 详细连接、TLS 与头信息 |
| `curl -s https://example.com` | 静默模式（不显示进度条） |
| `curl -sS https://example.com` | 静默但保留错误信息 |
| `curl -f https://example.com` | 4xx / 5xx 时返回非零退出码 |
| `curl -L https://example.com` | 跟随重定向 |
| `curl -o out.json https://example.com/data` | 保存到指定文件 |
| `curl -O https://example.com/file.zip` | 用远程文件名保存 |
| `curl -X POST https://example.com/api` | 指定请求方法 |
| `curl -d '{"a":1}' -H 'Content-Type: application/json' https://example.com/api` | 发送 JSON |
| `curl -d @payload.json https://example.com/api` | 从文件读取请求体 |
| `curl -G -d 'q=curl' https://example.com/search` | 把参数拼到查询串并发送 GET |
| `curl -d 'q=hello world' --data-urlencode https://example.com/search` | 对参数进行 URL 编码 |
| `curl -u user:pass https://example.com/private` | HTTP Basic 认证 |
| `curl -H 'Authorization: Bearer $TOKEN' https://api.example.com/me` | Bearer Token |
| `curl -c cookies.txt -b cookies.txt https://example.com` | 写入 / 携带 Cookie |
| `curl -F 'file=@photo.png' https://example.com/upload` | multipart 表单上传 |
| `curl -O -C - https://example.com/big.iso` | 断点续传下载 |
| `curl -m 10 https://example.com` | 整个请求最多 10 秒 |
| `curl --connect-timeout 3 --retry 3 https://example.com` | 连接超时与自动重试 |
| `curl -w '%{http_code} %{time_total}\n' -s -o /dev/null https://example.com` | 只输出状态码与总耗时 |
| `curl --compressed https://example.com` | 请求并自动解压压缩响应 |
| `curl --resolve api.example.com:443:127.0.0.1 https://api.example.com/` | 本地测试指定解析结果 |
| `curl -x http://127.0.0.1:7890 https://example.com` | 走 HTTP 代理 |
| `curl -k https://example.com` | 跳过 TLS 校验（仅临时排障，勿用于生产） |
| `curl --limit-rate 1m -O https://example.com/file.zip` | 限制下载速度 |

## 实用示例

```bash
# 1. 脚本里判断接口是否正常（-sSf 失败会返回非零退出码）
curl -sSf -o /dev/null -w '%{http_code}\n' https://opencli.online/ads.txt

# 2. 获取 GitHub 最新 Release 的版本号
curl -sS https://api.github.com/repos/jqlang/jq/releases/latest | jq -r '.tag_name'

# 3. 发 JSON POST 并查看状态码与响应
curl -sS -X POST https://httpbin.org/post \
  -H 'Content-Type: application/json' \
  -d '{"name":"opencli","tags":["cli","docs"]}' \
  -w '\nHTTP %{http_code}\n'

# 4. 查看一次请求各阶段耗时
curl -s -o /dev/null -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://opencli.online/

# 5. 等待本地服务就绪后再继续
until curl -sSf http://localhost:8080/health >/dev/null; do sleep 1; done
echo "service is up"
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `curl: (6) Could not resolve host` | 域名拼错、DNS 异常或代理配置问题 |
| `curl: (7) Failed to connect` | 端口没监听、防火墙拦截或目标拒绝连接 |
| `curl: (28) Operation timed out` | 网络或服务端响应慢；设置 `--connect-timeout`、`-m`，检查代理 |
| `curl: (60) SSL certificate problem` | 证书链不受信任、系统时间错误或自签证书；用 `--cacert` 指定 CA，`-k` 仅用于排障 |
| `curl: (22) The requested URL returned error: 404` | 使用了 `-f`；去掉 `-f` 或加 `-i` 查看服务端返回内容 |
| 响应内容乱码 | 服务端返回压缩数据；加 `--compressed` |
| 发 JSON 收到 400 | 漏了 `Content-Type: application/json`，或 shell 把单引号里的内容展开了 |
| 重定向后没拿到最终页面 | 加 `-L`；用 `curl -sIL URL` 逐跳查看重定向链 |

## 相关工具

- [httpie](https://opencli.online/zh/docs/httpie/)：更易读的 HTTP 命令行客户端
- [jq](https://opencli.online/zh/docs/jq/)：解析 JSON 响应
- `wget`：下载与镜像工具
