---
title: curl
description: Transfer data with URLs — API debugging, downloads, redirects, and TLS diagnosis on every machine.
category: network
order: 14
repo: https://github.com/curl/curl
---

## Official links

| Type | Link |
|------|------|
| **Website** | [curl.se](https://curl.se/) |
| **Man page** | [curl.se/docs/manpage.html](https://curl.se/docs/manpage.html) |
| **Repository** | [github.com/curl/curl](https://github.com/curl/curl) |

## Overview

`curl` transfers data over HTTP, HTTPS, FTP, SFTP, and more, and is preinstalled on nearly every system. Typical uses: probing APIs, inspecting headers, downloading files, checking TLS and redirects, and writing health checks in scripts.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install curl` (system build is usually present) |
| Debian / Ubuntu | `sudo apt-get install -y curl` |
| Fedora | `sudo dnf install -y curl` |
| Arch Linux | `sudo pacman -S curl` |
| Windows | `curl.exe` ships with Windows 10+, or `winget install cURL.cURL` |

## Quick verification

```bash
curl --version | head -2
curl -sS -o /dev/null -w 'HTTP %{http_code}, %{time_total}s\n' https://example.com
# HTTP 200, 0.589372s (timing varies)

curl -sSI https://example.com | head -5               # headers only (HEAD request)
```

`-sS` hides the progress meter but still prints errors; `-w` exposes status and timing for monitoring scripts. For flaky networks add `--retry 3 --retry-delay 1 --connect-timeout 5`. To inspect an error response body, use `-i` instead of `-I` (HEAD has no body).

## Common commands

| Command | Description |
|------|------|
| `curl https://example.com` | Print the response body |
| `curl -I https://example.com` | Response headers only (HEAD request) |
| `curl -i https://example.com` | Headers plus body |
| `curl -v https://example.com` | Verbose connection, TLS, and header trace |
| `curl -s https://example.com` | Silent mode (no progress meter) |
| `curl -sS https://example.com` | Silent but still show errors |
| `curl -f https://example.com` | Non-zero exit status on 4xx / 5xx |
| `curl -L https://example.com` | Follow redirects |
| `curl -o out.json https://example.com/data` | Save to a named file |
| `curl -O https://example.com/file.zip` | Save using the remote file name |
| `curl -X POST https://example.com/api` | Set the HTTP method |
| `curl -d '{"a":1}' -H 'Content-Type: application/json' https://example.com/api` | Send JSON |
| `curl -d @payload.json https://example.com/api` | Read request body from a file |
| `curl -G -d 'q=curl' https://example.com/search` | Put data into the query string with GET |
| `curl -d 'q=hello world' --data-urlencode https://example.com/search` | URL-encode parameters |
| `curl -u user:pass https://example.com/private` | HTTP Basic auth |
| `curl -H 'Authorization: Bearer $TOKEN' https://api.example.com/me` | Bearer token |
| `curl -c cookies.txt -b cookies.txt https://example.com` | Save and send cookies |
| `curl -F 'file=@photo.png' https://example.com/upload` | Multipart upload |
| `curl -O -C - https://example.com/big.iso` | Resume an interrupted download |
| `curl -m 10 https://example.com` | Total timeout of 10 seconds |
| `curl --connect-timeout 3 --retry 3 https://example.com` | Connect timeout and retries |
| `curl -w '%{http_code} %{time_total}\n' -s -o /dev/null https://example.com` | Print status code and total time |
| `curl --compressed https://example.com` | Request and decompress compressed responses |
| `curl --resolve api.example.com:443:127.0.0.1 https://api.example.com/` | Override DNS for local testing |
| `curl -x http://127.0.0.1:7890 https://example.com` | Use an HTTP proxy |
| `curl -k https://example.com` | Skip TLS verification (debug only) |
| `curl --limit-rate 1m -O https://example.com/file.zip` | Throttle downloads |

## Examples

```bash
# 1. Health check that fails the script on HTTP errors
curl -sSf -o /dev/null -w '%{http_code}\n' https://opencli.online/ads.txt

# 2. Latest release tag from GitHub
curl -sS https://api.github.com/repos/jqlang/jq/releases/latest | jq -r '.tag_name'

# 3. JSON POST with status code
curl -sS -X POST https://httpbin.org/post \
  -H 'Content-Type: application/json' \
  -d '{"name":"opencli","tags":["cli","docs"]}' \
  -w '\nHTTP %{http_code}\n'

# 4. Timing breakdown for a request
curl -s -o /dev/null -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://opencli.online/

# 5. Wait until a local service is ready
until curl -sSf http://localhost:8080/health >/dev/null; do sleep 1; done
echo "service is up"
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `curl: (6) Could not resolve host` | Typo in the domain, DNS failure, or proxy settings |
| `curl: (7) Failed to connect` | Nothing listening, firewall blocking, or connection refused |
| `curl: (28) Operation timed out` | Slow network/service; use `--connect-timeout` and `-m`, check proxies |
| `curl: (60) SSL certificate problem` | Untrusted chain, wrong system clock, or self-signed cert; pass `--cacert`; `-k` is for debugging only |
| `curl: (22) The requested URL returned error: 404` | You used `-f`; remove `-f` or add `-i` to see the server's body |
| Garbled response content | Server returned compressed data; add `--compressed` |
| JSON POST gets 400 | Missing `Content-Type: application/json` or the shell expanded your JSON string |
| Final page not reached after redirect | Add `-L`; inspect the chain with `curl -sIL URL` |

## Related tools

- [httpie](https://opencli.online/docs/httpie/): a more human-friendly HTTP client
- [jq](https://opencli.online/docs/jq/): parse JSON responses
- `wget`: downloader and mirroring tool
