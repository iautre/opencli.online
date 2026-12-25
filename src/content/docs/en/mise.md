---
title: mise
description: Dev environment and task runner — one .mise.toml for Node, Python, Go versions and project tasks.
category: runtime
order: 23
repo: https://github.com/jdx/mise
---

## Official links

| Type | Link |
|------|------|
| **Website** | [mise.jdx.dev](https://mise.jdx.dev/) |
| **Getting started** | [mise.jdx.dev/getting-started.html](https://mise.jdx.dev/getting-started.html) |
| **Repository** | [github.com/jdx/mise](https://github.com/jdx/mise) |

## Overview

`mise` is both a **runtime version manager** (an asdf / nvm / pyenv replacement, but faster) and a **project task runner**. A single `.mise.toml` declares tool versions (Node, Python, pnpm…), environment variables, and common tasks; a new teammate runs `mise install` and gets the same environment.

## Install

| Platform | Command |
|------|------|
| Linux / macOS (script) | `curl https://mise.run \| sh` |
| macOS (Homebrew) | `brew install mise` |
| Windows (winget) | `winget install jdx.mise` |
| Rust users | `cargo install mise` |

## Shell setup

```bash
# ~/.zshrc
eval "$(mise activate zsh)"

# ~/.bashrc
eval "$(mise activate bash)"

# ~/.config/fish/config.fish
mise activate fish | source
```

## Common commands

| Command | Description |
|------|------|
| `mise --version` | Show version |
| `mise use node@22` | Add Node 22 to the current project and enable it |
| `mise use -g python@3.12` | Enable Python 3.12 globally |
| `mise install` | Install everything declared in `.mise.toml` |
| `mise install node@22` | Install a specific version |
| `mise ls` | Show active tool versions |
| `mise ls-remote node` | List installable versions |
| `mise current` | Show currently active versions |
| `mise exec -- node -v` | Run a command inside the mise environment |
| `mise run dev` | Run a task defined in `.mise.toml` |
| `mise tasks` | List available tasks |
| `mise trust` | Trust the directory's `.mise.toml` |
| `mise up` | Upgrade installed tools |
| `mise prune` | Remove unused versions |
| `mise which node` | Show the resolved binary path |
| `mise env` | Print environment variables |
| `mise doctor` | Diagnose shell integration and environment issues |

## Sample `.mise.toml`

```toml
[tools]
node = "22"
python = "3.12"
pnpm = "latest"

[env]
NODE_ENV = "development"
_.file = ".env"            # load variables from .env

[tasks.install]
run = "pnpm install"

[tasks.dev]
run = "pnpm dev"

[tasks.test]
depends = ["install"]
run = "pnpm test"
```

## Examples

```bash
# 1. Pin runtimes for a project
cd my-project
mise use node@22 python@3.12 pnpm@latest
mise install
cat .mise.toml

# 2. Commit .mise.toml; teammates and CI just run
mise install
mise run test

# 3. Inspect available versions
mise ls-remote node | tail -10

# 4. Run with the managed environment
mise exec -- node -v

# 5. Health check
mise doctor
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `mise: command not found` | Install dir (usually `~/.local/bin`) not on PATH; reopen terminal or add it |
| Versions not switching / old `node -v` | Shell integration missing: ensure `eval "$(mise activate zsh)"` is in your rc; check `mise doctor` and `which -a node` |
| Untrusted project prompt and config ignored | Run `mise trust` in the project directory |
| Conflicts with nvm / asdf / pyenv | Do not let several managers own PATH for the same tool; remove the others' init lines |
| Installs are slow or fail | Check network and proxies; retry `mise install <tool@version>` and inspect `mise doctor` |
| `.mise.toml` has no effect | Verify filename and that you run commands inside the project tree; `mise ls` shows what is resolved |
| Task is missing env vars | Check `[env]` and the `.env` file; verify with `mise env` |

## Related tools

- `asdf`: plugin-based version manager; mise reads `.tool-versions` too
- [nvm](https://opencli.online/en/docs/nvm/): Node-only version manager
- [uv](https://opencli.online/en/docs/uv/): Python packages and versions
- [pnpm](https://opencli.online/en/docs/pnpm/): Node package manager
