#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${AGENTS_KIT_REPO:-https://github.com/JeisiRosales/agents-kit.git}"
REPO_REF="${AGENTS_KIT_REF:-main}"
CLEANUP_TMP=""

PROVIDER=""
TARGET_DIR="$(pwd)"
READONLY_KIT=false
NO_ADAPTERS=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --provider)
      PROVIDER="${2:?Missing value for --provider}"
      shift 2
      ;;
    --target)
      TARGET_DIR="${2:?Missing value for --target}"
      shift 2
      ;;
    --readonly-kit)
      READONLY_KIT=true
      shift
      ;;
    --no-adapters)
      NO_ADAPTERS=true
      shift
      ;;
    -h|--help)
      echo "Usage: agents-kit update [--provider <antigravity|claude|deepseek|opencode>] [--target <dir>] [--readonly-kit] [--no-adapters]"
      exit 0
      ;;
    -*)
      echo "[ERROR] Unknown option '$1'" >&2
      exit 1
      ;;
    *)
      PROVIDER="$1"
      shift
      ;;
  esac
done

TARGET_DIR="$(cd "$TARGET_DIR" && pwd)"

echo "==> [1/4] Verifying existing installation..."
if [ ! -d "$TARGET_DIR/.agents/kit" ]; then
  echo "    [ERROR] No agents-kit installation found in $TARGET_DIR." >&2
  echo "    [HINT] Run 'agents-kit init' first to initialize the kit." >&2
  exit 1
fi

# Conservar bloqueo de solo-lectura si ya estaba activo en este proyecto
if [ ! -w "$TARGET_DIR/.agents/kit" ]; then
  READONLY_KIT=true
fi
echo "    [OK] Found existing installation at: $TARGET_DIR/.agents/kit"

echo "==> [2/4] Downloading latest agents-kit ($REPO_REF) from GitHub..."
CLEANUP_TMP="$(mktemp -d)"
trap '[ -n "$CLEANUP_TMP" ] && rm -rf "$CLEANUP_TMP"' EXIT

if ! git clone --depth 1 --branch "$REPO_REF" "$REPO_URL" "$CLEANUP_TMP" >/dev/null 2>&1; then
  echo "    [ERROR] Failed to clone $REPO_URL (branch: $REPO_REF). Check your network or Git credentials." >&2
  exit 1
fi
echo "    [OK] Latest release downloaded from $REPO_URL ($REPO_REF)."

echo "==> [3/4] Replacing kit engine (.agents/kit/)..."
chmod -R u+w "$TARGET_DIR/.agents/kit" 2>/dev/null || true
rm -rf "$TARGET_DIR/.agents/kit"
mkdir -p "$TARGET_DIR/.agents/kit"

cp -R "$CLEANUP_TMP/agents" "$TARGET_DIR/.agents/kit/agents"
cp -R "$CLEANUP_TMP/rules" "$TARGET_DIR/.agents/kit/rules"
cp -R "$CLEANUP_TMP/skills" "$TARGET_DIR/.agents/kit/skills"
cp -R "$CLEANUP_TMP/templates" "$TARGET_DIR/.agents/kit/templates"
cp -R "$CLEANUP_TMP/scripts" "$TARGET_DIR/.agents/kit/scripts"
if [ -f "$CLEANUP_TMP/README.md" ]; then
  cp "$CLEANUP_TMP/README.md" "$TARGET_DIR/.agents/kit/README.md"
fi

if [ "$READONLY_KIT" = true ]; then
  chmod -R a-w "$TARGET_DIR/.agents/kit"
  echo "    [OK] Engine and kit README updated and re-locked as read-only (preserved context, work, and adapters.env)."
else
  echo "    [OK] Engine and kit README updated (preserved context, work, and adapters.env)."
fi

echo "==> [4/4] Recompiling provider agent adapters..."
if [ "$NO_ADAPTERS" = false ]; then
  if [ -n "$PROVIDER" ]; then
    SYNC_OUT="$(bash "$TARGET_DIR/.agents/kit/scripts/sync-adapters.sh" --provider "$PROVIDER" --target "$TARGET_DIR")"
  else
    SYNC_OUT="$(bash "$TARGET_DIR/.agents/kit/scripts/sync-adapters.sh" --target "$TARGET_DIR")"
  fi
  echo "    [OK] $SYNC_OUT"
else
  echo "    [INFO] Skipped adapter sync (--no-adapters)."
fi

echo ""
echo "============================================================"
echo "  agents-kit update completed successfully!"
echo "============================================================"
echo "  Target:   $TARGET_DIR"
echo "  Source:   $REPO_URL ($REPO_REF)"
echo "  Status:   Engine & adapters synced (context preserved)"
echo "============================================================"