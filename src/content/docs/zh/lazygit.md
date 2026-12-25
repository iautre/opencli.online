---
title: lazygit
description: 终端里的 Git 图形界面：面板化暂存、提交、分支、变基与冲突处理。
category: git
order: 13
repo: https://github.com/jesseduffield/lazygit
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/jesseduffield/lazygit](https://github.com/jesseduffield/lazygit) |
| **快捷键文档** | [lazygit 键位指南](https://github.com/jesseduffield/lazygit/blob/master/docs/keybindings/) |

## 概述

`lazygit` 把 Git 的常用操作变成终端里的多面板界面：左侧是状态、文件、分支、提交、Stash 五个面板，右侧是对应内容。它保留了 Git 全部语义，却省去了反复敲命令，尤其适合逐块暂存、整理提交历史和处理合并冲突。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install lazygit` |
| Arch Linux | `sudo pacman -S lazygit` |
| Windows | `winget install JesseDuffield.lazygit` |
| Go 用户 | `go install github.com/jesseduffield/lazygit@latest` |
| Debian / Ubuntu | 从 GitHub Releases 下载对应架构的二进制或 `.deb` 安装 |

## 常用快捷键速查

| 按键 | 作用 |
|------|------|
| `1`–`5` | 切换面板：状态 / 文件 / 分支 / 提交 / Stash |
| `Tab` | 切换到下一个面板 |
| `?` | 打开当前面板的快捷键帮助 |
| `q` | 关闭当前弹窗 / 退出程序 |
| `j` / `k` | 在当前面板内上下移动 |
| `Space` | 在文件面板：暂存 / 取消暂存选中项（文件或 hunk） |
| `a` | 全选 / 全部暂存或取消 |
| `c` | 提交已暂存的改动 |
| `e` | 编辑选中的文件 |
| `d` | 丢弃改动（文件面板）/ 删除分支或提交（对应面板） |
| `P` / `p` | 推送 / 拉取 |
| `f` | 拉取远程引用（fetch） |
| `n` | 新建分支（分支面板） |
| `m` | 把选中分支合并到当前分支 |
| `r` | 重命名分支 / 改写提交信息（对应面板） |
| `s` | 把选中提交 squash 进上一个提交（提交面板） |
| `f` | 把选中提交 fixup 进上一个提交（提交面板） |
| `g` | 打开 reset 菜单（提交面板） |
| `Enter` | 进入文件 / 提交详情或冲突解决菜单 |
| `Esc` | 返回上一级 |

> 不同面板下同一按键含义不同，拿不准时按 `?` 查看当前可用键位。

## 配置示例 `~/.config/lazygit/config.yml`

```yaml
gui:
  showFileIcons: true
  theme:
    selectedLineBgColor:
      - "#2a2e3a"

git:
  paging:
    colorArg: always
    pager: delta --dark --paging=never

disableStartupPopups: true
```

## 实用示例

```bash
# 1. 在任意 Git 仓库中打开
lazygit

# 2. 直接以指定仓库路径启动
lazygit -p ~/app/coding/opencli.online
```

典型流程：

1. 按 `2` 进入文件面板，`j/k` 选择文件，按 `Space` 逐块暂存需要的 hunk。
2. 按 `c` 输入提交信息并提交。
3. 按 `3` 进入分支面板，`Space` 切换分支，`n` 新建分支，`m` 合并分支。
4. 按 `4` 进入提交面板，`r` 改写信息、`s` 压缩合并、`d` 删除提交、`g` 重置。
5. 冲突时在文件面板选中标记为冲突的文件，按 `Enter` 选择采用我方 / 对方 / 手动编辑，再暂存并继续 rebase 或提交。
6. 按 `P` 推送、`p` 拉取、`f` 获取远程更新；按 `q` 退出。

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `lazygit: command not found` | 未安装或不在 PATH；安装后重开终端 |
| 界面错乱、颜色异常 | 终端或 tmux 不支持 256 色；确认 `TERM` 为 `xterm-256color` / `tmux-256color` |
| 提交被 pre-commit hook 拦下 | 面板会显示 hook 输出；修复问题、补齐依赖，或按提示重新暂存后提交 |
| 合并冲突后无法继续 | 在文件面板解决冲突并 `Space` 暂存，再回到操作提示确认继续（`Enter`） |
| 配置分页器（delta）不生效 | 确认已安装 delta，并检查 `git.paging.pager` 拼写 |
| 中文显示为方块或乱码 | 使用支持 CJK 的等宽字体，并确保 locale 为 UTF-8 |

## 相关工具

- [git](https://opencli.online/zh/docs/git/)：底层命令，遇到复杂操作可随时退回命令行
- [gh](https://opencli.online/zh/docs/gh/)：PR / Issue / Release
- `gitui`、`tig`：其他终端 Git 界面
