---
title: ripgrep
description: Fast recursive search for codebases — respects .gitignore by default and skips binaries and hidden files.
category: text
order: 3
repo: https://github.com/BurntSushi/ripgrep
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep) |
| **User guide** | [ripgrep GUIDE.md](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md) |

## Overview

`ripgrep` (binary name `rg`) is a recursive code search tool. By default it honors `.gitignore`, skips hidden and binary files, and searches in parallel — making it dramatically faster than `grep` on large repositories. Output includes line numbers and highlights out of the box.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install ripgrep` |
| Debian / Ubuntu | `sudo apt-get install -y ripgrep` |
| Fedora / RHEL | `sudo dnf install -y ripgrep` |
| Arch Linux | `sudo pacman -S ripgrep` |
| Windows | `winget install BurntSushi.ripgrep.MSVC` |
| Rust users | `cargo install ripgrep` |

## Common commands

| Command | Description |
|------|------|
| `rg 'pattern'` | Search the current directory recursively |
| `rg -i 'pattern'` | Case-insensitive search |
| `rg -w 'token'` | Whole-word match |
| `rg -F 'a.b*c'` | Fixed-string search (no regex) |
| `rg -l 'TODO'` | Print matching file paths only |
| `rg -c 'error'` | Count matching lines per file |
| `rg -C 3 'panic'` | Show 3 lines of context |
| `rg -A 2 -B 2 'name'` | Control lines after / before |
| `rg -t py 'def '` | Restrict to a file type (py/js/ts/go/rust…) |
| `rg -g '*.{ts,tsx}' 'useState'` | Filter files by glob |
| `rg -g '!node_modules' -g '!dist' 'foo'` | Exclude directories |
| `rg --hidden 'secret'` | Include hidden files |
| `rg --no-ignore 'foo'` | Ignore ignore files |
| `rg -v 'nolog'` | Invert match |
| `rg -o 'v\d+\.\d+'` | Print only the matched part |
| `rg --files` | List the files that would be searched |
| `rg --files -t md` | List Markdown files |
| `rg -U 'foo\nbar'` | Multi-line match |
| `rg -P '(?<=id=)\d+'` | PCRE2 lookarounds |
| `rg --stats 'pattern'` | Print search statistics |
| `rg -0 -l 'x'` | NUL-separated file list for `xargs -0` |
| `rg --max-filesize 5M 'term'` | Skip very large files |

## Examples

```bash
# 1. List files with the old domain and replace them in bulk (macOS sed needs -i '')
rg -l 'old.example.com' -0 | xargs -0 sed -i '' 's/old\.example\.com/new.example.com/g'

# 2. Show 5 lines of context around HTTP 500 entries
rg -C 5 ' 500 ' access.log | head -80

# 3. Search TODO/FIXME while excluding build output
rg -g '!{node_modules,dist,.next}' 'TODO|FIXME' src/

# 4. Total TODO count across files
rg -c 'TODO' src/ | awk -F: '{sum += $2} END {print sum}'

# 5. Extract unique version strings
rg -o 'v\d+\.\d+\.\d+' CHANGELOG.md | sort -u
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| Files that exist are not found | Ignored by `.gitignore` / `.ignore`; add `--no-ignore` (`-u`) and `--hidden` for dotfiles |
| `regex parse error` | The pattern is a regex; use `-F` for literal strings or escape `(`, `[`, `+` |
| zsh errors on `!` or `(` | Wrap the pattern in single quotes |
| `-r` did not modify files | `-r` only changes printed output; rewrite files with `sed` or an editor |
| Too many results | Narrow with `-l`, `-g`, `--max-count`, or `-t` |

## Related tools

- [fd](https://opencli.online/docs/fd/): find files by name or extension
- `ast-grep`: syntax-tree aware search and rewrite
- `grep`, `ag` (the silver searcher): older alternatives
- [fd](https://opencli.online/docs/fd/): pick files by name, then search contents
- [git](https://opencli.online/docs/git/): use gitignore-aware search in repos