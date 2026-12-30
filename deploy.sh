#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

if ! command -v zola >/dev/null 2>&1; then
  echo "未找到 zola，请先执行: brew install zola"
  exit 1
fi

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "当前目录不是 git 仓库"
  exit 1
fi

branch="$(git rev-parse --abbrev-ref HEAD)"
if [ "$branch" != "main" ]; then
  echo "当前分支是 ${branch}，请在 main 上部署"
  exit 1
fi

tracked_private="$(git ls-files -- 'content/writing/private' | grep -v '^content/writing/private/_index.md$' || true)"
if [ -n "$tracked_private" ]; then
  echo "发现已跟踪的私有文件，已停止部署："
  echo "$tracked_private"
  exit 1
fi

echo "检查并构建站点..."
zola check
zola build
touch public/.nojekyll

if [ -n "$(git status --porcelain)" ]; then
  git add -A
  staged_private="$(git diff --cached --name-only -- 'content/writing/private' | grep -v '^content/writing/private/_index.md$' || true)"
  if [ -n "$staged_private" ]; then
    echo "发现私有文件被加入提交，已停止部署："
    echo "$staged_private"
    git reset >/dev/null
    exit 1
  fi
  message="${1:-Deploy blog $(date '+%Y-%m-%d %H:%M:%S')}"
  git commit -m "$message"
else
  echo "没有需要提交的改动"
fi

echo "推送到 origin/main ..."
git push origin main

echo "已推送。GitHub Actions 会构建并发布到 gh-pages。"
echo "线上地址: https://kongber.github.io/blog/"
