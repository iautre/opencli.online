---
title: pnpm
description: Fast, disk-efficient Node.js package manager with content-addressable storage, strict deps, and workspaces.
category: runtime
order: 21
repo: https://github.com/pnpm/pnpm
---

## Official links

| Type | Link |
|------|------|
| **Website** | [pnpm.io](https://pnpm.io/) |
| **Motivation** | [pnpm.io/motivation](https://pnpm.io/motivation) |
| **Repository** | [github.com/pnpm/pnpm](https://github.com/pnpm/pnpm) |

## Overview

`pnpm` is a faster npm alternative: every version of a package is stored once in a global content-addressable store and hard-linked or symlinked into project `node_modules`. Installs are faster, disk usage is smaller, and undeclared dependencies are not exposed to your code. Workspaces handle monorepos with a single install and filtered scripts.

## Install

| Platform | Command |
|------|------|
| Any (with npm) | `npm install -g pnpm` |
| macOS (Homebrew) | `brew install pnpm` |
| Linux / macOS (script) | `curl -fsSL https://get.pnpm.io/install.sh \| sh -` |
| Windows PowerShell | `iwr https://get.pnpm.io/install.ps1 -useb \| iex` |
| Windows (winget) | `winget install pnpm.pnpm` |

> `corepack enable pnpm` also exists, but Node.js 25 removed bundled corepack — prefer `npm install -g pnpm` or the official script on fresh machines.

## Common commands

| Command | Description |
|------|------|
| `pnpm init` | Create `package.json` |
| `pnpm install` | Install dependencies from `pnpm-lock.yaml` |
| `pnpm install --frozen-lockfile` | CI mode: fail if the lockfile would change |
| `pnpm add react` | Add a runtime dependency |
| `pnpm add -D typescript` | Add a dev dependency |
| `pnpm add -g eslint` | Install globally |
| `pnpm remove react` | Remove a dependency |
| `pnpm update` | Update within version ranges |
| `pnpm up --latest` | Upgrade to latest versions (may cross majors) |
| `pnpm run dev` / `pnpm dev` | Run a script |
| `pnpm exec tsc --noEmit` | Run a locally installed binary |
| `pnpm dlx create-vite` | Download and run a package once (like `npx`) |
| `pnpm why react` | Explain why a dependency is installed |
| `pnpm list --depth 0` | List top-level dependencies |
| `pnpm dedupe` | Deduplicate compatible versions |
| `pnpm audit` | Security audit |
| `pnpm store path` | Show the global store location |
| `pnpm store prune` | Remove unreferenced packages from the store |
| `pnpm approve-builds` | Allow selected dependencies to run install scripts (pnpm 10) |
| `pnpm -r run build` | Run a script in every workspace package |
| `pnpm --filter web dev` | Run a script only in the `web` package |
| `pnpm config set registry https://registry.npmmirror.com` | Switch to a mirror registry (optional) |

## pnpm 10 note: dependency build scripts

pnpm 10 blocks `postinstall` (and similar) scripts of dependencies by default and reports ignored packages such as `esbuild` and `sharp`. To allow them:

```bash
pnpm approve-builds
```

Then pick the packages; pnpm records them in `pnpm-workspace.yaml` or `package.json`:

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'apps/*'
onlyBuiltDependencies:
  - esbuild
```

## Examples

```bash
# 1. Standard flow
pnpm install
pnpm dev

# 2. Strict CI install followed by tests
pnpm install --frozen-lockfile
pnpm test

# 3. Scaffold a project once
pnpm dlx create-vite my-app --template react-ts

# 4. Monorepo: add a dependency to and build only the web package
pnpm --filter web add axios
pnpm --filter web build

# 5. Reclaim disk space
pnpm store prune
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `pnpm: command not found` | Global bin not on PATH; reinstall with `npm install -g pnpm` or add the npm global prefix to PATH |
| `ERR_PNPM_OUTDATED_LOCKFILE` with `--frozen-lockfile` | Run `pnpm install` locally, commit the updated `pnpm-lock.yaml` |
| `Ignored build scripts: esbuild…` | Expected in pnpm 10; run `pnpm approve-builds` or configure `onlyBuiltDependencies` |
| Peer dependency warnings / conflicts | Align versions as the warning suggests; remove stale lockfiles from other package managers |
| Disk still full | `pnpm store prune`; ensure `node_modules` is not committed |
| `EACCES` / `EPERM` errors | Do not run pnpm with `sudo`; fix directory ownership or close programs locking files |
| Strange behavior after mixing tools | Use one package manager per repo; delete other lockfiles and `node_modules`, then reinstall |

## Related tools

- `npm` / `yarn` / `bun`: other JavaScript package managers
- [uv](https://opencli.online/en/docs/uv/): the fast equivalent for Python
- [mise](https://opencli.online/en/docs/mise/): manage Node and pnpm versions together
