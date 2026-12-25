---
title: uv
description: Astral 出品的极快 Python 包与项目管理器：替代 pip、pipx、virtualenv 与部分 poetry。
category: runtime
order: 22
repo: https://github.com/astral-sh/uv
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [docs.astral.sh/uv](https://docs.astral.sh/uv/) |
| **官方文档** | [docs.astral.sh/uv/guides](https://docs.astral.sh/uv/guides/) |
| **开源仓库** | [github.com/astral-sh/uv](https://github.com/astral-sh/uv) |

## 概述

`uv` 用 Rust 实现，把 Python 工具链整合到一个可执行文件里：管理 Python 版本、创建虚拟环境、解析与安装依赖（`pyproject.toml` + `uv.lock`）、运行脚本与工具。安装与解析速度通常是 pip 的数十倍，并且能按锁文件实现可复现安装。

## 安装

| 平台 | 命令 |
|------|------|
| Linux / macOS（官方脚本） | `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| macOS（Homebrew） | `brew install uv` |
| Windows（PowerShell） | `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 \| iex"` |
| Windows（winget） | `winget install --id=astral-sh.uv -e` |
| 已有 Python 环境 | `pipx install uv` 或 `pip install uv` |

升级：`uv self update`。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `uv init myproj` | 新建 Python 项目骨架（含 `pyproject.toml`） |
| `uv venv` | 在项目内创建 `.venv` |
| `uv venv --python 3.12` | 指定 Python 版本创建虚拟环境 |
| `uv add requests` | 添加运行时依赖并更新锁文件 |
| `uv add --dev pytest` | 添加开发依赖 |
| `uv add 'httpx>=0.27'` | 带版本约束添加依赖 |
| `uv remove requests` | 移除依赖 |
| `uv sync` | 按 `uv.lock` 同步环境 |
| `uv sync --frozen` | 不更新锁文件，严格按现有锁文件安装（CI） |
| `uv lock` | 仅更新锁文件 |
| `uv lock --upgrade` | 升级锁文件中的依赖 |
| `uv run python main.py` | 在项目环境中运行命令 |
| `uv run pytest` | 运行测试（自动确保依赖已安装） |
| `uv run --with rich python -c "import rich; print('ok')"` | 临时附带包运行 |
| `uv pip install -r requirements.txt` | 用 pip 兼容接口安装 |
| `uv pip list` / `uv pip freeze` | 列出已安装包 |
| `uv python install 3.12` | 安装独立管理的 Python 3.12 |
| `uv python list` | 列出可用 / 已安装的 Python |
| `uv python pin 3.12` | 写入 `.python-version` 固定项目版本 |
| `uv tool install ruff` | 全局安装命令行工具（隔离环境） |
| `uvx ruff check .` | 临时运行工具而不安装 |
| `uv tree` | 查看依赖树 |
| `uv build` | 构建包（sdist / wheel） |
| `uv cache clean` | 清理缓存 |

## 实用示例

```bash
# 1. 新项目从零开始
uv init demo
cd demo
uv add requests
uv run python -c "import requests; print(requests.__version__)"

# 2. 指定 Python 版本并锁定
uv python install 3.12
uv venv --python 3.12
uv add 'requests>=2.32' --dev pytest
uv lock

# 3. CI 中可复现安装并测试
uv sync --frozen
uv run pytest -q

# 4. 不缺依赖，直接用 uvx 跑一次性工具
uvx ruff check .
uvx --from httpie http GET https://example.com

# 5. 临时带包运行一小段脚本
uv run --with tqdm python - <<'PY'
from tqdm import tqdm
import time
for _ in tqdm(range(10)):
    time.sleep(0.05)
PY
```

国内网络可通过环境变量 `UV_DEFAULT_INDEX` 或 `pyproject.toml` 的 `[[tool.uv.index]]` 配置镜像源（如镜像站提供的 PyPI 镜像地址）。

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `Failed to download` / 下载超时 | 网络或 PyPI 访问问题；配置镜像源 `UV_DEFAULT_INDEX` 或检查代理 |
| `No solution found when resolving dependencies` | 依赖版本冲突；放宽版本约束或调整 `requires-python` |
| `uv run` 提示找不到模块 | 依赖未 `uv add`；确认当前在含 `pyproject.toml` 的项目目录 |
| 用了系统 pip 装包但 `uv run` 看不到 | uv 使用项目 `.venv`；用 `uv add` / `uv pip install` 装进 `.venv` |
| 需要手动激活虚拟环境 | `. .venv/bin/activate`（Windows：`.venv\Scripts\activate`） |
| `uv sync --frozen` 失败 | 锁文件落后于 `pyproject.toml`；本地 `uv lock` 后提交 `uv.lock` |
| Python 版本没按预期生效 | `uv python pin 3.12`，再用 `uv run python -V` 验证 |
| 缓存占用过大 | `uv cache clean`；或用 `uv cache dir` 定位后清理 |

## 相关工具

- `pip` / `pipx` / `poetry`：传统 Python 依赖管理方案
- [pnpm](https://opencli.online/zh/docs/pnpm/)：思路相近的 JS 包管理器
- [mise](https://opencli.online/zh/docs/mise/)：统一管理 Python、Node 等运行时版本
