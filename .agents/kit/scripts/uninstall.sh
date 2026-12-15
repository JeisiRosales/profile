#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="$(pwd)"
PURGE=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET_DIR="${2:?Missing value for --target}"
      shift 2
      ;;
    --purge)
      PURGE=true
      shift
      ;;
    -h|--help)
      echo "Usage: agents-kit uninstall [--target <dir>] [--purge]"
      echo ""
      echo "Options:"
      echo "  --target <dir>   Target project directory (defaults to current directory)"
      echo "  --purge          Remove everything including .agents/context/, .agents/work/, AGENTS.md, CLAUDE.md, and .claude/settings.json"
      exit 0
      ;;
    -*)
      echo "[ERROR] Unknown option '$1'" >&2
      exit 1
      ;;
    *)
      echo "[ERROR] Unexpected argument '$1'. Use --target <dir> or --purge." >&2
      exit 1
      ;;
  esac
done

TARGET_DIR="$(cd "$TARGET_DIR" && pwd)"

echo "==> [1/3] Checking existing agents-kit installation..."
if [ ! -d "$TARGET_DIR/.agents" ] && [ ! -d "$TARGET_DIR/.claude/agents" ] && [ ! -f "$TARGET_DIR/.claude/settings.json" ] && [ ! -d "$TARGET_DIR/.opencode/agent" ] && [ ! -f "$TARGET_DIR/AGENTS.md" ] && [ ! -f "$TARGET_DIR/CLAUDE.md" ]; then
  echo "    [INFO] No agents-kit installation found in $TARGET_DIR. Nothing to remove."
  exit 0
fi
echo "    [OK] Installation detected at: $TARGET_DIR"

echo "==> [2/3] Removing engine and compiled provider adapters..."
prune_empty_adapter_dirs() {
  local dir="$1"

  while [ -n "$dir" ] && [ "$dir" != "/" ]; do
    case "$dir" in
      "$TARGET_DIR"|"$TARGET_DIR/.agents"|"$TARGET_DIR/.claude"|"$TARGET_DIR/.opencode")
        break
        ;;
    esac
    rmdir "$dir" 2>/dev/null || break
    dir="$(dirname "$dir")"
  done
}

HAD_SYNC_MANIFEST=false
if [ -f "$TARGET_DIR/.agents/.synced-agents" ]; then
  HAD_SYNC_MANIFEST=true
  while IFS= read -r managed; do
    managed="${managed//$'\r'/}"
    [ -n "$managed" ] || continue
    case "$managed" in
      /*) managed_path="$managed" ;;
      *)  managed_path="$TARGET_DIR/$managed" ;;
    esac
    rm -f "$managed_path"
    prune_empty_adapter_dirs "$(dirname "$managed_path")"
  done < "$TARGET_DIR/.agents/.synced-agents"
  rm -f "$TARGET_DIR/.agents/.synced-agents"
  echo "    [OK] Removed provider adapters listed in .agents/.synced-agents."
fi
rm -f "$TARGET_DIR/.agents/.provider"

if [ -d "$TARGET_DIR/.agents/kit" ]; then
  chmod -R u+w "$TARGET_DIR/.agents/kit" 2>/dev/null || true
  rm -rf "$TARGET_DIR/.agents/kit"
  echo "    [OK] Removed .agents/kit/"
fi

if [ "$HAD_SYNC_MANIFEST" = true ]; then
  rmdir "$TARGET_DIR/.claude/agents" 2>/dev/null || true
  rmdir "$TARGET_DIR/.claude" 2>/dev/null || true
elif [ -d "$TARGET_DIR/.claude/agents" ]; then
  rm -rf "$TARGET_DIR/.claude/agents"
  rmdir "$TARGET_DIR/.claude" 2>/dev/null || true
  echo "    [OK] Removed .claude/agents/"
fi

if [ -d "$TARGET_DIR/.opencode/agent" ] && rmdir "$TARGET_DIR/.opencode/agent" 2>/dev/null; then
  echo "    [OK] Removed empty .opencode/agent/"
fi
rmdir "$TARGET_DIR/.opencode" 2>/dev/null || true

echo "==> [3/3] Cleaning up context and project routers..."
if [ "$PURGE" = true ]; then
  rm -rf "$TARGET_DIR/.agents"
  rm -f "$TARGET_DIR/AGENTS.md" "$TARGET_DIR/CLAUDE.md" "$TARGET_DIR/.claude/settings.json"
  rmdir "$TARGET_DIR/.claude" 2>/dev/null || true
  UNINSTALL_MODE="Full purge (removed engine, adapters, settings, context, work, and routers)"
  echo "    [OK] Purged .agents/, .claude/settings.json, AGENTS.md, and CLAUDE.md completely."
else
  # Eliminar .agents solo si quedó completamente vacía
  rmdir "$TARGET_DIR/.agents" 2>/dev/null || true
  UNINSTALL_MODE="Engine only (preserved .agents/context/, .agents/work/, adapters.env, AGENTS.md, and CLAUDE.md)"
  echo "    [OK] Preserved project memory and routers (pass --purge to remove everything)."
fi

echo ""
echo "============================================================"
echo "  agents-kit uninstall completed successfully!"
echo "============================================================"
echo "  Target:   $TARGET_DIR"
echo "  Mode:     $UNINSTALL_MODE"
echo "============================================================"