---
title: fd
description: 快速友好的 find 替代品：默认忽略 .gitignore、彩色输出、正则与并行执行。
category: text
order: 4
repo: https://github.com/sharkdp/fd
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/sharkdp/fd](https://github.com/sharkdp/fd) |
| **man 手册** | [man.fd](https://github.com/sharkdp/fd/blob/master/doc/fd.1) |

## 概述

`fd` 是 `find` 的现代替代品：语法更直观（`fd 关键词`），默认跳过隐藏目录与 `.gitignore` 里的内容，自动并行执行命令，并且输出带颜色与图标。适合日常按文件名、扩展名、大小或修改时间定位文件。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install fd` |
| Debian / Ubuntu | `sudo apt-get install -y fd-find`（命令名为 `fdfind`） |
| Fedora | `sudo dnf install -y fd-find` |
| Arch Linux | `sudo pacman -S fd` |
| Windows | `winget install sharkdp.fd` |
| Rust 用户 | `cargo install fd-find` |

Debian / Ubuntu 安装后执行 `fdfind --version`；想直接用 `fd` 可加 `alias fd=fdfind` 或 `ln -s "$(which fdfind)" ~/.local/bin/fd`。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `fd pattern` | 递归按文件名搜索（正则） |
| `fd -e md` | 按扩展名过滤 |
| `fd -t f` | 只列普通文件 |
| `fd -t d` | 只列目录 |
| `fd -t l` | 只列符号链接 |
| `fd -t x` | 只列可执行文件 |
| `fd -H 'secret'` | 包含隐藏文件 |
| `fd -I` | 不遵守 `.gitignore` 等忽略文件 |
| `fd -u 'pattern'` | 等于 `--hidden --no-ignore` |
| `fd -E node_modules -E dist` | 排除目录或匹配项 |
| `fd -d 2 'log'` | 最大搜索深度 2 |
| `fd -p 'src/.*/main\.go$'` | 对完整路径做正则匹配 |
| `fd -g '*.{js,ts}'` | glob 模式匹配 |
| `fd -s 'Pattern'` | 区分大小写（默认智能大小写） |
| `fd --changed-within 2d` | 最近 2 天内修改过 |
| `fd --changed-before 30d` | 30 天前修改过 |
| `fd --size +10M` | 大于 10 MB |
| `fd --size -1k` | 小于 1 KB |
| `fd -x command` | 对每个结果并行执行命令 |
| `fd -X command` | 把全部结果一次性传给命令 |
| `fd -0` | 以 NUL 分隔输出，适合接 `xargs -0` |
| `fd . ~/projects -d 1 -t d` | 列出某目录下的一级子目录 |

## 实用示例

```bash
# 1. 删除所有 .DS_Store（先看结果再删）
fd -H -t f -g '.DS_Store'
fd -H -t f -g '.DS_Store' -X rm

# 2. 对所有 Python 文件搜索 TODO
fd -e py -x rg 'TODO'

# 3. 找出大于 50MB 的文件并显示大小
fd -t f --size +50M -x du -h

# 4. 用编辑器打开最近一天改过的 Markdown
fd -e md --changed-within 1d -x "$EDITOR"

# 5. 批量解压当前目录下的 zip 到同名文件夹
fd -e zip -x unzip -d '{.}' '{}'
```

> `-x` 中 `{}` 表示当前文件路径，`{.}` 表示去掉扩展名的路径；命令里不写占位符时，`fd` 会自动把路径追加在末尾。

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| 安装后提示 `fd: command not found` | Debian / Ubuntu 的二进制名是 `fdfind`，见上文建软链 |
| 搜不到隐藏文件或被忽略的目录 | 加 `-H`（隐藏）或 `-u`（隐藏 + 不忽略） |
| 正则表达式不生效或报错 | 关键字默认按正则解释，`*` 前需加 `\` 或 `.`，或改用 `-g` 做 glob |
| `-x` 执行命令参数不对 | 用 `{}` 显式占位，如 `fd -e log -x wc -l '{}'` |
| 想改文件但不希望并行 | 用 `-X` 一次性传入，或用 `fd ... -0 \| xargs -0` |

## 相关工具

- [ripgrep](https://opencli.online/zh/docs/ripgrep/)：按文件内容搜索
- [fzf](https://opencli.online/zh/docs/fzf/)：把 `fd` 结果交给交互式选择器
- `find`：POSIX 标准工具
