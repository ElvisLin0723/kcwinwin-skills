---
name: product-multi-style-ads
description: ⭐⭐ v13 廣告圖工作流 — 用 1 張產品照（M02）產 10 種風格廣告圖（M23–M32）。先問 Claude 適配審查 → Claude 推薦 → 學員選 → 並行產 4 變體。形象照走 nano_banana_pro / 含中文文字介紹圖走 gpt_image_2。對應講義 PART 2.4。所有產品廣告圖需求都走這個流程，避免學員盲目套模板浪費 credit。
---

# Product Multi-Style Ads · v13 廣告圖工作流 ⭐⭐

## 觸發時機

- 學員說「產品圖」「廣告圖」「素材圖」「形象照」「產品攝影」
- 學員給「我想拍 X 風格的產品圖」
- 學員問「我這個產品適合什麼風格」「廣告圖該怎麼做」

## 核心鐵則（v13 實測 — 對齊真實 MCP schema）

```
🎯 模型分流（v13）:
✅ 「形象照」(純場景 / 無文字) → nano_banana_pro
   理由：多 reference 鎖產品形狀 + 印字最強（文獻：14 objects fidelity）
✅ 「介紹圖」(含中文標題/賣點/CTA文字) → gpt_image_2
   理由：OpenAI 中文文字渲染最強，4K 高解析

✅ 流程：先問 Claude 適配 → Claude 推薦 → 學員選 → 產 4 張變體
❌ 不用 marketing_studio_image（v11.1 假工具名，實際 MCP 沒這個 model_id）
❌ 不用 nano_banana_2 對形狀鎖較弱（已用 nano_banana_pro 取代）
❌ 不用 soul_2（enhance_prompt server 強制改寫）
❌ 學員不要直接套 A01-A10 模板自己挑（Vibe 不匹配 = 浪費 credit）
```

## 兩種產品廣告圖（用途分開）

| 類型 | 用途 | 模型 | 特徵 |
|---|---|---|---|
| **形象照** | 官網主圖 / 蝦皮列表 / IG 限動氛圍 / 主視覺 | `nano_banana_pro` | 純場景 + 產品，**沒有文字疊加** |
| **介紹圖** | FB 廣告 / IG 賣點輪播 / 電商頁 / EDM | `gpt_image_2` | **必含中文文字**：標題 + 賣點 + CTA |

**判斷流程**：學員給需求 → Claude 判斷哪一類 → 自動選對模型 → 跑 4 張變體

## 10 風格庫（KCWinWin / 保健 / 草本 vibe 適配版）

| # | 風格 | 場景 | 適合品類 |
|---|---|---|---|
| A01 | 純白棚拍 hero | 白底浮空 + 微塵 | 萬用主視覺 |
| A02b | 黑岩盤中藥房 | 胡桃木櫃 + 銅缽 + 漢方草本 + 暖燭光 | 漢方 / 保健 / 草本 |
| A03 | 沙漠日落自然系 | 沙丘 + 薑黃根 + 黏土碗 + 黃昏光 | 有機 / 香料 / 旅行 |
| A04 | 廚房 lifestyle 早餐 | 木桌 + 拿鐵 + 檸檬蜂蜜亞麻 | 食品 / 飲品 / 保健 |
| A05 | 浴室 spa 蒸氣 | 大理石檯 + 黏土碗 + 尤加利 | 美容 / 儀式感 |
| A06b | 實驗室診間 | 暖白工作台 + 試管 + 95% 數據卡 | 機能保健 / 高濃度 |
| A07 | 木桌植栽田園 | 原木桌 + 蕨葉 + 陶器 + 蜂蜜 | 純素 / 養生 |
| A08 | 雜誌 flat-lay | 俯拍 + 銅杵臼 + 亞麻 | 編輯 / 食譜 |
| A09b | 液體滴落微距 | 橘黃液體擠出凝結 + 暖背景 | 飲品 / 油品 |
| A10b | 日式禪意榻榻米 | 榻榻米 + 茶道杯 + 灰泥牆 | 東方草本 / 茶飲 |

⚠️ 不適合保健 vibe 的（已從 v11.1 庫移除）：黑金奢華 / 工業金屬 / 賽博 Y2K / 抽象飛濺。
這 4 種適合：抗老精華 / 男性機能 / Z 世代潮飲。如果學員產品是這幾類，反向工程從那邊挑。

## 工作流（學員只做 1+3 步）

### Step 0 · Claude 自動執行 — 風格適配審查（先問再產）

學員給：產品名 / 功效類型 / 客群 / 品牌調性 / 投放平台 / 想避開氛圍

Claude 回：
1. **高度匹配** ✅ 3-5 種（每種一句話為什麼）
2. **略微跳但可用** △ 1-2 種
3. **不適合** ❌（並說明衝突原因）
4. **推薦主力 1-2 + 補充 1-2**

⚠️ 不要直接幫學員選最後那 1-2 種。給選項讓學員選。

### Step 1 · 學員選定風格

學員回：「就 A03 + A04 主力 + A02b 補充」

### Step 2 · Claude 自動產 4 張變體（v13 真實 schema）

```python
generate_image(
  model_id="nano_banana_pro",   # 形象照走這個
  # 介紹圖（含中文文字）改 model_id="gpt_image_2"
  image_url=[M02_url],          # 從素材庫對照表抓真實產品照 URL
  aspect_ratio="1:1",           # 或 4:5 / 9:16 / 16:9 看用途
  quality="1080p",
  enhance_prompt=False,
  variants=4,
  prompt=f"""【風格】{所選風格}

  【場景元素】
  - 主要表面：{表面}
  - 環繞配件：{配件}
  - 光線方向 + 色溫：{光線}
  - 額外氛圍：{氛圍}

  【產品鎖定】
  CRITICAL: product shape, color, printed text IDENTICAL to reference.
  Preserve "{產品印字}" exactly — do not redesign or translate.

  【攝影風格】
  Premium product photography, sharp focus on product.
  Composition: product 40-60% of frame.
  {雜誌名} editorial mood.
  """,
)
```

### Step 3 · 學員選 1 張 + 不滿意的話講話重生

「第 2 張光太冷重生」「配件太多重生」「產品文字糊了重生」

## 比例對應用途

```
1:1   → IG 貼文 / FB 廣告主圖
4:5   → IG 大圖 / EDM 主視覺
9:16  → 限動 / IG Reels 封面 / TikTok
16:9  → 官網 banner / YouTube 縮圖
3:4   → 蝦皮列表頁 / 直幅文宣
```

## 預期成本（v13 估算）

```
nano_banana_pro 1080p 一張 = 10-15 credit
4 變體一批 = 40-60 credit ≈ NTD 60-100
10 風格全跑 1 套（40 張）= 400-600 credit ≈ NTD 600-1000

gpt_image_2 1080p 一張（含中文文字）= 15-20 credit
4 變體一批 = 60-80 credit ≈ NTD 90-130
```

比一次攝影棚（NTD 8,000-30,000）省 90-95% 成本。

## 進階：自製第 11 種風格

學員看了 Pinterest 一張圖很喜歡，想當第 11 種風格 → 結合 PART 5.5「Pinterest 反向工程」：
1. 把 Pinterest 圖丟給 Claude
2. Claude 拆解（色票 / 字體 / 構圖 / 元素 / 氛圍）
3. 整合成「我的 A11 自定風格 Token」存進 KB
4. 後續直接呼叫該 Token 套產品圖

## Bug 排查

| 症狀 | 原因 | 解法 |
|---|---|---|
| 產品形狀變了 | reference 沒給 / prompt 沒鎖 | 一定要 medias + 加「IDENTICAL to reference」 |
| 配件太搶戲 | 配件描述太多 | 縮成 2-3 個就好 |
| 風格突兀 | Vibe 不適配 | 重新跑 Step 0 風格審查 |
| 印字糊了 | 產品距離鏡頭太遠 / 解析度低 | 重生 + 改 1k 解析度 + 拉近 |

## 載入回覆

"✅ Product Multi-Style Ads 啟動。

請給我：
1️⃣ 產品名 + 功效類型（保健 / 美妝 / 食品⋯）
2️⃣ 客群年齡與性別
3️⃣ 品牌調性 3 個關鍵詞（例：日常 / 暖色 / 草本）
4️⃣ 投放平台（FB / IG / TikTok / 蝦皮 / 官網）
5️⃣ 想避開的氛圍（例：不要冷工業）

我先幫你做風格適配審查，從 10 風格庫挑出最適合你的 3-5 種，
你選定後我直接產 4 張變體給你。"
