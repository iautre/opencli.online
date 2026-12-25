---
title: nvm
description: Node.js version manager — install and switch Node versions, and pin them per project with .nvmrc.
category: runtime
order: 24
repo: https://github.com/nvm-sh/nvm
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm) |
| **Installation guide** | [nvm README](https://github.com/nvm-sh/nvm#installing-and-updating) |
| **Windows version** | [github.com/coreybutler/nvm-windows](https://github.com/coreybutler/nvm-windows) |

## Overview

`nvm` is the most widely used Node.js version manager for POSIX shells (bash / zsh). Each Node version lives under `~/.nvm/versions/node`, and switching versions adjusts `PATH` for the current shell — so projects can use different Node versions side by side and pin theirs with `.nvmrc`. Windows users should use nvm-windows, which has slightly different commands.

## Install (Linux / macOS)

```bash
# Check the nvm README for the latest release tag
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

The installer appends the init lines to `~/.zshrc` / `~/.bashrc`; if it doesn't take effect, add them manually:

```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

Homebrew (macOS):

```bash
brew install nvm
mkdir -p ~/.nvm
# Add to ~/.zshrc:
# export NVM_DIR="$HOME/.nvm"
# [ -s "$(brew --prefix nvm)/nvm.sh" ] && \. "$(brew --prefix nvm)/nvm.sh"
```

On Windows install nvm-windows: `winget install CoreyButler.NVMforWindows`.

## Common commands

| Command | Description |
|------|------|
| `nvm --version` | Show nvm version |
| `nvm install 22` | Install the latest Node 22 |
| `nvm install --lts` | Install the latest LTS |
| `nvm install 20.11.1` | Install an exact version |
| `nvm use 22` | Switch Node in the current shell |
| `nvm use --lts` | Switch to the latest LTS |
| `nvm use` | Read `.nvmrc` in the current directory and switch |
| `nvm alias default 22` | Set the default for new shells |
| `nvm ls` | List installed versions |
| `nvm ls-remote --lts` | List installable LTS versions |
| `nvm current` | Show the active version |
| `nvm uninstall 18` | Uninstall a version |
| `nvm which 22` | Show the node binary path |
| `nvm exec 22 node -v` | Run a command with a specific version |
| `nvm deactivate` | Stop nvm from managing PATH |

## Examples

```bash
# 1. Install and default to the latest LTS
nvm install --lts
nvm alias default 'lts/*'

# 2. Pin a Node version for a project (commit .nvmrc)
echo 22 > .nvmrc
nvm install   # installs the version in .nvmrc
nvm use       # run this when entering the project

# 3. Try another version without switching
nvm exec 20 node -v
nvm exec 20 npm test

# 4. Inspect the current environment
nvm current
node -v && npm -v && which node
```

> Each nvm-managed Node version has its own global packages. After switching to a new version, reinstall global tools such as `pnpm` or `wrangler`.

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `nvm: command not found` | Init lines missing or not loaded: check `NVM_DIR` in your rc file, run `source ~/.zshrc`, or reopen the terminal |
| `N/A: version "22" is not yet installed` | Install first: `nvm install 22`, then `nvm use 22` |
| Slow or failing downloads | Use a mirror: `export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node` before installing |
| `nvm is not compatible with the "npm_config_prefix" environment variable` | Run `unset npm_config_prefix`, then retry `nvm use` |
| Old version returns in new terminals | Set the default: `nvm alias default 22` |
| Architecture mismatch on Apple Silicon | Upgrade to a recent nvm that downloads `darwin-arm64` builds |
| Conflicts with mise / asdf / system node | Let only one manager control PATH; check `which -a node` ordering |
| nvm commands missing on Windows | nvm-windows has its own CLI (`nvm list available`, etc.) — see its docs |

## Related tools

- `fnm`, `volta`: faster Node version managers
- [mise](https://opencli.online/en/docs/mise/): one manager for many runtimes and tasks
- [pnpm](https://opencli.online/en/docs/pnpm/): Node package manager
