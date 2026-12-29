---
title: jq
description: Command-line JSON processor for filtering, querying, transforming, and formatting JSON.
category: text
order: 1
repo: https://github.com/jqlang/jq
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/jqlang/jq](https://github.com/jqlang/jq) |
| **Manual** | [jqlang.github.io/jq/manual](https://jqlang.github.io/jq/manual/) |
| **Playground** | [play.jqlang.org](https://play.jqlang.org/) |

## Overview

`jq` is the standard command-line tool for JSON. It is used to read API responses, pick fields out of logs, and rewrite configuration files. A small functional language handles filtering, mapping, grouping, sorting, and formatting, and output pipes naturally into other commands.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install jq` |
| Debian / Ubuntu | `sudo apt-get install -y jq` |
| Fedora | `sudo dnf install -y jq` |
| Arch Linux | `sudo pacman -S jq` |
| Windows | `winget install jqlang.jq` |
| Container | `docker run --rm -i ghcr.io/jqlang/jq '.'` |

Verify with `jq --version` (1.7+ recommended).

## Quick verification

Run these self-contained checks right after install — no input files needed:

```bash
jq --version                                          # jq-1.7.1 or newer
printf '{"langs":["go","rust","ts"]}\n' | jq -r '.langs[]'
# go
# rust
# ts

printf '{"a":1}\n{"a":2}\n' | jq -s 'map(.a) | add'   # 3
```

`-s` (`--slurp`) reads all inputs into one array, the simplest way to aggregate NDJSON logs. In scripts, prefer `-e` (exit 1 when the result is `false` or `null`) and `-c` (one compact object per line).

## Common commands

| Command | Description |
|------|------|
| `jq '.' data.json` | Pretty-print the whole JSON document |
| `jq -c '.' data.json` | Compact output, one value per line |
| `jq -r '.name' data.json` | Raw string output (no quotes) |
| `jq '.user.name' data.json` | Read a nested field |
| `jq '.items[0].id' data.json` | Read a field from an array element |
| `jq '.items[]' data.json` | Emit each array element |
| `jq '.items[]? \| .name' data.json` | Skip non-object elements safely |
| `jq '.[] \| select(.age > 30)' users.json` | Filter by condition |
| `jq 'map(.name)' users.json` | Map an array to a new array |
| `jq 'sort_by(.price) \| .[0]' items.json` | Sort by field and take the first |
| `jq 'group_by(.type)' items.json` | Group by field |
| `jq 'keys' data.json` | List object keys |
| `jq 'length' data.json` | Array length or number of keys |
| `jq '{name, age}' users.json` | Shorthand object construction |
| `jq 'del(.password)' user.json` | Delete a field |
| `jq --arg v 2.0.0 '.version = $v' package.json` | Set a string value from a shell argument |
| `jq --argjson n 3 '.page = $n' conf.json` | Pass a number or JSON value |
| `jq -s 'add' a.json b.json` | Combine multiple inputs and sum |
| `jq -S '.' data.json` | Sort keys on output |
| `jq -e '.ok' resp.json` | Exit status 1 when result is false/null |
| `jq -n '{hello: "world"}'` | Construct JSON with no input |
| `jq -r '.[] \| @csv' list.json` | Emit CSV rows (`@tsv` for tabs) |

## Examples

```bash
# 1. Get the latest release tag from GitHub
curl -s https://api.github.com/repos/jqlang/jq/releases/latest | jq -r '.tag_name'

# 2. Keep only active users with two fields
jq '[.users[] | select(.active == true) | {id, name}]' data.json

# 3. Count tasks per status
jq -r '.tasks | group_by(.status)[] | "\(.[0].status): \(length)"' tasks.json

# 4. Edit a field in place (write to a temp file first)
tmp=$(mktemp)
jq '.version = "2.0.0"' package.json > "$tmp" && mv "$tmp" package.json

# 5. Deep-merge two configs (right side wins)
jq -s '.[0] * .[1]' base.json override.json

# 6. Extract slow requests from NDJSON logs
jq -r 'select(.duration_ms > 1000) | "\(.path) \(.duration_ms)ms"' access.ndjson
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `jq: parse error: Invalid numeric literal` | Input is not valid JSON (often an HTML error page or empty body). Inspect with `curl -i` |
| `Cannot index string with string "name"` | The value is not an object; use `select(type == "object")` or `.[]?` |
| `Cannot iterate over null` | Missing field; provide a default such as `.items // []` |
| Output has quotes or escaped characters | Add `-r` for raw output |
| File becomes empty after in-place edit | Redirecting onto the input file truncates it; use a temp file or `sponge` (moreutils) |
| Arguments expanded by the shell | Wrap the filter in single quotes; pass variables with `--arg` / `--argjson` |

## Related tools

- [yq](https://opencli.online/docs/yq/): YAML / JSON / XML processor
- `gron`: flatten JSON into grep-friendly assignments
- `jb`, `fx`: interactive JSON viewers
- [curl](https://opencli.online/docs/curl/): fetch JSON APIs and pipe into jq
- [ripgrep](https://opencli.online/docs/ripgrep/): search JSONL logs before parsing