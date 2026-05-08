#!/usr/bin/env bash
# KCWinWin × Elvis AI 電商內容實戰班 — Claude.ai 網頁版一鍵安裝助手
# 用法（Mac / Linux）：
#   curl -fsSL https://raw.githubusercontent.com/ElvisLin0723/kcwinwin-skills/main/install-claude-app.sh | bash
#
# 這個腳本會：
# 1. 把整包下載到 ~/Downloads/kcwinwin-skills
# 2. 用 Finder 打開資料夾，方便你拖檔到 Claude.ai Project Knowledge
# 3. 把 Custom Instructions 複製到剪貼簿
# 4. 在瀏覽器開 Claude.ai

set -e

REPO="https://github.com/ElvisLin0723/kcwinwin-skills"
DEST="$HOME/Downloads/kcwinwin-skills"

echo "📦 KCWinWin Skills 一鍵安裝助手"
echo "================================"
echo ""

# Step 1: clone or pull
if [ -d "$DEST/.git" ]; then
  echo "🔄 偵測到舊版本，更新中..."
  cd "$DEST" && git pull --quiet
else
  echo "⬇️  下載最新版本到 $DEST ..."
  rm -rf "$DEST"
  git clone --quiet --depth 1 "$REPO" "$DEST"
fi

echo "✅ 下載完成"
echo ""

# Step 2: copy Custom Instructions to clipboard (Mac only)
if command -v pbcopy >/dev/null 2>&1; then
  cat "$DEST/claude-app/custom-instructions.txt" | pbcopy
  echo "📋 Custom Instructions 已複製到剪貼簿（待會貼到 Project Settings）"
fi

# Step 3: open Finder
if [ "$(uname)" = "Darwin" ]; then
  open "$DEST/claude-app"
  echo "📂 已打開資料夾，請依照以下順序處理："
  echo ""
  echo "   ① 開 https://claude.ai → Projects → + Create Project"
  echo "   ② Project Settings → Custom Instructions → 直接貼（剪貼簿已準備好）"
  echo "   ③ Project Knowledge → 把 01_資料庫_12份模板/ 全部拖入"
  echo "   ④ Project Knowledge → 把 02_所有Skills_全選拖到ProjectKnowledge/ 全部拖入"
  echo ""

  # Ask before opening browser
  read -p "要現在打開 Claude.ai 嗎？(y/N) " -n 1 -r
  echo
  if [[ $REPLY =~ ^[Yy]$ ]]; then
    open "https://claude.ai/projects"
  fi
else
  echo "資料夾位置：$DEST/claude-app"
fi

echo ""
echo "✅ 完成！安裝完請貼 VERIFY.md 裡的驗證提示詞測試。"
echo "   驗證提示詞：$DEST/VERIFY.md"
