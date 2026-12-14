#!/usr/bin/env bash
set -euo pipefail

PROVIDER=""
TARGET_DIR="$(pwd)"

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
    -h|--help)
      echo "Usage: agents-kit sync [--provider <antigravity|claude|deepseek|opencode>] [--target <dir>]"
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
AGENTS_SRC="$TARGET_DIR/.agents/kit/agents"

if [ ! -d "$AGENTS_SRC" ]; then
  echo "[ERROR] $AGENTS_SRC not found. Run 'agents-kit init' first." >&2
  exit 1
fi

# Capture environment overrides before sourcing .agents/adapters.env
ENV_PROVIDER="${AGENTS_PROVIDER:-}"
ENV_PRO="${MODEL_PRO:-}"
ENV_REASONING="${MODEL_REASONING:-}"
ENV_FAST="${MODEL_FAST:-}"
ENV_OUT_DIR="${AGENTS_OUT_DIR:-}"

if [ -f "$TARGET_DIR/.agents/adapters.env" ]; then
  set -a
  # shellcheck disable=SC1091
  source "$TARGET_DIR/.agents/adapters.env"
  set +a
fi

PREV_PROVIDER=""
if [ -f "$TARGET_DIR/.agents/.provider" ]; then
  PREV_PROVIDER="$(tr -d '[:space:]' < "$TARGET_DIR/.agents/.provider")"
fi

AUTO_PROVIDER=""
if [ -d "$TARGET_DIR/.opencode" ]; then
  AUTO_PROVIDER="opencode"
fi

# Precedence: CLI flag > env var > adapters.env > previous install > .opencode/ auto-detect > antigravity
PROVIDER="${PROVIDER:-${ENV_PROVIDER:-${AGENTS_PROVIDER:-${PREV_PROVIDER:-${AUTO_PROVIDER:-antigravity}}}}}"
PRO_MODEL="${ENV_PRO:-${MODEL_PRO:-}}"
REASONING_MODEL="${ENV_REASONING:-${MODEL_REASONING:-}}"
FAST_MODEL="${ENV_FAST:-${MODEL_FAST:-}}"

# Sanitize Windows CRLF (\r) if adapters.env was edited on Windows
PROVIDER="${PROVIDER//$'\r'/}"
PRO_MODEL="${PRO_MODEL//$'\r'/}"
REASONING_MODEL="${REASONING_MODEL//$'\r'/}"
FAST_MODEL="${FAST_MODEL//$'\r'/}"

# Fallback: if MODEL_PRO is unset, pro-tier agents inherit MODEL_REASONING
EFFECTIVE_PRO="${PRO_MODEL:-$REASONING_MODEL}"

case "$PROVIDER" in
  antigravity|claude|deepseek)
    DEFAULT_OUT="$TARGET_DIR/.claude/agents"
    ;;
  opencode)
    DEFAULT_OUT="$TARGET_DIR/.opencode/agent"
    if [ -n "$PRO_MODEL" ] && [[ "$PRO_MODEL" != */* ]]; then
      echo "[WARN] OpenCode models typically require 'provider/model' format (got '$PRO_MODEL')." >&2
    fi
    if [ -n "$REASONING_MODEL" ] && [[ "$REASONING_MODEL" != */* ]]; then
      echo "[WARN] OpenCode models typically require 'provider/model' format (got '$REASONING_MODEL')." >&2
    fi
    if [ -n "$FAST_MODEL" ] && [[ "$FAST_MODEL" != */* ]]; then
      echo "[WARN] OpenCode models typically require 'provider/model' format (got '$FAST_MODEL')." >&2
    fi
    ;;
  *)
    echo "[ERROR] Unknown provider '$PROVIDER'. Supported: antigravity, claude, deepseek, opencode." >&2
    exit 1
    ;;
esac

AGENTS_OUT="${ENV_OUT_DIR:-${AGENTS_OUT_DIR:-$DEFAULT_OUT}}"
AGENTS_OUT="${AGENTS_OUT//$'\r'/}"
mkdir -p "$AGENTS_OUT"
echo "$PROVIDER" > "$TARGET_DIR/.agents/.provider"

REL_OUT="${AGENTS_OUT#"$TARGET_DIR/"}"
SYNC_MANIFEST="$TARGET_DIR/.agents/.synced-agents"
TMP_MANIFEST="$(mktemp)"
COUNT=0

for src in "$AGENTS_SRC/"*.md; do
  [ -e "$src" ] || continue
  base="$(basename "$src")"
  awk -v provider="$PROVIDER" -v p_model="$EFFECTIVE_PRO" -v r_model="$REASONING_MODEL" -v f_model="$FAST_MODEL" '
    /^model_tier:[[:space:]]*pro[[:space:]]*$/ {
      if (p_model != "") print "model: " p_model
      next
    }
    /^model_tier:[[:space:]]*reasoning[[:space:]]*$/ {
      if (r_model != "") print "model: " r_model
      next
    }
    /^model_tier:[[:space:]]*fast[[:space:]]*$/ {
      if (f_model != "") print "model: " f_model
      next
    }
    /^model_tier:/ { next }
    /^access_scope:[[:space:]]*read-only[[:space:]]*$/ {
      if (provider == "opencode") {
        print "permission:"
        print "  edit:"
        print "    \"*\": \"deny\""
        print "  bash:"
        print "    \"*\": \"deny\""
      } else {
        print "tools: Read, Grep, Glob"
      }
      next
    }
    /^access_scope:[[:space:]]*docs-only[[:space:]]*$/ {
      if (provider == "opencode") {
        print "permission:"
        print "  edit:"
        print "    \"*\": \"deny\""
        print "    \".agents/**\": \"allow\""
        print "  bash:"
        print "    \"*\": \"deny\""
      } else {
        print "tools: Read, Grep, Glob, Write, Edit"
      }
      next
    }
    /^access_scope:/ { next }
    { print }
  ' "$src" > "$AGENTS_OUT/$base"
  echo "$REL_OUT/$base" >> "$TMP_MANIFEST"
  COUNT=$((COUNT + 1))
done

# Prune stale kit-managed agents (handles removed agents and provider switches)
if [ -f "$SYNC_MANIFEST" ]; then
  while IFS= read -r prev; do
    prev="${prev//$'\r'/}"
    if [ -n "$prev" ] && ! grep -Fxq "$prev" "$TMP_MANIFEST"; then
      case "$prev" in
        /*) stale_path="$prev" ;;
        *)  stale_path="$TARGET_DIR/$prev" ;;
      esac
      rm -f "$stale_path"
      rmdir "$(dirname "$stale_path")" 2>/dev/null || true
    fi
  done < "$SYNC_MANIFEST"
fi
mv "$TMP_MANIFEST" "$SYNC_MANIFEST"

echo "Synced $COUNT agents to $AGENTS_OUT (provider: $PROVIDER)."