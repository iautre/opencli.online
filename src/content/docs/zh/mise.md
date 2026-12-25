---
title: mise
description: 开发环境与任务运行器：用一份 .mise.toml 统一管理 Node、Python、Go 等运行时版本与项目任务。
category: runtime
order: 23
repo: https://github.com/jdx/mise
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [mise.jdx.dev](https://mise.jdx.dev/) |
| **官方文档** | [mise.jdx.dev/getting-started.html](https://mise.jdx.dev/getting-started.html) |
| **开源仓库** | [github.com/jdx/mise](https://github.com/jdx/mise) |

## 概述

`mise` 同时是**运行时版本管理器**（类似 asdf / nvm / pyenv，但更快）和**项目任务运行器**（类似 make）。项目里一份 `.mise.toml` 就能声明 Node、Python、pnpm 等工具版本、环境变量和常用任务；新成员 `mise install` 即可得到一致环境。

## 安装

| 平台 | 命令 |
|------|------|
| Linux / macOS（官方脚本） | `curl https://mise.run \| sh` |
| macOS（Homebrew） | `brew install mise` |
| Windows（winget） | `winget install jdx.mise` |
| Rust 用户 | `cargo install mise` |

## 启用 shell 集成

```bash
# ~/.zshrc
eval "$(mise activate zsh)"

# ~/.bashrc
eval "$(mise activate bash)"

# ~/.config/fish/config.fish
mise activate fish | source
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `mise --version` | 查看版本 |
| `mise use node@22` | 为当前项目添加并启用 Node 22，写入 `.mise.toml` |
| `mise use -g python@3.12` | 全局启用 Python 3.12 |
| `mise install` | 安装 `.mise.toml` 中声明的全部工具 |
| `mise install node@22` | 安装指定版本 |
| `mise ls` | 查看当前环境生效的工具版本 |
| `mise ls-remote node` | 列出可安装的 Node 版本 |
| `mise current` | 查看当前生效版本 |
| `mise exec -- node -v` | 在 mise 环境中执行命令 |
| `mise run dev` | 运行 `.mise.toml` 中定义的任务 |
| `mise tasks` | 列出可用任务 |
| `mise trust` | 信任当前目录的 `.mise.toml`（首次使用新项目时） |
| `mise up` | 升级已安装的工具 |
| `mise prune` | 清理不再使用的版本 |
| `mise which node` | 查看当前生效的可执行文件路径 |
| `mise env` | 输出当前环境变量 |
| `mise doctor` | 诊断 shell 集成与环境问题 |

## 配置示例 `.mise.toml`

```toml
[tools]
node = "22"
python = "3.12"
pnpm = "latest"

[env]
NODE_ENV = "development"
_.file = ".env"            # 载入 .env 文件中的变量

[tasks.install]
run = "pnpm install"

[tasks.dev]
run = "pnpm dev"

[tasks.test]
depends = ["install"]
run = "pnpm test"
```

## 实用示例

```bash
# 1. 在项目里固定运行时版本
cd my-project
mise use node@22 python@3.12 pnpm@latest
mise install
cat .mise.toml

# 2. 把 .mise.toml 提交到仓库，同事与 CI 拉取后只需
mise install
mise run test

# 3. 查看某个工具可用版本
mise ls-remote node | tail -10

# 4. 使用临时版本执行命令
mise exec -- node -v

# 5. 环境自检
mise doctor
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `mise: command not found` | 安装目录（通常是 `~/.local/bin`）不在 PATH；重开终端或手动加入 PATH |
| 切换版本不生效 / `node -v` 还是旧版 | shell 集成未启用：确认 rc 文件中有 `eval "$(mise activate zsh)"`；用 `mise doctor`、`which -a node` 排查 |
| 进入项目提示 untrusted 且配置不生效 | 运行 `mise trust` 信任该目录的 `.mise.toml` |
| 与 nvm / asdf / pyenv 冲突 | 同一个工具不要让多个管理器接管 PATH；注释掉其他工具的初始化代码 |
| 安装工具很慢或失败 | 检查网络与代理；重试 `mise install <tool@version>`，必要时 `mise doctor` 查看镜像/环境配置 |
| `.mise.toml` 不生效 | 确认文件名正确且在项目目录或其子目录中执行；`mise ls` 查看解析结果 |
| 任务执行环境变量缺失 | 检查 `[env]` 配置及 `.env` 文件是否存在；用 `mise env` 验证 |

## 相关工具

- `asdf`：插件式版本管理器，mise 兼容其 `.tool-versions`
- [nvm](https://opencli.online/zh/docs/nvm/)：Node 专用版本管理
- [uv](https://opencli.online/zh/docs/uv/)：Python 包与版本管理
- [pnpm](https://opencli.online/zh/docs/pnpm/)：Node 包管理
