---
title: uv
description: Astral's extremely fast Python package and project manager — replaces pip, pipx, virtualenv, and more.
category: runtime
order: 22
repo: https://github.com/astral-sh/uv
---

## Official links

| Type | Link |
|------|------|
| **Documentation** | [docs.astral.sh/uv](https://docs.astral.sh/uv/) |
| **Guides** | [docs.astral.sh/uv/guides](https://docs.astral.sh/uv/guides/) |
| **Repository** | [github.com/astral-sh/uv](https://github.com/astral-sh/uv) |

## Overview

`uv` is a single Rust binary that bundles the Python toolchain: installing Python versions, creating virtual environments, resolving and installing dependencies from `pyproject.toml` + `uv.lock`, and running scripts and tools. Installs resolve orders of magnitude faster than pip and lockfiles make environments reproducible.

## Install

| Platform | Command |
|------|------|
| Linux / macOS (script) | `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| macOS (Homebrew) | `brew install uv` |
| Windows (PowerShell) | `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 \| iex"` |
| Windows (winget) | `winget install --id=astral-sh.uv -e` |
| Existing Python setup | `pipx install uv` or `pip install uv` |

Upgrade with `uv self update`.

## Common commands

| Command | Description |
|------|------|
| `uv init myproj` | Create a new Python project (with `pyproject.toml`) |
| `uv venv` | Create `.venv` in the project |
| `uv venv --python 3.12` | Create a venv with a specific Python |
| `uv add requests` | Add a runtime dependency and update the lockfile |
| `uv add --dev pytest` | Add a dev dependency |
| `uv add 'httpx>=0.27'` | Add a dependency with constraints |
| `uv remove requests` | Remove a dependency |
| `uv sync` | Sync the environment to `uv.lock` |
| `uv sync --frozen` | CI mode: do not update the lockfile |
| `uv lock` | Refresh the lockfile only |
| `uv lock --upgrade` | Upgrade locked dependencies |
| `uv run python main.py` | Run inside the project environment |
| `uv run pytest` | Run tests (ensures deps are installed) |
| `uv run --with rich python -c "import rich; print('ok')"` | Run with an ad-hoc extra package |
| `uv pip install -r requirements.txt` | pip-compatible interface |
| `uv pip list` / `uv pip freeze` | List installed packages |
| `uv python install 3.12` | Install a managed Python 3.12 |
| `uv python list` | List available / installed Pythons |
| `uv python pin 3.12` | Write `.python-version` for the project |
| `uv tool install ruff` | Install a CLI tool in an isolated env |
| `uvx ruff check .` | Run a tool once without installing |
| `uv tree` | Show the dependency tree |
| `uv build` | Build sdist / wheel |
| `uv cache clean` | Clear the cache |

## Examples

```bash
# 1. Start a project from scratch
uv init demo
cd demo
uv add requests
uv run python -c "import requests; print(requests.__version__)"

# 2. Pin a Python version and lock dependencies
uv python install 3.12
uv venv --python 3.12
uv add 'requests>=2.32'
uv add --dev pytest
uv lock

# 3. Reproducible CI install and test
uv sync --frozen
uv run pytest -q

# 4. One-off tools with uvx
uvx ruff check .
uvx --from httpie http GET https://example.com

# 5. Ad-hoc script with an extra package
uv run --with tqdm python -c "from tqdm import tqdm; print('ready')"
```

On slow networks, configure a PyPI mirror via the `UV_DEFAULT_INDEX` environment variable or `[[tool.uv.index]]` in `pyproject.toml`.

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `Failed to download` / timeouts | Network or PyPI access issue; configure `UV_DEFAULT_INDEX` or check proxies |
| `No solution found when resolving dependencies` | Version conflict; relax constraints or adjust `requires-python` |
| `uv run` cannot import a module | Dependency not added; use `uv add`, and confirm you are in the project directory |
| Packages installed with system pip are invisible | uv uses the project `.venv`; install with `uv add` / `uv pip install` |
| Need to activate the venv manually | `. .venv/bin/activate` (Windows: `.venv\Scripts\activate`) |
| `uv sync --frozen` fails | Lockfile is behind `pyproject.toml`; run `uv lock` and commit `uv.lock` |
| Python version not applied | `uv python pin 3.12`, then verify `uv run python -V` |
| Cache grows too large | `uv cache clean`; find it with `uv cache dir` |

## Related tools

- `pip` / `pipx` / `poetry`: traditional Python dependency tooling
- [pnpm](https://opencli.online/en/docs/pnpm/): similar philosophy for JavaScript
- [mise](https://opencli.online/en/docs/mise/): manage Python, Node, and other runtimes together
