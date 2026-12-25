---
title: yq
description: YAML / JSON / XML 多格式命令行处理器，改 Kubernetes 与 Compose 配置的利器。
category: text
order: 2
repo: https://github.com/mikefarah/yq
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/mikefarah/yq](https://github.com/mikefarah/yq) |
| **官方文档** | [mikefarah.gitbook.io/yq](https://mikefarah.gitbook.io/yq/) |

> 本文档针对 **mikefarah/yq（Go 版，v4）**。`yq --version` 若显示 `kislyuk/yq`（Python 版，基于 jq 语法），命令并不通用，请先确认版本。

## 概述

`yq` 是处理 YAML 的命令行工具，语法与 `jq` 类似，并支持 JSON、XML、Properties 等格式互转。最典型的用途是批量读取或修改 `docker-compose.yml`、Kubernetes 清单、CI 配置等 YAML 文件。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install yq` |
| Debian / Ubuntu | `sudo snap install yq` |
| 任意平台（Go 1.21+） | `go install github.com/mikefarah/yq/v4@latest` |
| Windows | `winget install --id MikeFarah.yq` |
| 容器 | `docker run --rm -i -v "$PWD":/work -w /work mikefarah/yq '.' config.yaml` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `yq '.' config.yaml` | 读取并格式化输出 |
| `yq '.services.web.image' compose.yaml` | 读取嵌套字段 |
| `yq -i '.version = "2.0.0"' app.yaml` | 原地修改字段 |
| `yq -i '.replicas = .replicas + 1' deploy.yaml` | 在现有值上运算 |
| `yq '.items[] \| select(.enabled == true)' config.yaml` | 条件过滤 |
| `yq -o=json '.' config.yaml` | YAML 转 JSON |
| `yq -P -o=yaml '.' config.json` | JSON 转 YAML |
| `yq 'keys' config.yaml` | 列出顶层键 |
| `yq '.services \| keys' compose.yaml` | 列出嵌套键 |
| `yq '.metadata.name' k8s.yaml` | 读取 Kubernetes 字段 |
| `yq -i 'del(.spec.replicas)' deploy.yaml` | 删除字段 |
| `yq '.image \|= sub("v1", "v2")' app.yaml` | 用正则替换字符串的一部分 |
| `yq --arg name prod '.name = $name' in.yaml` | 传入变量赋值 |
| `yq '.items \| length' config.yaml` | 数组长度 |
| `yq -o=json -I=0 '.' config.yaml` | 转换并紧凑输出（无缩进） |
| `yq -p=xml '.root.item' data.xml` | 解析 XML |
| `yq 'sort_by(.port) \| reverse' list.yaml` | 排序并倒序 |
| `yq -i '.data = (.data \| to_entries \| sort_by(.key) \| from_entries)' cm.yaml` | 按键排序 map |

## 实用示例

```bash
# 1. YAML 转 JSON 后交给 jq 做复杂查询
yq -o=json '.' compose.yaml | jq '.services | keys'

# 2. 用一份覆盖文件合并两份 YAML（深度合并）
yq eval-all '. as $item ireduce ({}; . * $item)' base.yaml override.yaml

# 3. 把 k8s 所有容器镜像统一替换标签
yq -i '.spec.template.spec.containers[].image |= sub(":.*$", ":1.2.3")' deployment.yaml

# 4. 只修改 properties 文件里的一个键
yq -i '.logging.level = "debug"' application.yml

# 5. 打印多文档 YAML 的第 1 个文档
# 先确认文档数量：
yq ea '[.] | length' multi.yaml
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| 语法报错 `expected ...`，但文件在 Python 版里是对的 | 装错了实现（kislyuk/yq）；卸载后安装 mikefarah/yq v4 |
| `Error: cannot decode ...` | YAML 缩进错误、混入 Tab 字符或非法冒号 |
| `-i` 后文件内容被破坏 | 修改前先 `cp` 备份或用 `git diff` 检查；不要对同一文件并发写入 |
| 字段不存在导致报错 | 用 `//` 提供默认值，或 `select(...)` / `has("key")` 判断 |
| 引用带引号的字符串结果多了引号 | v4 默认输出标量不带引号，若手写 `"\(...)"` 插值会保留引号，按需选择不加引号写法 |

## 相关工具

- [jq](https://opencli.online/zh/docs/jq/)：JSON 处理
- `dasel`：JSON / YAML / TOML / XML / CSV 统一查询
- [ripgrep](https://opencli.online/zh/docs/ripgrep/)：先定位文件再交给 yq 修改
