# ✅ 安裝驗證提示詞

不論用 Claude Code 還是 Claude.ai 網頁/App，**安裝完都貼這段**到 Claude，看回應對不對：

---

## 🧪 驗證提示詞（複製這整段貼到 Claude）

```
請執行以下 5 項自我檢測，逐項回答：

1. 你現在能看到「kcwinwin-brand-pack」這個 Skill 嗎？（YES/NO + 回我描述）
2. 列出你目前載入的 KCWinWin Skills 總數（應該 = 64）
3. 隨機抽 3 個 Skill 名稱給我看
4. 啟動 idea-brainstorm，主題：「換季免疫力」，給我 5 個切角
5. 在這 5 個切角裡有沒有出現我的「客群名稱」「品牌色」「口頭禪」？
   （如果你不知道我是誰 → 代表 Custom Instructions 或資料庫沒裝好）

最後告訴我：✅ 全部通過 / ⚠️ 部分通過（列出缺什麼）/ ❌ 沒裝好（列出問題）
```

---

## 🟢 安裝成功的標準

Claude 必須回應：

- ✅ 看得到 brand-pack
- ✅ Skills 數量 = 64（±2 容錯）
- ✅ 能列出 3 個 Skill 名稱（例如 idea-brainstorm、post-writer、script-writer）
- ✅ 5 個切角內容出現你的客群描述、品牌色 HEX、或你常講的口頭禪

## 🔴 失敗的常見原因

| 症狀 | 原因 | 解法 |
|------|------|------|
| 「我看不到任何 Skill」 | Skills 沒上傳到 Project Knowledge | 重做安裝 Step 3 |
| 「我不知道你是誰」 | Custom Instructions 沒貼 | 把 `custom-instructions.txt` 內容貼到 Project Settings |
| 「切角很泛、不像我」 | 12 份資料庫沒上傳或沒填 | 至少把 01-06 共 6 份填好上傳 |
| 「Skills 數量只有 10 幾個」 | 上傳一半就停了 | Project Knowledge 上限是 200 檔，繼續傳完 |
