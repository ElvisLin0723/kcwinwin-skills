# KCWinWin × Elvis AI 電商內容實戰班 — Skills 一鍵安裝包 · v13

> 📖 **線上講義（v13，27 頁分頁式）**：[https://elvislin0723.github.io/kcwinwin-skills/](https://elvislin0723.github.io/kcwinwin-skills/)
>
> 任何裝置打開都能看（手機左右滑、電腦 ← → 翻頁、`Esc` 開目錄）。所有 Prompt 都有 Copy 鈕。

> 把 Elvis 的整個 Claude 大腦（**68 個 Skills + 12 份資料庫模板 + 5 份個人品牌工具 + Custom Instructions**）一次裝到你的 Claude，從此不用一個一個拖檔。

> **v13 更新（2026-05-09）**
> - **新增 4 個核心 Skill**：`knowledge-builder-master` / `scene-multiplier` / `lipsync-quote` / `style-installer`
> - **校正** `reels-90s-builder` + `product-multi-style-ads` 對齊真實 Higgsfield MCP schema
>   （`nano_banana_pro` / `gpt_image_2` / `kling_2_6_lipsync` / `seedance_2_0` 取代過時的 `marketing_studio_image` / `wan_2_7` / `nano_banana_2`）
> - 對應全新 **v13 講義**（27 頁分頁式 HTML，A 組 10 + B 組 10 + C 組 10 = 32 張素材庫地基）

---

## 📦 這個 Repo 包什麼？

| 內容 | 數量 | 路徑 |
|------|------|------|
| Claude Skills（可啟動工具） | **68** | `plugins/kcwinwin/skills/` |
| Claude.ai 用資源（攤平好拖） | 全部 | `claude-app/` |
| 資料庫模板（要填空） | 12 | `claude-app/01_資料庫_12份模板/` |
| 個人品牌建立工具 | 5 | `claude-app/00_先填這個_個人品牌建立工具/` |
| Custom Instructions | 1 | `claude-app/custom-instructions.txt` |
| 設計參考文件 | 8 | `claude-app/99_設計參考文件/` |

### v13 新增的 4 個 Skill

| Skill name（啟動指令） | 用途 | 對應講義頁 |
|---|---|---|
| `knowledge-builder-master` | 萬用 Knowledge 吸收（過去貼文 / 客戶 LINE / 廠商 DM / 競品截圖一次餵） | PART 1.3 |
| `style-installer` | 10 風格挑 1 一句話安裝（5 分鐘新手版，取代 visual-style-explorer 的 30 分鐘 Pinterest 反向工程） | PART 1.5 |
| `scene-multiplier` | 1+1 → 20 張素材包（A 組人+產品 10 + B 組純人 10，nano_banana_pro 雙 reference） | PART 2.2 / 2.3 |
| `lipsync-quote` | 5-12 字短金句對嘴限動 5-8 秒（kling_2_6_lipsync） | PART 3.5 |

---

## 🚀 兩種安裝方式（看你用哪個 Claude）

### 🅰 方式 A：Claude Code CLI（terminal 工具）

**適合：** 會用 terminal 的進階學員、開發者

```bash
# 在 Claude Code 裡輸入這兩行：
/plugin marketplace add ElvisLin0723/kcwinwin-skills
/plugin install kcwinwin@kcwinwin-skills
```

完成。Claude Code 會自動載入全部 64 個 Skills。

---

### 🅱 方式 B：Claude.ai 網頁版 / 桌面 App（大多數學員）

> ⚠️ Claude.ai 沒有 plugin 一鍵安裝機制，但這個 repo 把所有檔案攤平好讓你**只要拖兩次**。

#### 🖥 電腦（Mac / Linux）一鍵安裝助手

打開 Terminal，貼這行：

```bash
curl -fsSL https://raw.githubusercontent.com/ElvisLin0723/kcwinwin-skills/main/install-claude-app.sh | bash
```

腳本會自動：
1. 下載整包到 `~/Downloads/kcwinwin-skills`
2. 把 Custom Instructions 複製到剪貼簿
3. 打開 Finder + Claude.ai

接下來在 Claude.ai：
1. **Projects → + Create Project**，命名「[你的名字] × KCWinWin」
2. **Settings → Custom Instructions** → 直接 ⌘V 貼上 → 存檔
3. **Project Knowledge** → 把 `01_資料庫_12份模板/` 全選拖入
4. **Project Knowledge** → 把 `02_所有Skills_全選拖到ProjectKnowledge/` 全選拖入（64 個檔案）

#### 📱 iPad / iPhone 安裝

iPad 上沒有 terminal，但一樣可以裝：

1. **Safari 開** → https://github.com/ElvisLin0723/kcwinwin-skills
2. 點綠色 **「Code ▼」** 按鈕 → **「Download ZIP」**
3. 下載完用「**檔案 App**」打開那個 zip → 自動解壓
4. 開 **Claude App**（或 Safari 進 claude.ai）
5. 進入你的 Project：
   - **Custom Instructions**：用檔案 App 打開 `custom-instructions.txt` → 全選複製 → 貼到 Project Settings
   - **Project Knowledge**：點「+」上傳 → 從檔案 App 選 `claude-app/01_資料庫_12份模板/` 內所有檔
   - 再上傳一次 → 從 `claude-app/02_所有Skills_全選拖到ProjectKnowledge/` 全選

> 💡 iPad 小技巧：在檔案 App 裡，長按一個檔 → 點「全選」→ 一次選完整個資料夾再拖到 Claude。

---

## ✅ 驗證安裝是否成功

不論用哪種方式，安裝完都做這個測試：

打開你裝好的地方（Claude Code 或你的 Claude Project），貼這段：

```
請執行以下 5 項自我檢測，逐項回答：

1. 你現在能看到「kcwinwin-brand-pack」這個 Skill 嗎？
2. 列出你目前載入的 KCWinWin Skills 總數（應該 = 64）
3. 隨機抽 3 個 Skill 名稱給我看
4. 啟動 idea-brainstorm，主題：「換季免疫力」，給我 5 個切角
5. 在這 5 個切角裡有沒有出現我的「客群名稱」「品牌色」「口頭禪」？

最後告訴我：✅ 全部通過 / ⚠️ 部分通過（列出缺什麼）/ ❌ 沒裝好
```

完整驗證細節（成功/失敗判斷標準、排錯表）：[VERIFY.md](VERIFY.md)

---

## 🔄 如何更新（Elvis 自己用）

當你修改了任何 Skill 或新增 Skill：

```bash
cd ~/kcwinwin-skills
# 把改動放進來（例如改了某個 SKILL.md）
git add -A
git commit -m "update: <描述改了什麼>"
git push
```

學員端更新方式：
- **Claude Code 用戶**：在 Claude Code 輸入 `/plugin marketplace update kcwinwin-skills`，再 `/plugin install kcwinwin@kcwinwin-skills`
- **Claude.ai 用戶**：重跑 `curl ... install-claude-app.sh | bash`，腳本會自動 `git pull`，然後把更動過的檔重新拖到 Project Knowledge（Knowledge 不會自動同步，要手動覆蓋）

---

## 📂 完整目錄

```
kcwinwin-skills/
├── README.md                     ← 你正在看的這個
├── VERIFY.md                     ← 驗證提示詞
├── install-claude-app.sh         ← Mac/Linux 一鍵安裝助手
├── .claude-plugin/
│   └── marketplace.json          ← Claude Code 識別檔
├── plugins/
│   └── kcwinwin/
│       ├── .claude-plugin/plugin.json
│       └── skills/               ← 64 個 SKILL.md（用英文 slug 命名）
└── claude-app/                   ← Claude.ai 用戶的攤平資源
    ├── custom-instructions.txt
    ├── 00_先填這個_個人品牌建立工具/   (5 份)
    ├── 01_資料庫_12份模板/             (12 份)
    ├── 02_所有Skills_全選拖到ProjectKnowledge/  (64 份)
    └── 99_設計參考文件/                (8 份)
```

---

## 📞 安裝出問題

LINE / Telegram 學員社群 — 直接 tag 講師
