---
title: ripgrep
description: 递归搜索代码的极速 grep 替代品：默认尊重 .gitignore，跳过二进制与隐藏文件。
category: text
order: 3
repo: https://github.com/BurntSushi/ripgrep
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep) |
| **使用指南（GUIDE）** | [ripgrep GUIDE.md](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md) |

## 概述

`ripgrep`（命令名 `rg`）是面向代码库的递归搜索工具。它默认遵守 `.gitignore`、跳过隐藏文件与二进制文件，多线程搜索大仓库速度远超传统 `grep`，同时输出默认带行号与高亮。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install ripgrep` |
| Debian / Ubuntu | `sudo apt-get install -y ripgrep` |
| Fedora / RHEL | `sudo dnf install -y ripgrep` |
| Arch Linux | `sudo pacman -S ripgrep` |
| Windows | `winget install BurntSushi.ripgrep.MSVC` |
| Rust 用户 | `cargo install ripgrep` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `rg 'pattern'` | 递归搜索当前目录 |
| `rg -i 'pattern'` | 忽略大小写 |
| `rg -w 'token'` | 全词匹配 |
| `rg -F 'a.b*c'` | 固定字符串匹配，关闭正则 |
| `rg -l 'TODO'` | 只输出文件路径 |
| `rg -c 'error'` | 输出每个文件的匹配行数 |
| `rg -C 3 'panic'` | 显示匹配处上下文各 3 行 |
| `rg -A 2 -B 2 'name'` | 分别控制之后 / 之前行数 |
| `rg -t py 'def '` | 只搜指定类型（py/js/ts/go/rust…） |
| `rg -g '*.{ts,tsx}' 'useState'` | 按 glob 过滤文件 |
| `rg -g '!node_modules' -g '!dist' 'foo'` | 排除目录 |
| `rg --hidden 'secret'` | 包含隐藏文件 |
| `rg --no-ignore 'foo'` | 不遵守 ignore 规则 |
| `rg -v 'nolog'` | 反选：输出不匹配的行 |
| `rg -o 'v\d+\.\d+'` | 只输出匹配到的部分 |
| `rg --files` | 列出所有会被搜索的文件 |
| `rg --files -t md` | 列出 Markdown 文件 |
| `rg -U 'foo\nbar'` | 跨行匹配（多行模式） |
| `rg -P '(?<=id=)\d+'` | 使用 PCRE2 环视等高级正则 |
| `rg --stats 'pattern'` | 输出搜索统计（文件数、耗时等） |
| `rg -0 -l 'x'` | 文件列表以 NUL 分隔，便于接 `xargs -0` |
| `rg --max-filesize 5M 'term'` | 跳过超大文件 |

## 实用示例

```bash
# 1. 列出所有包含旧域名的文件，并批量替换（macOS 的 sed 需要 -i ''）
rg -l 'old.example.com' -0 | xargs -0 sed -i '' 's/old\.example\.com/new.example.com/g'

# 2. 查看 500 错误前后 5 行日志
rg -C 5 ' 500 ' access.log | head -80

# 3. 排除构建产物后搜 TODO
rg -g '!{node_modules,dist,.next}' 'TODO|FIXME' src/

# 4. 统计每个文件的 TODO 数量并汇总
rg -c 'TODO' src/ | awk -F: '{sum += $2} END {print sum}'

# 5. 只输出匹配到的版本号并排序去重
rg -o 'v\d+\.\d+\.\d+' CHANGELOG.md | sort -u
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| 明明文件里有却搜不到 | 被 `.gitignore` / `.ignore` 忽略：加 `--no-ignore`（`-u`）；隐藏文件加 `--hidden` |
| `regex parse error` | 搜索内容是正则，字面量请加 `-F`，或转义 `(`、`[`、`+` 等符号 |
| 在 zsh 中 `!` 或 `(` 报错 | 搜索串用单引号包裹 |
| `-r` 后源文件没变化 | `-r` 只改打印结果；改写文件需配合 `sed` 或编辑器 |
| 输出结果太多 | 用 `-l`、`-g`、`--max-count`、`-t` 收窄范围 |

## 相关工具

- [fd](https://opencli.online/zh/docs/fd/)：按文件名 / 扩展名找文件
- `ast-grep`：按语法树搜索与重写代码
- `grep`、`ag`（the_silver_searcher）：传统与早期替代品
- [fd](https://opencli.online/zh/docs/fd/)：先按文件名筛选再搜索内容
- [git](https://opencli.online/zh/docs/git/)：在仓库中结合 gitignore 搜索