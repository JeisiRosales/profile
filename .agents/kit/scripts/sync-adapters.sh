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
if [ -d "$TARGET_DIR/.opencode/agent" ]; then
  AUTO_PROVIDER="opencode"
fi

# Precedence: CLI flag > env var > adapters.env > previous install > .opencode/agent/ auto-detect > antigravity
PROVIDER="${PROVIDER:-${ENV_PROVIDER:-${AGENTS_PROVIDER:-${PREV_PROVIDER:-${AUTO_PROVIDER:-antigravity}}}}}"
PRO_MODEL="${ENV_PRO:-${MODEL_PRO:-}}"
REASONING_MODEL="${ENV_REASONING:-${MODEL_REASONING:-}}"
FAST_MODEL="${ENV_FAST:-${MODEL_FAST:-}}"

# Sanitize Windows CRLF (\r) if adapters.env was edited on Windows
PROVIDER="${PROVIDER//$'\r'/}"
PRO_MODEL="${PRO_MODEL//$'\r'/}"
REASONING_MODEL="${REASONING_MODEL//$'\r'/}"
FAST_MODEL="${FAST_MODEL//$'\r'/}"

# Antigravity-only model tiers are not valid model IDs for other providers.
discard_antigravity_only_model() {
  local variable_name="$1"
  local value="$2"

  case "$value" in
    inherit|pro|flash)
      printf "[WARN] %s='%s' is exclusive to Antigravity; omitting model override for provider '%s'.\n" "$variable_name" "$value" "$PROVIDER" >&2
      ;;
    *)
      printf '%s\n' "$value"
      ;;
  esac
}

case "$PROVIDER" in
  claude|deepseek|opencode)
    PRO_MODEL="$(discard_antigravity_only_model "MODEL_PRO" "$PRO_MODEL")"
    REASONING_MODEL="$(discard_antigravity_only_model "MODEL_REASONING" "$REASONING_MODEL")"
    FAST_MODEL="$(discard_antigravity_only_model "MODEL_FAST" "$FAST_MODEL")"
    ;;
esac

# Fallback: if MODEL_PRO is unset, pro-tier agents inherit MODEL_REASONING
EFFECTIVE_PRO="${PRO_MODEL:-$REASONING_MODEL}"

resolve_antigravity_model() {
  local value="$1"
  local default="$2"

  case "$value" in
    "")
      printf '%s\n' "$default"
      ;;
    inherit|pro|flash)
      printf '%s\n' "$value"
      ;;
    *)
      printf "[WARN] Antigravity subagent frontmatter only accepts 'inherit', 'pro', or 'flash' (got '%s'); falling back to '%s'.\n" "$value" "$default" >&2
      printf '%s\n' "$default"
      ;;
  esac
}

AG_PRO=""
AG_REASONING=""
AG_FAST=""

case "$PROVIDER" in
  antigravity)
    DEFAULT_OUT="$TARGET_DIR/.agents/agents"
    AG_REASONING="$(resolve_antigravity_model "$REASONING_MODEL" "inherit")"
    if [ -n "$PRO_MODEL" ]; then
      AG_PRO="$(resolve_antigravity_model "$PRO_MODEL" "inherit")"
    else
      AG_PRO="$AG_REASONING"
    fi
    AG_FAST="$(resolve_antigravity_model "$FAST_MODEL" "flash")"
    ;;
  claude|deepseek)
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
SKILLS_COUNT=0
RULES_COUNT=0

for src in "$AGENTS_SRC/"*.md; do
  [ -e "$src" ] || continue
  base="$(basename "$src")"
  awk -v provider="$PROVIDER" -v p_model="$EFFECTIVE_PRO" -v r_model="$REASONING_MODEL" -v f_model="$FAST_MODEL" \
      -v ag_pro="$AG_PRO" -v ag_reasoning="$AG_REASONING" -v ag_fast="$AG_FAST" '
    /^model_tier:[[:space:]]*pro[[:space:]]*$/ {
      if (provider == "antigravity") {
        print "model: " ag_pro
      } else if (p_model != "") {
        print "model: " p_model
      }
      next
    }
    /^model_tier:[[:space:]]*reasoning[[:space:]]*$/ {
      if (provider == "antigravity") {
        print "model: " ag_reasoning
      } else if (r_model != "") {
        print "model: " r_model
      }
      next
    }
    /^model_tier:[[:space:]]*fast[[:space:]]*$/ {
      if (provider == "antigravity") {
        print "model: " ag_fast
      } else if (f_model != "") {
        print "model: " f_model
      }
      next
    }
    /^model_tier:/ { next }
    /^access_scope:[[:space:]]*read-only[[:space:]]*$/ {
      if (provider == "antigravity") {
        print "commandExecutionPolicy: off"
      } else if (provider == "opencode") {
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
      if (provider == "antigravity") {
        print "commandExecutionPolicy: off"
      } else if (provider == "opencode") {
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

if [ "$PROVIDER" = "antigravity" ]; then
  SKILLS_SRC="$TARGET_DIR/.agents/kit/skills"
  SKILLS_OUT="$TARGET_DIR/.agents/skills"
  if [ -d "$SKILLS_SRC" ]; then
    mkdir -p "$SKILLS_OUT"
    for skill_src in "$SKILLS_SRC/"*/; do
      [ -d "$skill_src" ] || continue
      skill_src_trim="${skill_src%/}"
      skill_name="$(basename "$skill_src_trim")"
      skill_dest="$SKILLS_OUT/$skill_name"
      mkdir -p "$skill_dest"
      chmod -R u+w "$skill_dest" 2>/dev/null || true
      cp -R "$skill_src." "$skill_dest/"
      chmod -R u+w "$skill_dest"
      while IFS= read -r -d '' copied_file; do
        echo ".agents/skills/$skill_name/${copied_file#"$skill_src_trim/"}" >> "$TMP_MANIFEST"
      done < <(find "$skill_src_trim" -type f -print0)
      SKILLS_COUNT=$((SKILLS_COUNT + 1))
    done
  fi

  RULES_SRC="$TARGET_DIR/.agents/kit/rules"
  RULES_OUT="$TARGET_DIR/.agents/rules"
  if [ -d "$RULES_SRC" ]; then
    mkdir -p "$RULES_OUT"
    for rule_src in "$RULES_SRC/"*.md; do
      [ -e "$rule_src" ] || continue
      rule_base="$(basename "$rule_src")"
      case "$rule_base" in
        ponytail.md)
          rule_trigger="always_on"
          rule_description="Core simplicity, anti-slop, and trust-boundary engineering guardrails."
          replace_description=0
          ;;
        ux-principles.md)
          rule_trigger="model_decision"
          rule_description="Apply to all UI, frontend component, layout, styling, accessibility, and user-flow tasks."
          replace_description=1
          ;;
        *)
          rule_trigger="model_decision"
          rule_description="Project engineering rule ($rule_base)."
          replace_description=0
          ;;
      esac
      awk -v trigger="$rule_trigger" -v default_description="$rule_description" \
          -v replace_description="$replace_description" '
        function emit_frontmatter() {
          print "---"
          print "trigger: " trigger
          print "description: " default_description
          print "---"
        }
        { sub(/\r$/, "") }
        NR == 1 {
          if ($0 == "---") {
            in_frontmatter = 1
            print
            next
          }
          emit_frontmatter()
          print ""
          print
          next
        }
        in_frontmatter {
          if (skip_description_block) {
            if ($0 ~ /^[[:space:]]+/) {
              next
            }
            skip_description_block = 0
          }
          if ($0 == "---") {
            if (!has_trigger) {
              print "trigger: " trigger
            }
            if (!has_description) {
              print "description: " default_description
            }
            print
            in_frontmatter = 0
            next
          }
          if ($0 ~ /^trigger:/) {
            if (!has_trigger) {
              print "trigger: " trigger
              has_trigger = 1
            }
            next
          }
          if ($0 ~ /^description:/) {
            if (replace_description == 1 && !has_description) {
              print "description: " default_description
              if ($0 ~ /description:[[:space:]]*[>|]/) {
                skip_description_block = 1
              }
            } else {
              print
            }
            has_description = 1
            next
          }
          print
          next
        }
        { print }
      ' "$rule_src" > "$RULES_OUT/$rule_base"
      echo ".agents/rules/$rule_base" >> "$TMP_MANIFEST"
      RULES_COUNT=$((RULES_COUNT + 1))
    done
  fi
fi

prune_empty_adapter_dirs() {
  local dir="$1"

  while [ -n "$dir" ] && [ "$dir" != "/" ]; do
    case "$dir" in
      "$TARGET_DIR"|"$TARGET_DIR/.agents"|"$TARGET_DIR/.claude")
        break
        ;;
    esac
    rmdir "$dir" 2>/dev/null || break
    dir="$(dirname "$dir")"
  done
}

# Prune stale kit-managed files (handles removed agents/skills/rules and provider switches)
if [ -f "$SYNC_MANIFEST" ]; then
  while IFS= read -r prev; do
    prev="${prev//$'\r'/}"
    if [ -n "$prev" ] && ! grep -Fxq "$prev" "$TMP_MANIFEST"; then
      case "$prev" in
        /*) stale_path="$prev" ;;
        *)  stale_path="$TARGET_DIR/$prev" ;;
      esac
      rm -f "$stale_path"
      prune_empty_adapter_dirs "$(dirname "$stale_path")"
    fi
  done < "$SYNC_MANIFEST"
fi
mv "$TMP_MANIFEST" "$SYNC_MANIFEST"

if [ "$PROVIDER" = "antigravity" ]; then
  echo "Synced $COUNT agents, $SKILLS_COUNT skills, and $RULES_COUNT rules (provider: antigravity)."
else
  echo "Synced $COUNT agents to $AGENTS_OUT (provider: $PROVIDER)."
fi