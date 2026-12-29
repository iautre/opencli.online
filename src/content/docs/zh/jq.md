---
title: jq
description: 命令行 JSON 处理器：过滤、查询、转换与格式化 JSON 的行业标准工具。
category: text
order: 1
repo: https://github.com/jqlang/jq
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/jqlang/jq](https://github.com/jqlang/jq) |
| **官方手册** | [jqlang.github.io/jq/manual](https://jqlang.github.io/jq/manual/) |
| **在线演练场** | [play.jqlang.org](https://play.jqlang.org/) |

## 概述

`jq` 是处理 JSON 的命令行标准工具，常用于读取 API 响应、筛选日志字段、改写配置文件。它用一套类函数式语法完成过滤、映射、分组、排序与格式化，输出可以继续通过管道交给其他命令。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install jq` |
| Debian / Ubuntu | `sudo apt-get install -y jq` |
| Fedora | `sudo dnf install -y jq` |
| Arch Linux | `sudo pacman -S jq` |
| Windows | `winget install jqlang.jq` |
| 容器免安装 | `docker run --rm -i ghcr.io/jqlang/jq '.'` |

安装后执行 `jq --version` 确认（推荐 1.7+）。

## 快速验证

安装后无需准备输入文件，可直接运行下面两条自包含检查：

```bash
jq --version                                          # 建议 jq-1.7.1 或更新
printf '{"langs":["go","rust","ts"]}\n' | jq -r '.langs[]'
# go
# rust
# ts

printf '{"a":1}\n{"a":2}\n' | jq -s 'map(.a) | add'   # 3
```

`-s`（`--slurp`）会把多条输入合并成一个数组，是汇总 NDJSON 日志最简单的方式。写脚本时建议配合 `-e`（结果为 `false` / `null` 时返回退出码 1）和 `-c`（每行输出一个紧凑 JSON 对象）。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `jq '.' data.json` | 格式化输出整个 JSON |
| `jq -c '.' data.json` | 紧凑单行输出，适合日志与管道 |
| `jq -r '.name' data.json` | 原始字符串输出（去掉引号） |
| `jq '.user.name' data.json` | 读取嵌套字段 |
| `jq '.items[0].id' data.json` | 读取数组元素字段 |
| `jq '.items[]' data.json` | 逐项输出数组元素 |
| `jq '.items[]? \| .name' data.json` | 跳过非对象项，避免类型报错 |
| `jq '.[] \| select(.age > 30)' users.json` | 条件过滤 |
| `jq 'map(.name)' users.json` | 把数组映射为新数组 |
| `jq 'sort_by(.price) \| .[0]' items.json` | 按字段排序并取第一个 |
| `jq 'group_by(.type)' items.json` | 按字段分组 |
| `jq 'keys' data.json` | 列出对象全部键 |
| `jq 'length' data.json` | 数组长度或对象键数量 |
| `jq '{name, age}' users.json` | 简写构造新对象 |
| `jq 'del(.password)' user.json` | 删除字段 |
| `jq --arg v 2.0.0 '.version = $v' package.json` | 用字符串参数赋值 |
| `jq --argjson n 3 '.page = $n' conf.json` | 传入数字 / JSON 值 |
| `jq -s 'add' a.json b.json` | 合并多个输入为一个数组并求和 |
| `jq -S '.' data.json` | 按键名排序输出 |
| `jq -e '.ok' resp.json` | 条件判断：结果为 false/null 时退出码为 1 |
| `jq -n '{hello: "world"}'` | 无输入直接构造 JSON |
| `jq -r '.[] \| @csv' list.json` | 输出 CSV 行（`@tsv` 为制表符） |

## 实用示例

```bash
# 1. 从 GitHub API 取最新发布版本号
curl -s https://api.github.com/repos/jqlang/jq/releases/latest | jq -r '.tag_name'

# 2. 筛选活跃用户并只保留两个字段
jq '[.users[] | select(.active == true) | {id, name}]' data.json

# 3. 统计各状态数量
jq -r '.tasks | group_by(.status)[] | "\(.[0].status): \(length)"' tasks.json

# 4. 原地修改字段（必须先写临时文件，不能直接重定向回同一个文件）
tmp=$(mktemp)
jq '.version = "2.0.0"' package.json > "$tmp" && mv "$tmp" package.json

# 5. 深度合并两份配置（右侧覆盖左侧）
jq -s '.[0] * .[1]' base.json override.json

# 6. 逐行解析 NDJSON 日志中的慢请求
jq -r 'select(.duration_ms > 1000) | "\(.path) \(.duration_ms)ms"' access.ndjson
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `jq: parse error: Invalid numeric literal` | 输入不是合法 JSON（常见于 HTML 报错页或空响应），先用 `curl -i` 看原始内容 |
| `Cannot index string with string "name"` | 当前值不是对象，加 `select(type == "object")` 或改用 `.[]?` |
| `Cannot iterate over null` | 字段不存在，用 `// []` 给默认值，如 `.items // []` |
| 输出两端带引号或中文被转义 | 加 `-r` 输出原始文本 |
| 原地修改后文件为空 | 重定向目标与输入是同一个文件，改用临时文件或 `sponge`（moreutils） |
| 参数被 shell 提前展开 | jq 程序用单引号包裹；变量通过 `--arg` / `--argjson` 传入 |

## 相关工具

- [yq](https://opencli.online/zh/docs/yq/)：YAML / JSON / XML 多格式处理
- `gron`：把 JSON 拍平成可按行 grep 的赋值语句
- `jb`、`fx`：交互式 JSON 查看与转换
- [curl](https://opencli.online/zh/docs/curl/)：请求 JSON API 后管道给 jq
- [ripgrep](https://opencli.online/zh/docs/ripgrep/)：先筛选 JSONL 日志再解析