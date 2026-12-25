---
title: httpie
description: A human-friendly HTTP client — readable syntax, JSON by default, and syntax-highlighted responses.
category: network
order: 15
repo: https://github.com/httpie/cli
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/httpie/cli](https://github.com/httpie/cli) |
| **Documentation** | [httpie.io/docs](https://httpie.io/docs) |
| **Website** | [httpie.io](https://httpie.io/) |

## Overview

HTTPie (commands `http` / `https`) is a more expressive HTTP client than curl: `key=value` becomes a JSON body, `:=` sends numbers and booleans, responses are auto-formatted and highlighted, and sessions can persist cookies. It usually means far fewer flags when poking at REST APIs.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install httpie` |
| Debian / Ubuntu | `sudo apt-get install -y httpie` |
| Fedora | `sudo dnf install -y httpie` |
| Cross-platform (recommended) | `pipx install httpie` (or `pip install --user httpie`) |
| Windows | `pipx install httpie` |

## Common commands

| Command | Description |
|------|------|
| `http https://api.github.com/users/octocat` | GET by default when the method is omitted |
| `http GET https://httpbin.org/get` | Explicit GET |
| `http POST example.com/login username=admin password=secret` | Send a JSON body |
| `http PUT example.com/items/1 name=Book price:=39.9` | `=` is a string; `:=` sends raw JSON (numbers, booleans…) |
| `http PATCH example.com/items/1 name=@name.txt` | `=@` reads a string value from a file |
| `http DELETE example.com/items/1` | DELETE request |
| `http -f POST example.com/upload file@photo.png note='Q4 report'` | Form / multipart upload (`-f`) |
| `http -a user:pass example.com/private` | Basic auth |
| `http -A bearer -a "$TOKEN" example.com/me` | Bearer token auth |
| `http -v POST example.com/api name=demo` | Print the full request and response |
| `http --print=Hh POST example.com/api name=demo` | Print only request/response headers (`H` req headers, `B` req body, `h` resp headers, `b` resp body) |
| `http --print=h GET example.com` | Response headers only |
| `http -o out.json example.com/data` | Save the response to a file |
| `http -d -o file.zip example.com/file.zip` | Download with progress |
| `http :8080/api/users` | Shorthand for `http://localhost:8080/api/users` |
| `http --follow example.com` | Follow redirects |
| `http --timeout=5 example.com` | Timeout in seconds |
| `http --check-status example.com` | Non-zero exit status on non-2xx/3xx |
| `http --session=opencli -a user:pass POST example.com/login` | Save a named session (cookies + auth headers) |
| `http --session=opencli GET example.com/me` | Reuse the saved session |
| `http --verify=no example.com` | Skip TLS verification (temporary debugging only) |
| `http --json POST example.com/api name=demo` | Explicit JSON (the default) |

## Examples

```bash
# 1. JSON POST: use := for numbers, booleans, and arrays
http POST https://httpbin.org/post \
  name='opencli' \
  stars:=42 \
  featured:=true \
  tags:='["cli","docs"]'

# 2. Upload a file as multipart/form-data
http -f POST https://httpbin.org/post \
  file@./report.pdf \
  note='Q4 report'

# 3. Persist a login session and reuse it
http --session=gh -a octocat:token POST https://api.github.com/user
http --session=gh GET https://api.github.com/user/repos

# 4. Health check that fails the script on non-2xx
http --check-status --timeout=5 GET https://opencli.online/ >/dev/null \
  && echo "OK" || echo "FAILED"

# 5. Inspect redirects and headers only
http --print=h --follow https://opencli.online/
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `http: command not found` | Not installed or pip's user bin is not on PATH; prefer `pipx install httpie` |
| Numbers or booleans arrive as strings | `=` always sends strings; use `:=` for numbers, booleans, arrays, and null |
| Arguments with spaces or CJK fail | Quote the entire item, e.g. `name='John Doe'` |
| 400 Bad Request, JSON parse error | The shell may have expanded quotes; check quoting or send a file with `--raw` |
| Redirects are not followed | HTTPie does not follow by default; add `--follow` |
| Certificate verification fails | Configure a trusted CA; use `--verify=no` only for temporary debugging |
| Colors confuse downstream tools | Colors are disabled when piped; use `--pretty=none` for raw output |

## Related tools

- [curl](https://opencli.online/en/docs/curl/): lower-level transfer tool available almost everywhere
- [jq](https://opencli.online/en/docs/jq/): process JSON responses
- `wget`: file downloads
