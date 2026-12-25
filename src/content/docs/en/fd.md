---
title: fd
description: Fast, user-friendly find alternative — respects .gitignore, colored output, regex and parallel execution.
category: text
order: 4
repo: https://github.com/sharkdp/fd
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/sharkdp/fd](https://github.com/sharkdp/fd) |
| **Man page** | [fd.1](https://github.com/sharkdp/fd/blob/master/doc/fd.1) |

## Overview

`fd` is a modern replacement for `find`: the syntax is simpler (`fd pattern`), hidden and `.gitignore`d paths are skipped by default, commands run in parallel, and output is colored. It excels at locating files by name, extension, size, or modification time.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install fd` |
| Debian / Ubuntu | `sudo apt-get install -y fd-find` (binary is `fdfind`) |
| Fedora | `sudo dnf install -y fd-find` |
| Arch Linux | `sudo pacman -S fd` |
| Windows | `winget install sharkdp.fd` |
| Rust users | `cargo install fd-find` |

On Debian / Ubuntu the binary is `fdfind`; either `alias fd=fdfind` or symlink it: `ln -s "$(which fdfind)" ~/.local/bin/fd`.

## Common commands

| Command | Description |
|------|------|
| `fd pattern` | Recursively search file names (regex) |
| `fd -e md` | Filter by extension |
| `fd -t f` | Files only |
| `fd -t d` | Directories only |
| `fd -t l` | Symlinks only |
| `fd -t x` | Executables only |
| `fd -H 'secret'` | Include hidden files |
| `fd -I` | Do not respect ignore files |
| `fd -u 'pattern'` | Equal to `--hidden --no-ignore` |
| `fd -E node_modules -E dist` | Exclude paths |
| `fd -d 2 'log'` | Limit search depth to 2 |
| `fd -p 'src/.*/main\.go$'` | Match against the full path |
| `fd -g '*.{js,ts}'` | Glob matching |
| `fd -s 'Pattern'` | Case-sensitive match (default is smart-case) |
| `fd --changed-within 2d` | Modified within the last 2 days |
| `fd --changed-before 30d` | Modified before 30 days ago |
| `fd --size +10M` | Larger than 10 MB |
| `fd --size -1k` | Smaller than 1 KB |
| `fd -x command` | Execute a command per result in parallel |
| `fd -X command` | Pass all results to one command invocation |
| `fd -0` | NUL-separated output for `xargs -0` |
| `fd . ~/projects -d 1 -t d` | List first-level subdirectories |

## Examples

```bash
# 1. Remove all .DS_Store files (inspect first, then delete)
fd -H -t f -g '.DS_Store'
fd -H -t f -g '.DS_Store' -X rm

# 2. Search TODO in every Python file
fd -e py -x rg 'TODO'

# 3. Find files larger than 50 MB with their sizes
fd -t f --size +50M -x du -h

# 4. Open Markdown files changed in the last day
fd -e md --changed-within 1d -x "$EDITOR"

# 5. Unzip each archive into a directory of the same name
fd -e zip -x unzip -d '{.}' '{}'
```

> In `-x` commands, `{}` is the current path and `{.}` is the path without extension. Without a placeholder, `fd` appends the path to the command.

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `fd: command not found` after install | Debian / Ubuntu installs as `fdfind`; alias or symlink it |
| Hidden or ignored files are missing | Add `-H` (hidden) or `-u` (hidden + no-ignore) |
| Regex behaves unexpectedly | The pattern is a regex; escape `*` and `.`, or use `-g` for globs |
| `-x` command receives wrong arguments | Use the `{}` placeholder explicitly, e.g. `fd -e log -x wc -l '{}'` |
| Prefer sequential / batched execution | Use `-X` or `fd ... -0 \| xargs -0` |

## Related tools

- [ripgrep](https://opencli.online/en/docs/ripgrep/): search inside file contents
- [fzf](https://opencli.online/en/docs/fzf/): interactively filter `fd` output
- `find`: POSIX standard tool
