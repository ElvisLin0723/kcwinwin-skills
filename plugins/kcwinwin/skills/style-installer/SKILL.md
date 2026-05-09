---
name: style-installer
description: ⭐ 一句話安裝 10 風格之一 Skill — 學員從 10 個市場驗證風格（莫蘭迪奶油 / 韓系奶茶 / 純白極簡 / 莓果甜心 / 抹茶森林 / 千禧粉嫩 / 暖陽奶油 / 復古港風 / Y2K / 黑金高級）挑 1 個，本 Skill 自動產出完整 Style Token 寫進 05_品牌視覺規範.md + 同步 Custom Instructions + 給 3 個套用範例驗證。對應講義 PART 1.5。給「不會選色 / 不懂設計 / 不想反向工程 Pinterest」的新手。
---

# Style Installer · 10 風格挑 1 一句話安裝 ⭐

## 觸發時機

- 學員說「裝風格」「我選 [風格名]」「直接給我 [N] 號風格」
- 講義 PART 1.5 「路線 A：10 風格挑 1」
- 學員不想做 PART 1.6 的 Pinterest 反向工程

## 跟 visual-style-explorer 的差別

| 維度 | `style-installer`（本 Skill） | `visual-style-explorer` |
|---|---|---|
| 模式 | 從 10 預設挑 1 一句話安裝 | Pinterest 反向工程，4 階段拆解 |
| 時間 | 5 分鐘 | 30 分鐘 |
| 結果 | 市場驗證的標準風格 | 100% 個人化（看你 reference） |
| 適合 | 新手 / 沒時間 / 不確定自己要什麼 | 有審美主張、看到喜歡的設計能 save |
| 輸出檔 | `05_品牌視覺規範.md` | `05b_我的Pinterest風格Token.md` |

兩條路選 1，不要兩條都跑（會打架）。

## 10 風格庫

| # | 風格 | 適合 TA | 主色 / 輔色 / 點綴 |
|---|---|---|---|
| 1 | 莫蘭迪奶油 | 溫柔知性 / 高端保養 / 25-45 歲 | #E8DDD4 / #B8A99A / #6B5D54 |
| 2 | 韓系奶茶 | 日常親切 / 保健日用 / 28-40 歲 | #C8A47E / #E8D5B9 / #5C4A3A |
| 3 | 純白極簡 | 高級精品 / 醫美抗老 / 30-50 歲 | #FFFFFF / #1A1A1A / #D4AF37 |
| 4 | 莓果甜心 | 浪漫少女 / 香氛彩妝 / 22-35 歲 | #B83B5E / #F5C7CE / #8B0000 |
| 5 | 抹茶森林 | 自然療癒 / 有機保健 / 28-45 歲 | #87A878 / #E8E4D0 / #4A5D3A |
| 6 | 千禧粉嫩 | 活潑年輕 / 學生族 / 18-28 歲 | #FFB6C1 / #FFF0F5 / #FF69B4 |
| 7 | 暖陽奶油 | 元氣陽光 / 維他命運動 / 25-40 歲 | #F4A261 / #FFE8D6 / #E76F51 |
| 8 | 復古港風 | 文青懷舊 / 漢方滋補 / 30-50 歲 | #8B3A3A / #D4B896 / #3A2E2A |
| 9 | Y2K 潮流 | 個性女王 / 潮流彩妝 / 18-30 歲 | #C77DFF / #FFD700 / #00F0FF |
| 10 | 黑金高級 | 都會質感 / 抗老輕醫美 / 35-55 歲 | #1A1A1A / #D4AF37 / #8B0000 |

## 學員體驗

```
學員：「啟動 style-installer，我選第 1 號 莫蘭迪奶油」

本 Skill：
  ✅ 已抓取莫蘭迪奶油完整 Style Token
  ✅ 寫進 05_品牌視覺規範.md
  ✅ Custom Instructions 已加：「所有產出套 05 Style Token，不可改色／改字／違反 Never」
  
  📋 3 個驗證範例：
  1. 200 字貼文（套語氣 + 關鍵詞）：[範例]
  2. generate_image prompt（套色溫 + 場景）：[範例]
  3. generate_video prompt（套拍攝感 + 動作）：[範例]
  
  Style Token 已就緒，後面所有貼文 / 圖片 / 影片自動套用。
```

## 4 大產出（每個風格都有）

### 1. 完整 Style Token（寫進 05_品牌視覺規範.md）

```markdown
# 我的 Style Token：[風格名]

## 色彩
- 主色 [HEX]（[顏色名]）
- 輔色 [HEX]（[顏色名]）
- 點綴 [HEX]（[顏色名]）
- 禁色：[列表]

## 字體
- 中文：[具體字體名] / [備援]
- 英文：[具體字體名] / [備援]
- 字重：[偏好]

## 語氣 5 關鍵詞
[5 個詞]

## 寫作規則 Always 5 條
✓ ...
## 寫作規則 Never 5 條
✗ ...

## 排版規則
✓ 圖文比 / 元素數量 / 留白 / 邊框

## 圖片風格指示
✓ 光線 / 場景 / 模特表情 / 色調
```

### 2. 法規敏感詞護欄（依風格調整）

不同風格有不同 tone，但所有風格共用法規禁字：
```
治療 / 治癒 / 療效 / 100% / 神奇 / 殺菌 / 預防
→ 自動替換成：幫助 / 比較好 / 我覺得有差 / 身體比較有底氣
```

### 3. Custom Instructions 自動加註

```
所有產出（文字 / generate_image prompt / generate_video prompt）必須：
  ✓ 套用知識庫 05 的 Style Token
  ✓ 不可改色、不可改字體、不可違反 Never 規則
  ✓ 圖片 prompt 自動帶入色溫氛圍關鍵詞
```

### 4. 3 個套用範例（驗證 Token 正常運作）

驗證範例 A · 200 字貼文：
- 套用語氣 5 關鍵詞 + 寫作 Always/Never
- 帶 1-2 個風格特徵句

驗證範例 B · `generate_image` prompt：
- aspect_ratio: 4:5
- model_id: nano_banana_pro
- 自動帶風格色溫關鍵字（例：莫蘭迪 → "muted morandi tones, soft cream beige #E8DDD4 ambient light"）

驗證範例 C · `generate_video` prompt：
- 自動帶風格拍攝感（例：純白極簡 → "minimalist Apple-store luxury, sharp focus, NO additional props"）

## 學員不滿意時

```
「主色看起來太淡」→ 給 3 個變體（深 5%、深 10%、深 15%）讓學員選
「字體不喜歡」→ 列同風格內 3 個備援字體
「想換另一個風格」→ 直接覆蓋 05_品牌視覺規範.md（不保留舊版本，學員只能有 1 個主風格）
```

## 與其他 Skill 銜接

- 上游：`brand-foundation-builder`（品牌一頁紙）/ `brand-pack`（總覽）
- 下游：`scene-multiplier` / `product-multi-style-ads` / `post-writer-12-types` / 所有產生圖文的 skill

## 不要做的事

- ❌ 不要鼓勵學員「自己組合 2 個風格」（新手做出來 80% 沒記憶點）
- ❌ 不要在 10 種以外自創（要自製走 PART 1.6 Pinterest 反向工程）
- ❌ 不要改學員選定後的 Style Token 不告知（要動 Token 必須學員確認）
