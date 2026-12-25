---
title: pnpm
description: 快速、省磁盘的 Node.js 包管理器：内容寻址存储与严格依赖隔离，内置 workspace 支持。
category: runtime
order: 21
repo: https://github.com/pnpm/pnpm
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [pnpm.io](https://pnpm.io/) |
| **官方文档** | [pnpm.io/motivation](https://pnpm.io/motivation) |
| **开源仓库** | [github.com/pnpm/pnpm](https://github.com/pnpm/pnpm) |

## 概述

`pnpm` 是 npm 的高效替代品：所有版本的文件只在全局 store 存一份，项目 `node_modules` 用硬链接 / 符号链接引用，安装更快、磁盘占用更小，并且默认不把未声明的依赖暴露给代码。Monorepo 场景可用 workspace 统一安装与运行脚本。

## 安装

| 平台 | 命令 |
|------|------|
| 任意平台（已有 npm） | `npm install -g pnpm` |
| macOS（Homebrew） | `brew install pnpm` |
| 官方安装脚本（Linux / macOS） | `curl -fsSL https://get.pnpm.io/install.sh \| sh -` |
| Windows PowerShell | `iwr https://get.pnpm.io/install.ps1 -useb \| iex` |
| Windows（winget） | `winget install pnpm.pnpm` |

> `corepack enable pnpm` 也可用，但 Node.js 25 起已移除内置 corepack，新环境请以 `npm install -g pnpm` 或官方脚本为准。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `pnpm init` | 初始化 `package.json` |
| `pnpm install` | 安装全部依赖（按 `pnpm-lock.yaml`） |
| `pnpm install --frozen-lockfile` | CI 中校验锁文件未变化后安装 |
| `pnpm add react` | 添加运行时依赖 |
| `pnpm add -D typescript` | 添加开发依赖 |
| `pnpm add -g eslint` | 全局安装 |
| `pnpm remove react` | 移除依赖 |
| `pnpm update` | 在版本范围内更新依赖 |
| `pnpm up --latest` | 升级到最新版本（可能跨大版本） |
| `pnpm run dev` / `pnpm dev` | 运行脚本 |
| `pnpm exec tsc --noEmit` | 运行项目本地依赖的命令 |
| `pnpm dlx create-vite` | 临时下载并运行包（类似 `npx`） |
| `pnpm why react` | 查看依赖为何被安装 |
| `pnpm list --depth 0` | 列出顶层依赖 |
| `pnpm dedupe` | 合并可共享的重复版本 |
| `pnpm audit` | 安全漏洞检查 |
| `pnpm store path` | 查看全局 store 路径 |
| `pnpm store prune` | 清理未被引用的包缓存 |
| `pnpm approve-builds` | 允许指定依赖运行安装脚本（pnpm 10） |
| `pnpm -r run build` | 在所有 workspace 包中执行脚本 |
| `pnpm --filter web dev` | 只在指定 workspace 包中执行 |
| `pnpm config set registry https://registry.npmmirror.com` | 切换镜像源（按需） |

## pnpm 10 注意：依赖构建脚本

pnpm 10 默认**不执行**依赖的 `postinstall` 等构建脚本，并在安装后提示被忽略的包（如 `esbuild`、`sharp`）。需要时运行：

```bash
pnpm approve-builds
```

选择允许的包，pnpm 会写入 `pnpm-workspace.yaml`（或 `package.json` 的 `pnpm.onlyBuiltDependencies`）：

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'apps/*'
onlyBuiltDependencies:
  - esbuild
```

## 实用示例

```bash
# 1. 标准流程
pnpm install
pnpm dev

# 2. CI 中严格校验锁文件后执行测试
pnpm install --frozen-lockfile
pnpm test

# 3. 一次性创建项目
pnpm dlx create-vite my-app --template react-ts

# 4. Monorepo 中只给 web 包加依赖、只跑它的构建
pnpm --filter web add axios
pnpm --filter web build

# 5. 清理磁盘缓存
pnpm store prune
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `pnpm: command not found` | 全局 bin 不在 PATH；用 `npm install -g pnpm` 重装，或检查 npm 全局目录加入 PATH |
| `ERR_PNPM_OUTDATED_LOCKFILE`（`--frozen-lockfile` 失败） | 本地执行 `pnpm install` 更新 `pnpm-lock.yaml` 并提交 |
| 安装提示 `Ignored build scripts: esbuild…` | pnpm 10 默认行为；运行 `pnpm approve-builds` 或配置 `onlyBuiltDependencies` |
| 依赖版本冲突 / peer warning | 按提示对齐版本；检查是否混用了不同包管理器的 lock 文件 |
| 磁盘占用仍很大 | `pnpm store prune`；确认项目未误提交 `node_modules` |
| `EACCES` / `EPERM` 权限报错 | 不要用 `sudo` 运行 pnpm；修复目录权限或清理被占用的文件后重试 |
| 与 npm / yarn 混用导致异常 | 统一使用一种包管理器，删除另一种的锁文件与 `node_modules` 后重新安装 |

## 相关工具

- `npm` / `yarn` / `bun`：其他 JS 包管理器
- [uv](https://opencli.online/zh/docs/uv/)：Python 版的同类快工具
- [mise](https://opencli.online/zh/docs/mise/)：统一管理 Node / pnpm 版本
