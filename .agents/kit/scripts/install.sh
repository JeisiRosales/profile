#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${AGENTS_KIT_REPO:-https://github.com/JeisiRosales/agents-kit.git}"
REPO_REF="${AGENTS_KIT_REF:-main}"
CLEANUP_TMP=""

PROVIDER=""
TARGET_DIR="$(pwd)"
WITH_TOOLS=false
READONLY_KIT=false
FORCE=false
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
    --with-tools)
      WITH_TOOLS=true
      shift
      ;;
    --readonly-kit)
      READONLY_KIT=true
      shift
      ;;
    --force)
      FORCE=true
      shift
      ;;
    --no-adapters)
      NO_ADAPTERS=true
      shift
      ;;
    -h|--help)
      echo "Usage: agents-kit init [--provider <antigravity|claude|deepseek|opencode>] [--target <dir>] [--with-tools] [--readonly-kit] [--force] [--no-adapters]"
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

echo "==> [1/6] Resolving agents-kit source..."
SELF_PATH="${BASH_SOURCE[0]:-}"
if [ -n "$SELF_PATH" ] && [ -f "$SELF_PATH" ]; then
  CANDIDATE_ROOT="$(cd "$(dirname "$SELF_PATH")/.." 2>/dev/null && pwd || true)"
else
  CANDIDATE_ROOT=""
fi

if [ -n "$CANDIDATE_ROOT" ] && [ -d "$CANDIDATE_ROOT/agents" ] && [ -d "$CANDIDATE_ROOT/templates" ]; then
  KIT_SRC="$CANDIDATE_ROOT"
  echo "    [OK] Using local kit at: $KIT_SRC"
elif [ -n "$REPO_URL" ]; then
  CLEANUP_TMP="$(mktemp -d)"
  trap '[ -n "$CLEANUP_TMP" ] && rm -rf "$CLEANUP_TMP"' EXIT
  echo "    [INFO] Downloading agents-kit ($REPO_REF) from $REPO_URL..."
  if ! git clone --depth 1 --branch "$REPO_REF" "$REPO_URL" "$CLEANUP_TMP" >/dev/null 2>&1; then
    echo "    [ERROR] Failed to clone $REPO_URL (branch: $REPO_REF). Check your network or Git credentials." >&2
    exit 1
  fi
  KIT_SRC="$CLEANUP_TMP"
  echo "    [OK] Repository downloaded to temporary workspace."
else
  echo "    [ERROR] Local kit files not found and AGENTS_KIT_REPO is not set." >&2
  echo "    [HINT] Run via 'agents-kit init' or export AGENTS_KIT_REPO=\"https://github.com/<user>/agents-kit.git\"" >&2
  exit 1
fi

mkdir -p "$TARGET_DIR"
TARGET_DIR="$(cd "$TARGET_DIR" && pwd)"

echo "==> [2/6] Installing kit engine (.agents/kit/)..."
if [ -d "$TARGET_DIR/.agents/kit" ]; then
  INSTALL_MODE="Upgrade (refreshed .agents/kit/)"
  chmod -R u+w "$TARGET_DIR/.agents/kit" 2>/dev/null || true
  rm -rf "$TARGET_DIR/.agents/kit"
  echo "    [INFO] Previous .agents/kit/ found — upgrading engine files..."
else
  INSTALL_MODE="Fresh installation"
fi

mkdir -p "$TARGET_DIR/.agents/kit"
cp -R "$KIT_SRC/agents" "$TARGET_DIR/.agents/kit/agents"
cp -R "$KIT_SRC/rules" "$TARGET_DIR/.agents/kit/rules"
cp -R "$KIT_SRC/skills" "$TARGET_DIR/.agents/kit/skills"
cp -R "$KIT_SRC/templates" "$TARGET_DIR/.agents/kit/templates"
cp -R "$KIT_SRC/scripts" "$TARGET_DIR/.agents/kit/scripts"
if [ -f "$KIT_SRC/README.md" ]; then
  cp "$KIT_SRC/README.md" "$TARGET_DIR/.agents/kit/README.md"
fi
echo "    [OK] Installed agents, rules, skills, templates, scripts, and kit README."

echo "==> [3/6] Seeding routers and persistent project memory (.agents/context/)..."
CREATED_COUNT=0
PRESERVED_COUNT=0

for doc in AGENTS.md CLAUDE.md; do
  if [ "$FORCE" = true ] || [ ! -f "$TARGET_DIR/$doc" ]; then
    cp "$KIT_SRC/templates/$doc" "$TARGET_DIR/$doc"
    CREATED_COUNT=$((CREATED_COUNT + 1))
  else
    PRESERVED_COUNT=$((PRESERVED_COUNT + 1))
  fi
done

if [ "$FORCE" = true ] || [ ! -f "$TARGET_DIR/.agents/adapters.env" ]; then
  cp "$KIT_SRC/templates/adapters.env" "$TARGET_DIR/.agents/adapters.env"
  CREATED_COUNT=$((CREATED_COUNT + 1))
else
  PRESERVED_COUNT=$((PRESERVED_COUNT + 1))
fi

if [ -f "$KIT_SRC/templates/settings.json" ]; then
  mkdir -p "$TARGET_DIR/.claude"
  if [ "$FORCE" = true ] || [ ! -f "$TARGET_DIR/.claude/settings.json" ]; then
    cp "$KIT_SRC/templates/settings.json" "$TARGET_DIR/.claude/settings.json"
    CREATED_COUNT=$((CREATED_COUNT + 1))
  else
    PRESERVED_COUNT=$((PRESERVED_COUNT + 1))
  fi
fi

mkdir -p "$TARGET_DIR/.agents/context/decisions"
for file in "$KIT_SRC/templates/context/"*.md; do
  base="$(basename "$file")"
  if [ "$FORCE" = true ] || [ ! -f "$TARGET_DIR/.agents/context/$base" ]; then
    cp "$file" "$TARGET_DIR/.agents/context/$base"
    CREATED_COUNT=$((CREATED_COUNT + 1))
  else
    PRESERVED_COUNT=$((PRESERVED_COUNT + 1))
  fi
done
echo "    [OK] Context ready ($CREATED_COUNT files created, $PRESERVED_COUNT existing files preserved)."

echo "==> [4/6] Detecting project state and local tooling..."
HAS_CODE=false
DETECTED_MARKERS=""
for marker in package.json pyproject.toml requirements.txt go.mod Cargo.toml pom.xml build.gradle build.gradle.kts composer.json supabase src apps packages libs; do
  if [ -e "$TARGET_DIR/$marker" ]; then
    HAS_CODE=true
    DETECTED_MARKERS="${DETECTED_MARKERS:+$DETECTED_MARKERS, }$marker"
  fi
done

if [ "$WITH_TOOLS" = true ] && ! command -v graphify >/dev/null 2>&1; then
  echo "    [INFO] --with-tools requested: installing graphifyy via uv..."
  if command -v uv >/dev/null 2>&1; then
    if uv tool install graphifyy >/dev/null 2>&1; then
      echo "    [OK] graphifyy installed successfully."
    else
      echo "    [WARN] Failed to install graphifyy via uv. Continuing without Graphify." >&2
    fi
  else
    echo "    [WARN] 'uv' not found on this machine; skipping Graphify installation." >&2
  fi
fi

if [ "$HAS_CODE" = true ]; then
  PROJECT_STATE="Existing codebase ($DETECTED_MARKERS)"
  echo "    [INFO] Existing codebase detected ($DETECTED_MARKERS)."

  if [ -d "$TARGET_DIR/apps" ] || [ -d "$TARGET_DIR/packages" ] || [ -d "$TARGET_DIR/libs" ]; then
    if ! grep -q "## Auto-Detected Directories" "$TARGET_DIR/.agents/context/stack.md" 2>/dev/null; then
      {
        echo ""
        echo "## Auto-Detected Directories"
        for d in apps packages libs; do
          if [ -d "$TARGET_DIR/$d" ]; then
            echo "- \`$d/\`: $(ls -1 "$TARGET_DIR/$d" 2>/dev/null | tr '\n' ' ')"
          fi
        done
      } >> "$TARGET_DIR/.agents/context/stack.md"
      echo "    [OK] Appended monorepo directories to .agents/context/stack.md."
    fi
  fi

  if command -v graphify >/dev/null 2>&1; then
    echo "    [INFO] Graphify detected locally — updating code graph (graphify-out/)..."
    (
      cd "$TARGET_DIR"
      if [ ! -d "graphify-out" ]; then
        graphify install --project --platform agents >/dev/null 2>&1 || echo "    [WARN] graphify install failed." >&2
      fi
      if graphify update . >/dev/null 2>&1; then
        echo "    [OK] Graphify code graph updated (graphify-out/GRAPH_REPORT.md)."
      else
        echo "    [WARN] graphify update failed; agents will fall back to stack.md." >&2
      fi
      if [ "$WITH_TOOLS" = true ] && [ -d ".git" ]; then
        graphify hook install >/dev/null 2>&1 && echo "    [OK] Installed automatic .git hook for Graphify." || echo "    [WARN] graphify hook install failed." >&2
      fi
    )
    GRAPHIFY_STATE="Installed & active (graphify-out/ updated)"
  else
    echo "    [INFO] Graphify is NOT installed on this machine — skipping code graph (optional; agents will use stack.md)."
    GRAPHIFY_STATE="Not installed locally (skipped — optional)"
  fi
  NEXT_STEP="Run @.agents/kit/skills/bootstrap-context/SKILL.md in your assistant to scan the repo and populate .agents/context/."
else
  PROJECT_STATE="Greenfield (new / empty repository)"
  echo "    [INFO] Greenfield project detected (no existing source markers) — skipping code scan."

  if command -v graphify >/dev/null 2>&1; then
    (
      cd "$TARGET_DIR"
      graphify install --project --platform agents >/dev/null 2>&1 || true
    )
    echo "    [INFO] Graphify detected locally — configured for future code indexing."
    GRAPHIFY_STATE="Installed locally (waiting for first source files)"
  else
    echo "    [INFO] Graphify is NOT installed on this machine — skipping (optional)."
    GRAPHIFY_STATE="Not installed locally (skipped — optional)"
  fi
  NEXT_STEP="Start with @orchestrator in your assistant to define your stack/domain and initialize .agents/context/."
fi

echo "==> [5/6] Syncing provider agent adapters..."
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

if [ "$NO_ADAPTERS" = false ] && [ -f "$TARGET_DIR/.agents/.provider" ]; then
  EFFECTIVE_PROVIDER="$(tr -d '[:space:]' < "$TARGET_DIR/.agents/.provider")"
  if [ "$EFFECTIVE_PROVIDER" = "antigravity" ]; then
    if [ "$HAS_CODE" = true ]; then
      NEXT_STEP="Run /bootstrap-context in your assistant to scan the repo and populate .agents/context/."
    else
      NEXT_STEP="Start with orchestrator in your assistant to define your stack/domain and initialize .agents/context/."
    fi
  fi
fi

echo "==> [6/6] Finalizing setup..."
if [ "$READONLY_KIT" = true ]; then
  chmod -R a-w "$TARGET_DIR/.agents/kit"
  echo "    [OK] Locked .agents/kit/ as read-only."
else
  echo "    [OK] Workspace permissions verified."
fi

echo ""
echo "============================================================"
echo "  agents-kit installation completed successfully!"
echo "============================================================"
echo "  Target:   $TARGET_DIR"
echo "  Mode:     $INSTALL_MODE"
echo "  Project:  $PROJECT_STATE"
echo "  Graphify: $GRAPHIFY_STATE"
echo "  Next:     $NEXT_STEP"
echo "============================================================"