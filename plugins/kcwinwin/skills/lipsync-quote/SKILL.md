---
name: lipsync-quote
description: ⭐ v13 對嘴金句限動 Skill — 學員講 5-12 字短金句 + 唸 5-8 秒錄音 → 本 Skill 自動產 start_image（nano_banana_pro 鎖臉）+ kling_2_6_lipsync 對嘴 → 9:16 限動成片。對應講義 PART 3.5。取代純文字金句限動（已爛大街），互動率提升 3-5x。
---

# Lipsync Quote · 對嘴金句限動 ⭐

## 觸發時機

- 學員說「對嘴金句」「金句限動」「對嘴限動」「8 秒對嘴」
- 學員給「一句金句」（5-12 字）想做限動
- 講義 PART 3.5

## 為什麼需要這個 Skill（v13 新增）

```
❌ 純文字金句限動已爛大街 → 觀眾停留 1-2 秒 → 互動率低
✅ 真人臉 + 真聲音 + 5-8 秒短金句對嘴
   → 停留率 5-8 秒 / 互動率 3-5x / 留言轉發暴增

📌 短金句適配 kling_2_6_lipsync：
   實測「短句 + 句尾停頓」嘴型最自然，
   超過 12 字長句容易「嘟嘴」誇張。
   限動金句 5-12 字剛好甜蜜點。
```

## 學員只做 2 件事

```
Step 1：講金句 + 時長 + 情緒
       「金句：真正昂貴的，是搞清楚自己 / 8 秒 / 沉思」
       
Step 2：手機錄音唸 1 遍 → 拖回對話

（剩下全部 Skill 自動執行，學員看結果）
```

## 自動工作流（3 階段）

### 階段 1 · 拆稿 + 給唸稿提示

```
✓ 標 1 個停頓點（短金句最多 1 處）
   例：「真正昂貴的 / [停 0.4s] / 是搞清楚自己」

✓ 標 1-2 個重音字
   例：「真正昂貴 / 搞清楚」

✓ 預估真人念完秒數（要符合學員指定時長 ±0.5s）

✓ 給「唸稿提示卡」：
   - 用講話 tone 不是朗誦 tone
   - 停頓點停 0.4-0.5 秒
   - 重音字不用刻意誇張
   - 嘴巴距手機 15-20 公分

✓ 等學員把錄音檔（.m4a / .mp3 / .wav）拖回對話
```

### 階段 2 · 上傳錄音 + 產 start_image

```yaml
# 上傳錄音
tool: upload_image  # MCP 統一上傳工具，audio 也走這個
input: 學員拖進來的錄音檔
output: audio_url

# 產 start_image
tool: generate_image
model_id: nano_banana_pro  # 鎖臉+鎖產品（如出現）
image_url:
  - M01 URL（必帶 — 鎖臉）
  - M02 URL（產品出現才帶 — 鎖產品形狀）
aspect_ratio: 9:16
quality: 1080p
enhance_prompt: false
variants: 4
```

### 場景對應情緒

| 情緒 | 場景描述 | 拍攝感 |
|---|---|---|
| 沉思 | 窗邊側臉自然光，眼神望遠方 | iPhone selfie + FULL DEPTH OF FIELD |
| 自信 | 正面看鏡頭微笑或抿嘴 | iPhone selfie + natural daylight |
| 溫柔 | 暖光斜射，輕微低頭 | editorial soft light |
| 反差 | 側拍微笑後轉嚴肅 | iPhone selfie + warm fill |

### 階段 3 · 對嘴影片

```yaml
tool: generate_speech_video
model_id: kling_2_6_lipsync  # 短句嘴型最自然
image_url: 階段 2 學員選定的 start_image URL
audio_url: 階段 2 上傳的錄音 URL
aspect_ratio: 9:16
duration: 錄音實際長度（5-8 秒）
prompt: |
  Subject lip-sync naturally to the audio.
  Expression matches the emotion of the quote ([情緒]).
  Slight iPhone handheld micro-shake.
  Keep face / hair / clothing IDENTICAL to start_image.
  [If product present] Keep product shape / color / printed text
  IDENTICAL to start_image.
  Natural daylight, casual setting, NOT exaggerated mouth movement.
```

## 退路（model 不可用時）

1. `kling_2_6_lipsync` 報錯 → 試 `kling_avatar`（image-to-video lipsync）
2. 嘴型誇張 → 改 `lipsync_2`（v2v 模式，但需要先有靜態 start_image 動起來再對嘴）
3. 產品形狀崩 → 重生階段 2 加重 product reference

## 完成 + 不滿意

```
✅ 影片直接顯示在對話 → 學員下載上 IG

不滿意指令：
  「嘴型太誇張」 → 重跑階段 3，加 "subtle mouth movement, natural"
  「動作太硬」  → 重跑階段 3，加 "natural blinking, small head tilts"
  「臉變了」   → 不重跑階段 3，回階段 2 重產 start_image
  「產品形狀不對」→ 同上，回階段 2
```

## 預估成本

```
generate_image (nano_banana_pro 1080p × 4 變體) ≈ 30-40 credit
generate_speech_video (kling_2_6_lipsync 8s 9:16) ≈ 30-50 credit
總計 ≈ 60-90 credit ≈ NTD 90-150 / 支
```

## 建議產量

- 每週 2-3 則對嘴金句限動
- 搭配 PART 5.6 的 T01-T10 靜態金句限動交替發
- 對嘴限動 = 「人格力」、靜態金句 = 「美感力」 — 兩種交替記憶最深

## 10 個微電商金句範本（可直接套用）

1. 「便宜不是優點，剛好才是」
2. 「妳不是要變漂亮，是要變舒服」
3. 「保養是給未來的自己存錢」
4. 「貴的東西妳會珍惜」
5. 「我不賣最便宜，我賣最值得」
6. 「年齡不是敵人，無感才是」
7. 「真正昂貴的，是搞清楚自己」
8. 「別人的好評不是妳的標準」
9. 「一個產品撐 3 個月勝過 10 個換 30 天」
10. 「每個女人都該有一個只為自己保留的儀式」

## 與其他 Skill 銜接

- 上游：`scene-multiplier` 已產 M21（Reels 講話正面）→ 可當 start_image 直接用，省一次生圖
- 下游：CapCut 加字幕配樂（不在 Skill 範圍）
