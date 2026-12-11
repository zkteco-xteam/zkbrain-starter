#!/usr/bin/env bash
# ==============================================================================
# ZKBrain Starter Kit 一键校验并直推同步至独立 GitHub 仓库脚本 (Linux / macOS / CI)
# 单一真实来源 (SSOT): project_kpm/starter-templates
# 目标公开仓库: https://github.com/zkteco-xteam/zkbrain-starter.git
# ==============================================================================
set -euo pipefail

REPO_URL="${STARTER_REPO_URL:-git@github.com:zkteco-xteam/zkbrain-starter.git}"
BRANCH="${STARTER_BRANCH:-main}"
SKIP_VERIFY="${SKIP_VERIFY:-0}"
DRY_RUN="${DRY_RUN:-0}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STARTER_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
STAGE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/zkbrain-starter-sync.XXXXXX")"

cleanup() {
  rm -rf "$STAGE_DIR"
}
trap cleanup EXIT

echo "=============================================================================="
echo "ZKBrain Starter Kit 校验与直推同步 (SSOT -> zkbrain-starter)"
echo "源目录  : $STARTER_ROOT"
echo "目标仓库: $REPO_URL ($BRANCH)"
echo "=============================================================================="

if [[ "$SKIP_VERIFY" != "1" ]]; then
  echo ""
  echo "[1/4] 正在执行全模板自动化校验 (verify_templates.py)..."
  PYTHONIOENCODING=utf-8 python3 -B "$SCRIPT_DIR/verify_templates.py"
else
  echo ""
  echo "[1/4] 已跳过 verify_templates.py 检查 (SKIP_VERIFY=1)"
fi

MONO_ROOT="$(cd "$STARTER_ROOT/../.." && pwd)"
MONO_SHA="$(git -C "$MONO_ROOT" rev-parse --short HEAD 2>/dev/null || true)"
if [[ -n "${COMMIT_MESSAGE:-}" ]]; then
  MSG="$COMMIT_MESSAGE"
elif [[ -n "$MONO_SHA" ]]; then
  MSG="chore(sync): sync starter-templates from project_kpm ($MONO_SHA)"
else
  MSG="chore(sync): sync starter-templates from project_kpm"
fi

echo ""
echo "[2/4] 正在临时目录浅克隆目标仓库..."
git clone --depth 1 --branch "$BRANCH" "$REPO_URL" "$STAGE_DIR"

echo ""
echo "[3/4] 正在以增量镜像方式同步模板文件（跳过本地构建/IDE缓存）..."
find "$STAGE_DIR" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +

tar -C "$STARTER_ROOT" \
  --exclude='./scripts' \
  --exclude='.git' \
  --exclude='.gradle' \
  --exclude='.kotlin' \
  --exclude='.idea' \
  --exclude='.vscode' \
  --exclude='build' \
  --exclude='node_modules' \
  --exclude='dist' \
  --exclude='obj' \
  --exclude='__pycache__' \
  --exclude='*.pyc' \
  --exclude='*.iml' \
  --exclude='.DS_Store' \
  --exclude='local.properties' \
  --exclude='.env' \
  --exclude='.env.local' \
  --exclude='templates/windows-desktop/csharp/bin' \
  -cf - . | tar -C "$STAGE_DIR" -xf -

cd "$STAGE_DIR"
git add -A
if [[ -f "templates/windows-desktop/bin/x64/zkbrain_sec.dll" ]]; then
  git add -f "templates/windows-desktop/bin/x64/zkbrain_sec.dll"
fi

if [[ -z "$(git status --porcelain)" ]]; then
  echo ""
  echo "目标仓库已是最新状态，无需推送新提交。"
  exit 0
fi

echo ""
echo "检测到以下同步变更:"
git status -s

if [[ "$DRY_RUN" == "1" ]]; then
  echo ""
  echo "[DRY_RUN=1] 演练模式：已完成镜像对比，未执行 commit 与 push。"
  exit 0
fi

echo ""
echo "[4/4] 正在提交并增量推送至 $BRANCH 分支..."
git commit -m "$MSG"
git push origin "$BRANCH"

NEW_SHA="$(git rev-parse --short HEAD)"
echo ""
echo "同步完成! zkbrain-starter ($BRANCH) 已更新至提交: $NEW_SHA"
