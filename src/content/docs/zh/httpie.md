---
title: httpie
description: 面向人类的 HTTP 客户端：语法直观、JSON 原生支持、响应带语法高亮。
category: network
order: 15
repo: https://github.com/httpie/cli
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/httpie/cli](https://github.com/httpie/cli) |
| **官方文档** | [httpie.io/docs](https://httpie.io/docs) |
| **在线示例** | [httpie.io](https://httpie.io/) |

## 概述

HTTPie（命令名 `http` / `https`）是比 curl 更“说人话”的 HTTP 客户端：`key=value` 直接变成 JSON 请求体，`:=` 传数字与布尔值，响应自动高亮并格式化，还能保存会话 Cookie。调试 REST API 时通常少写很多参数。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install httpie` |
| Debian / Ubuntu | `sudo apt-get install -y httpie` |
| Fedora | `sudo dnf install -y httpie` |
| 跨平台（推荐） | `pipx install httpie`（或 `pip install --user httpie`） |
| Windows | `pipx install httpie` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `http https://api.github.com/users/octocat` | 省略方法时默认 GET |
| `http GET https://httpbin.org/get` | 显式 GET |
| `http POST example.com/login username=admin password=secret` | 发送 JSON 请求体 |
| `http PUT example.com/items/1 name=Book price:=39.9` | `=` 为字符串，`:=` 为原始 JSON（数字、布尔等） |
| `http PATCH example.com/items/1 name=@name.txt` | `=@` 从文件读取字符串值 |
| `http DELETE example.com/items/1` | DELETE 请求 |
| `http -f POST example.com/upload file@photo.png note='Q4 report'` | 表单 / multipart 上传（`-f`） |
| `http -a user:pass example.com/private` | Basic 认证 |
| `http -A bearer -a "$TOKEN" example.com/me` | Bearer Token 认证 |
| `http -v POST example.com/api name=demo` | 打印完整请求与响应 |
| `http --print=Hh POST example.com/api name=demo` | 只打印请求头与响应头（`H` 请求头、`B` 请求体、`h` 响应头、`b` 响应体） |
| `http --print=h GET example.com` | 只看响应头 |
| `http -o out.json example.com/data` | 保存响应到文件 |
| `http -d -o file.zip example.com/file.zip` | 下载并显示进度 |
| `http :8080/api/users` | `:端口/路径` 简写 `http://localhost:8080/api/users` |
| `http --follow example.com` | 跟随重定向 |
| `http --timeout=5 example.com` | 设置超时（秒） |
| `http --check-status example.com` | 非 2xx/3xx 时返回非零退出码 |
| `http --session=opencli -a user:pass POST example.com/login` | 保存会话（Cookie 与鉴权头）到命名会话 |
| `http --session=opencli GET example.com/me` | 复用已保存会话 |
| `http --verify=no example.com` | 跳过 TLS 校验（仅临时排障） |
| `http --json POST example.com/api name=demo` | 显式使用 JSON（默认即为 JSON） |

## 实用示例

```bash
# 1. 发 JSON POST，body 中的数字与布尔用 :=
http POST https://httpbin.org/post \
  name='opencli' \
  stars:=42 \
  featured:=true \
  tags:='["cli","docs"]'

# 2. 上传文件（multipart/form-data）
http -f POST https://httpbin.org/post \
  file@./report.pdf \
  note='Q4 report'

# 3. 保存登录会话，再复用访问受保护接口
http --session=gh -a octocat:token POST https://api.github.com/user
http --session=gh GET https://api.github.com/user/repos

# 4. 脚本里检查健康状态（非 2xx 时退出码非零）
http --check-status --timeout=5 GET https://opencli.online/ >/dev/null \
  && echo "OK" || echo "FAILED"

# 5. 只取响应状态与头，便于排查重定向或缓存
http --print=h --follow https://opencli.online/
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `http: command not found` | 未安装或 pip 用户目录不在 PATH；推荐用 `pipx install httpie` |
| 发送数字或布尔值变成字符串 | `=` 一律作为字符串；数字、布尔、数组、null 改用 `:=` |
| 参数带空格、中文或特殊字符报错 | 用单引号包裹整项，如 `name='John Doe'` |
| 请求 400 且提示 JSON 解析失败 | 检查引号是否被 shell 提前展开；必要时改用 `--raw` 配合文件 |
| 重定向没有自动跟随 | HTTPie 默认不跟随，加 `--follow` |
| 证书验证失败 | 配置可信 CA；临时调试才用 `--verify=no` |
| 输出颜色干扰管道处理 | 管道中会自动去色；需要保留原始格式时用 `--pretty=none` |

## 相关工具

- [curl](https://opencli.online/zh/docs/curl/)：更底层的传输工具，几乎所有环境都有
- [jq](https://opencli.online/zh/docs/jq/)：处理返回的 JSON
- `wget`：文件下载
