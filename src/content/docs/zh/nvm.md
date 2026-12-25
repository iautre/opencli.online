---
title: nvm
description: Node.js 版本管理器：一条命令安装、切换多个 Node 版本，并用 .nvmrc 为项目固定版本。
category: runtime
order: 24
repo: https://github.com/nvm-sh/nvm
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm) |
| **官方安装说明** | [nvm README](https://github.com/nvm-sh/nvm#installing-and-updating) |
| **Windows 版本** | [github.com/coreybutler/nvm-windows](https://github.com/coreybutler/nvm-windows) |

## 概述

`nvm` 是 POSIX shell（bash / zsh）下最常用的 Node.js 版本管理器。它把每个 Node 版本装在 `~/.nvm/versions/node`，通过修改当前 shell 的 `PATH` 来切换版本，因此不同项目可以同时使用不同 Node 版本，并用 `.nvmrc` 约定项目版本。Windows 用户请使用命令略有差异的 nvm-windows。

## 安装（Linux / macOS）

```bash
# 版本号以 nvm 仓库 README 最新为准
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

安装脚本通常会尝试向 `~/.zshrc` / `~/.bashrc` 追加配置；若没有生效，手动添加：

```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

Homebrew 安装（macOS）：

```bash
brew install nvm
mkdir -p ~/.nvm
# 然后在 ~/.zshrc 中加入：
# export NVM_DIR="$HOME/.nvm"
# [ -s "$(brew --prefix nvm)/nvm.sh" ] && \. "$(brew --prefix nvm)/nvm.sh"
```

Windows 使用 nvm-windows：`winget install CoreyButler.NVMforWindows`。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `nvm --version` | 查看 nvm 版本 |
| `nvm install 22` | 安装 Node 22 最新版 |
| `nvm install --lts` | 安装最新 LTS 版本 |
| `nvm install 20.11.1` | 安装精确版本 |
| `nvm use 22` | 在当前 shell 切换到 Node 22 |
| `nvm use --lts` | 切换到最新 LTS |
| `nvm use` | 读取当前目录 `.nvmrc` 并切换 |
| `nvm alias default 22` | 设置新开终端的默认版本 |
| `nvm ls` | 列出已安装版本 |
| `nvm ls-remote --lts` | 列出可安装的 LTS 版本 |
| `nvm current` | 当前使用的版本 |
| `nvm uninstall 18` | 卸载指定版本 |
| `nvm which 22` | 查看该版本 node 的路径 |
| `nvm exec 22 node -v` | 用指定版本执行命令（不切换默认） |
| `nvm deactivate` | 退出 nvm 对 PATH 的接管 |

## 实用示例

```bash
# 1. 安装并使用最新 LTS，设为默认
nvm install --lts
nvm alias default 'lts/*'

# 2. 为项目固定 Node 版本（提交 .nvmrc 到仓库）
echo 22 > .nvmrc
nvm install   # 安装 .nvmrc 指定版本
nvm use       # 之后每次进项目执行

# 3. 临时用另一个版本验证兼容性
nvm exec 20 node -v
nvm exec 20 npm test

# 4. 检查当前环境
nvm current
node -v && npm -v && which node
```

> nvm 下每个 Node 版本有独立的全局包目录。切换到新版本后，之前全局安装的 `pnpm`、`wrangler` 等需要重新安装。

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `nvm: command not found` | shell 配置未写入或未加载：检查 rc 中的 `NVM_DIR` 段落，`source ~/.zshrc` 或重开终端 |
| `N/A: version "22" is not yet installed` | 先执行 `nvm install 22` 再 `nvm use 22` |
| 下载 Node 很慢或超时 | 设置镜像：`export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node` 后再安装 |
| `nvm is not compatible with the "npm_config_prefix" environment variable` | 先执行 `unset npm_config_prefix`，再重新 `nvm use` |
| 开新终端又回到旧版本 | 设置默认：`nvm alias default 22` |
| ARM Mac 下载失败或架构不匹配 | 升级到较新的 nvm 版本，确认下载的是 `darwin-arm64` 包 |
| 与 mise / asdf / 系统 node 冲突 | 只用一种版本管理器接管 PATH；检查 `which -a node` 顺序 |
| Windows 上 nvm 命令不存在或不兼容 | nvm-windows 语法略有差异，见其文档（`nvm list available` 等） |

## 相关工具

- `fnm`、`volta`：更快的 Node 版本管理器
- [mise](https://opencli.online/zh/docs/mise/)：同时管理多种运行时与任务
- [pnpm](https://opencli.online/zh/docs/pnpm/)：Node 包管理器
