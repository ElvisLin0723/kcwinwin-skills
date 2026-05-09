---
name: scene-multiplier
description: ⭐⭐ v13 核心 Skill — 學員只拍 2 張（M01 正面照 + M02 真實產品照），本 Skill 用 nano_banana_pro 自動產 20 張人物素材包：A 組 10 張「人+產品 10 個生活場景」+ B 組 10 張「純人物 10 個情緒場景」。對應講義 PART 2.2 + 2.3。所有「人物多場景素材」需求走這個 Skill。
---

# Scene Multiplier · 1+1 → 20 場景素材包 ⭐⭐

## 觸發時機

- 學員說「產人物素材」「人多場景」「日常使用感素材」
- 學員拖完 M01 + M02，要量產 10+10 張
- 講義 PART 2.2（A 組）/ PART 2.3（B 組）

## 核心鐵則（v13 實測）

```
✅ 主推 model_id：nano_banana_pro（多 reference 鎖人臉+產品最強）
   → A 組（人+產品）：image_url 同時帶 M01 + M02 雙 ref
   → B 組（純人）：image_url 帶 M01 單 ref
   → 文獻：「up to 5 characters and 14 objects」「95% face identity」

✅ enhance_prompt: false（避免 model 把 35 歲改寫成 25 歲）

⚠ 退路：B 組純人想要更強角色一致性 → 試 soul_2，
   但 server 強制 enhance_prompt:true 可能改寫年齡，
   不行就退回 nano_banana_pro 單 ref

❌ 不用 marketing_studio_image（v11.1 假工具名）
❌ 不用 wan_2_x（影片模型不適用靜態素材）
```

## 學員體驗

```
Step 1：學員已上傳 M01 + M02（PART 2.1 已做）
Step 2：學員說「跑 A 組 10 張」或「跑 B 組 10 張」
Step 3：本 Skill 一張一張跑（4 變體選 1）→ 自動存對照表
       或學員說「全部一次跑」→ ≤8 並發批量

學員只做「選變體 + 講重生指令」，其他全自動。
```

## A 組 · 人+產品 10 個生活場景（M03–M12）

| 編號 | 場景 | 拍攝感 | 用途 |
|---|---|---|---|
| M03 | 廚房手持 | iPhone selfie | UGC / Reels start_image 主推 |
| M04 | 浴室梳妝台 | editorial（雜誌） | 儀式感貼文 |
| M05 | 辦公桌邊 | lifestyle | 產品教育貼文 |
| M06 | 咖啡廳餐桌 | editorial | 品牌氛圍 |
| M07 | 床邊晨光 | lifestyle | 個人故事貼文配圖 |
| M08 | 鏡前自拍展示 | iPhone selfie | 限動主推 |
| M09 | 戶外野餐 | editorial | 季節情境 |
| M10 | 窗邊閱讀 | lifestyle | 慢生活感 |
| M11 | 梳妝台儀式感 | editorial | 反向觀點 |
| M12 | Reels 開箱瞬間 9:16 | iPhone selfie | 限動 / 短 Reels |

### A 組共用 prompt 結構

```
Same Asian woman from reference 1 (age 35, do not change),
holding the exact product from reference 2
(shape / color / printed text IDENTICAL — do not redesign).

[場景描述：對應上表]
[服裝：cream cardigan with messy bun OR linen dress OR ...]
[表情：real warm smile OR calm thoughtful OR curious]
[光線：natural morning daylight from window OR golden hour ...]

[拍攝感套 50/50 規則]：
  · iPhone 自拍類 → iPhone 15 selfie aesthetic, FULL DEPTH OF FIELD,
    casual handheld imperfect framing, like a real friend snap.
    NOT cinematic, NOT studio.
  · editorial 雜誌類 → editorial portrait, 35mm film texture,
    soft cinematic lighting, shallow DOF, magazine-quality composition.

[氛圍套 05_品牌視覺規範.md 色溫]

CRITICAL: face IDENTICAL to reference 1, product shape/color/printed text
IDENTICAL to reference 2.
Negative: do not redesign product, do not change face proportions,
no Chinese text overlay, no "treatment / therapy / cure" implications.
```

## B 組 · 純人物 10 個情緒場景（M13–M22）

| 編號 | 場景 | 情緒 | 用途 |
|---|---|---|---|
| M13 | DSLR 雜誌側臉（咖啡窗） | 沉思 | 個人故事封面 |
| M14 | iPhone 自拍鏡前無妝 | 真實 | 痛點共鳴 |
| M15 | 戶外咖啡笑 | 放鬆 | 日常生活 |
| M16 | 窗邊沉思 | 低谷 | 個人故事低谷段 |
| M17 | 黃昏夜跑剪影 | 突破 | 轉變段 |
| M18 | 辦公專注 | 篤定 | 反向觀點 |
| M19 | 側臉剪影暗系 | 脆弱 | 痛點 hook |
| M20 | 微笑望鏡頭 | 自信 | 客戶見證封面 |
| M21 | Reels 講話正面 | 真誠 | 對嘴 Reels start_image |
| M22 | 全身走動戶外 | 動感 | 動態廣告 |

### B 組共用 prompt 結構

```
Same Asian woman from reference (age 35, do not change),
[場景 + 動作 + 服裝 + 表情 — 對應上表]

[拍攝感套 50/50 規則]
[氛圍套 05 Style Token 色溫]

CRITICAL: face IDENTICAL to reference, do NOT change age (keep 35),
do NOT add product (this is solo person batch).
```

## MCP 呼叫參數

```yaml
tool: generate_image
model_id: nano_banana_pro
image_url:
  - M01 URL（必帶）
  - M02 URL（A 組才帶）
aspect_ratio:
  · 4:5  → 預設（IG 貼文）
  · 9:16 → Reels / 限動場景（M08 / M12 / M21）
  · 3:4  → DSLR 形象（M13）
  · 16:9 → 橫景動態（M17 / M22）
quality: 1080p
enhance_prompt: false
variants: 4
```

## 互動流程

1. 學員說「跑 A 組 M03」→ 本 Skill 呼叫 `generate_image`，4 變體
2. 顯示在對話 → 學員「選 2」
3. 自動更新對照表：`M03 → url_xxx`
4. 進下一張（M04 → M05 ...）
5. 全部完成 → 回報：
   ```
   ✅ A 組完成 M03–M12（10/10）
   ✅ 素材庫目前 12/32（M01–M12）
   ✅ 預估花費 XXX credit ≈ NTD ~XXX
   ```

## 不滿意處理

- 「M05 光太冷重生暖色」→ 只重跑 M05，調 prompt 加 `warm tungsten side light`
- 「M07 產品形狀不對重生」→ 只重跑 M07，加重 `product shape IDENTICAL to reference 2, do NOT redesign`
- 「M13 變成 25 歲了」→ 退路：改 `nano_banana_pro` + 加重 `age 35, mature face, slight expression lines`，或用更明確的 `35-year-old` 字眼
- 「全部年紀都跑掉」→ 檢查 enhance_prompt 是否真的關掉；若無法關，prompt 開頭加上 `Critical age constraint: 35 years old, do not interpret as younger`

## 與其他 Skill 銜接

- 上游：`claude-database-coach` PART 2.1 上傳 M01/M02
- 下游：
  - `post-writer-12-types`（貼文配圖從 A+B 組挑）
  - `story-stickers-planner`（限動配圖從 B 組情緒挑）
  - `reels-90s-builder`（Reels start_image 優先 M03 / M08 / M21）
  - `product-multi-style-ads`（C 組純產品 10 風格，下個 Skill）
