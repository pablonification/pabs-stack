#!/usr/bin/env bash
# Link every skill in this repo into a skills folder, so `git pull` updates them.
#
#   ./install.sh                      link into ~/.claude/skills
#   ./install.sh ~/.codex/skills      link into another folder (one or more)
#   ./install.sh --all                every ~/.claude*/skills folder and ~/.codex/skills, where they exist
#   ./install.sh --force [...]        replace a skill that is already there
#
# A skill that is already there and is not a link to this repo is left alone.
# With --force it is moved to <folder>/.trash/<name>-<time> first, never deleted.
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
force=0
all=0
targets=()

for arg in "$@"; do
  case "$arg" in
    --force) force=1 ;;
    --all) all=1 ;;
    -h|--help) sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    -*) echo "install.sh: unknown option $arg" >&2; exit 2 ;;
    *) targets+=("$arg") ;;
  esac
done

if [ "$all" -eq 1 ]; then
  for dir in "$HOME"/.claude*/skills "$HOME/.codex/skills"; do
    [ -d "$dir" ] && targets+=("$dir")
  done
fi
[ "${#targets[@]}" -eq 0 ] && targets=("$HOME/.claude/skills")

stamp="$(date +%Y%m%d-%H%M%S)"
for target in "${targets[@]}"; do
  mkdir -p "$target"
  echo "$target"
  for skill in "$repo"/skills/*/; do
    skill="${skill%/}"
    name="$(basename "$skill")"
    dest="$target/$name"
    if [ -L "$dest" ] && [ "$(cd "$dest" 2>/dev/null && pwd -P)" = "$skill" ]; then
      echo "  ok       $name"
      continue
    fi
    if [ -e "$dest" ] || [ -L "$dest" ]; then
      if [ "$force" -eq 0 ]; then
        echo "  skipped  $name (already there, use --force to replace it)"
        continue
      fi
      mkdir -p "$target/.trash"
      if [ -L "$dest" ]; then
        # Remake the link with a full path, so it still works from inside .trash.
        link="$(readlink "$dest")"
        case "$link" in /*) ;; *) link="$(cd "$target" && pwd -P)/$link" ;; esac
        ln -s "$link" "$target/.trash/$name-$stamp"
        rm "$dest"
      else
        mv "$dest" "$target/.trash/$name-$stamp"
      fi
      echo "  moved    $name to .trash/$name-$stamp"
    fi
    ln -s "$skill" "$dest"
    echo "  linked   $name"
  done
done
