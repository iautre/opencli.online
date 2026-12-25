---
title: yq
description: YAML / JSON / XML processor for reading and editing Kubernetes and Compose manifests from the CLI.
category: text
order: 2
repo: https://github.com/mikefarah/yq
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/mikefarah/yq](https://github.com/mikefarah/yq) |
| **Documentation** | [mikefarah.gitbook.io/yq](https://mikefarah.gitbook.io/yq/) |

> This page covers **mikefarah/yq (Go, v4)**. If `yq --version` reports `kislyuk/yq` (the Python wrapper with jq syntax), the commands below do not apply — verify the implementation first.

## Overview

`yq` processes YAML from the command line with a jq-like syntax and converts between YAML, JSON, XML, and properties files. Its bread-and-butter use is reading and patching `docker-compose.yml`, Kubernetes manifests, and CI configuration in place.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install yq` |
| Debian / Ubuntu | `sudo snap install yq` |
| Any platform (Go 1.21+) | `go install github.com/mikefarah/yq/v4@latest` |
| Windows | `winget install --id MikeFarah.yq` |
| Container | `docker run --rm -i -v "$PWD":/work -w /work mikefarah/yq '.' config.yaml` |

## Common commands

| Command | Description |
|------|------|
| `yq '.' config.yaml` | Read and pretty-print |
| `yq '.services.web.image' compose.yaml` | Read a nested field |
| `yq -i '.version = "2.0.0"' app.yaml` | Edit a field in place |
| `yq -i '.replicas = .replicas + 1' deploy.yaml` | Compute from the current value |
| `yq '.items[] \| select(.enabled == true)' config.yaml` | Filter with a condition |
| `yq -o=json '.' config.yaml` | YAML to JSON |
| `yq -P -o=yaml '.' config.json` | JSON to YAML |
| `yq 'keys' config.yaml` | List top-level keys |
| `yq '.services \| keys' compose.yaml` | List nested keys |
| `yq '.metadata.name' k8s.yaml` | Read a Kubernetes field |
| `yq -i 'del(.spec.replicas)' deploy.yaml` | Delete a field |
| `yq '.image \|= sub("v1", "v2")' app.yaml` | Regex replace part of a string |
| `yq --arg name prod '.name = $name' in.yaml` | Assign a shell variable |
| `yq '.items \| length' config.yaml` | Array length |
| `yq -o=json -I=0 '.' config.yaml` | Convert to compact JSON |
| `yq -p=xml '.root.item' data.xml` | Parse XML |
| `yq 'sort_by(.port) \| reverse' list.yaml` | Sort and reverse |
| `yq -i '.data = (.data \| to_entries \| sort_by(.key) \| from_entries)' cm.yaml` | Sort a map by key |

## Examples

```bash
# 1. Convert YAML to JSON, then query with jq
yq -o=json '.' compose.yaml | jq '.services | keys'

# 2. Deep-merge an override file with the base (later wins)
yq eval-all '. as $item ireduce ({}; . * $item)' base.yaml override.yaml

# 3. Retag every container image in a Kubernetes Deployment
yq -i '.spec.template.spec.containers[].image |= sub(":.*$", ":1.2.3")' deployment.yaml

# 4. Flip a Spring Boot property in place
yq -i '.logging.level = "debug"' application.yml

# 5. Count documents in a multi-document YAML stream
yq ea '[.] | length' multi.yaml
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| Syntax errors that pass under Python `yq` | Wrong implementation installed; uninstall and install mikefarah/yq v4 |
| `Error: cannot decode ...` | YAML indentation problem, tabs instead of spaces, or malformed mapping |
| File corrupted after `-i` | Back up first or inspect with `git diff`; avoid concurrent writes to the same file |
| Error when a field is missing | Provide a default with `//` or guard with `select(...)` / `has("key")` |
| Strings unexpectedly quoted/unquoted | v4 emits scalars without quotes; adjust string interpolation or quoting in your filter |

## Related tools

- [jq](https://opencli.online/en/docs/jq/): JSON processing
- `dasel`: unified querying for JSON / YAML / TOML / XML / CSV
- [ripgrep](https://opencli.online/en/docs/ripgrep/): locate files before editing with yq
