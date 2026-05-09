---
name: reels-90s-builder
description: ⭐⭐ v13 核心對嘴工作流 — 真人錄音 + nano_banana_pro 鎖臉 + kling_2_6_lipsync 對嘴 → 自動產 8/15/30/60/90 秒對嘴 Reels。學員只做 2 件事「講主題 + 唸錄音」，Skill 自動切段（ffmpeg）+ 並行生 start_image + 對嘴 + concat 串接。所有 Reels / 限動對嘴影片都走這個流程。
---

# Reels 90s Builder · v13 核心對嘴工作流 ⭐⭐

## 觸發時機

- 學員說「拍 Reels」「做對嘴影片」「對嘴限動」「90 秒影片」「30 秒影片」
- 學員給「主題 + 時長」要做敘事性影片
- 學員丟錄音檔到對話 + 講要做 Reels

## 核心鐵則（v13 實測 — 對齊真實 MCP schema）

```
✅ 主路線（v13）：
   start_image  → generate_image, model_id=nano_banana_pro
                  image_url=[M01, M02 雙 ref]
   對嘴影片     → generate_speech_video, model_id=kling_2_6_lipsync
                  image_url=start_image_url, audio_url=錄音_url

❌ 不用 Speak 2.0 / 聲音克隆（改真人直錄，信任感強 5×）
❌ 不用 soul_2 對嘴（enhance_prompt server 強制改寫年齡）
❌ 不用 wan_2_7（v11.1 寫的版本未上線；當前對嘴主推 kling_2_6_lipsync）

🚨 模型規格實測上限：
- kling_2_6_lipsync：duration max 15s，短句 + 句尾停頓嘴型最自然
- kling_3_0：duration max 15s，無 audio role（純動作非對嘴）
- seedance_2_0：duration max 15s（Marketing Studio 底層）
- 所有模型 max 15s

→ 整個 Higgsfield 沒有單一指令能產 >15s 對嘴影片
→ 30/60/90 秒 = 切段並行 + ffmpeg concat
```

## 學員體驗（只做 2 件事）

```
Step 1：講主題 + 時長
       「我要拍 60 秒 Reels，主題 X，類型 Y」
Step 2：手機錄音一次唸完整段，丟回對話
       完成
       
（剩下 Step 3-7 全部 Claude 自動執行，學員看結果）
```

## Claude 自動執行流程（Step 3-7）

### Step 3 · 寫腳本 + 切段

依時長切段：
- 8s → 1 段（單鏡頭）
- 15s → 1 段（單鏡頭）
- 30s → 2 段（每段 15s）
- 60s → 4 段（每段 15s）
- 90s → 6 段（每段 15s）
- 120s+ → 不建議（IG Reels 留人率衰退）

每段標明：
- 時長（秒）
- 台詞（對應錄音時段）
- 場景描述（每段不同場景，但同 Avatar / 同產品 / 同 cardigan）
- 情緒 tone（沉思 / 自信 / 溫柔 / 反差）
- 鏡頭描述（自拍中景 / 微距 / 遠景）

⚠️ 一致性鐵則：每段都用相同 Character / Wardrobe / Avatar reference。場景變、衣服不變。

### Step 4 · 切音檔（ffmpeg 自動）

```bash
# 假設原音檔 voice_v1.m4a 60 秒
ffmpeg -i voice_v1.m4a -ss 00:00 -t 15 -ar 44100 -ac 1 -b:a 128k seg1.mp3
ffmpeg -i voice_v1.m4a -ss 15 -t 15 -ar 44100 -ac 1 -b:a 128k seg2.mp3
ffmpeg -i voice_v1.m4a -ss 30 -t 15 -ar 44100 -ac 1 -b:a 128k seg3.mp3
ffmpeg -i voice_v1.m4a -ss 45 -t 15 -ar 44100 -ac 1 -b:a 128k seg4.mp3
```

⚠️ 切點要在「停頓處」不在「字中間」。Claude 寫腳本時就要對應切點設計。

### Step 5 · 並行產 N 個 start_image（v13 真實 schema）

```python
for i in 1..N:
  generate_image(
    model_id="nano_banana_pro",   # v13 主推：多 reference 鎖臉+產品最強
    image_url=[
      M01_url,        # 從素材庫對照表抓
      M02_url,        # 雙 reference
    ],
    prompt=f"""[該段場景描述] + 50/50 拍攝感
    iPhone selfie aesthetic, FULL DEPTH OF FIELD, natural daylight,
    casual handheld. NOT cinematic, NOT studio.
    CRITICAL: face IDENTICAL to reference 1, product shape/color/printed
    text IDENTICAL to reference 2.""",
    aspect_ratio="9:16",
    quality="1080p",
    enhance_prompt=False,   # 避免 model 改寫年齡
  )
```

⚠️ rate limit 8 concurrent — N ≤ 8 才能完全並行；N > 8 分批送。

### Step 6 · 上傳 N 個音檔段 + 並行產 N 個對嘴段（v13 真實 schema）

```python
# 上傳每段音檔（v13：MCP 統一用 upload_image，audio 也走這個）
for seg_audio in [seg1.mp3, seg2.mp3, ...]:
  audio_url = upload_image(seg_audio)   # 回傳 hosted URL

# 並行送 generate_speech_video
for i in 1..N:
  generate_speech_video(
    model_id="kling_2_6_lipsync",   # v13 對嘴主推
    image_url=start_image_url[i],   # 對應 Step 5 的 start_image
    audio_url=audio_url[i],         # 對應切好的音檔段
    aspect_ratio="9:16",
    duration=該段音檔長度（≤15s）,
    prompt=f"""[該段情緒 + 動作描述]
    Subject lip-sync naturally to the audio.
    Slight handheld iPhone shake.
    Keep face / hair / clothing / product IDENTICAL to start_image.""",
  )
```

### Step 7 · ffmpeg 串接 N 段 → 成片

```bash
# 建 concat list
echo "file 'seg1.mp4'\nfile 'seg2.mp4'\nfile 'seg3.mp4'\nfile 'seg4.mp4'" > concat.txt

# 串接（同編碼直接 copy 流，不重編碼）
ffmpeg -f concat -safe 0 -i concat.txt -c copy final.mp4

# 如不同解析度需要 re-encode
ffmpeg -f concat -safe 0 -i concat.txt -c:v libx264 -c:a aac final.mp4
```

直接顯示 final.mp4 在對話內。

## 預期成本（每支 Reels · v13 估算）

| 時長 | 段數 | start_image (nano_banana_pro) | 對嘴 (kling_2_6_lipsync) | 總計 (credit) | NTD |
|---|---|---|---|---|---|
| 8-15s | 1 | 10-15 | 30-50 | 40-65 | 60-100 |
| 30s | 2 | 20-30 | 60-100 | 80-130 | 120-200 |
| 60s | 4 | 40-60 | 120-200 | 160-260 | 240-400 |
| 90s | 6 | 60-90 | 180-300 | 240-390 | 360-580 |

## 限動對嘴版（同流程不同時長）

```
時長：5-8 秒
腳本：純金句（5-12 字）
比例：9:16
其他流程跟 Reels 完全一樣
```

## Bug 排查

| 症狀 | 原因 | 解法 |
|---|---|---|
| 嘴型嘟嘴誇張 | 該段台詞太長太密 | 重切短一點，加停頓 |
| 段間銜接斷裂 | 兩段 start_image 場景跳太遠 | 場景設計要循序漸進（廚房→走廊→梳妝桌） |
| 產品形狀變了 | medias reference 沒鎖好 | 重生該段，加強 CRITICAL 鎖一致 |
| ffmpeg concat fail | 段尺寸不同 | 用 re-encode 版本，不要 -c copy |
| Audio not found | 上傳時 .mp3 副檔名 ≠ 內容 | 真的轉 mp3（用 ffmpeg 不要 m4a 改名） |

## 載入回覆

"✅ Reels 90s Builder 啟動。

請給我：
1️⃣ 主題（例：「3 個月後皮膚有差」）
2️⃣ 時長（8 / 15 / 30 / 60 / 90 秒）
3️⃣ 類型（個人故事 / 客戶見證 / 反向觀點 / 產品教育 / 痛點共鳴）

我先幫你寫腳本 + 切段 + 給你「唸稿提示」。
你錄完音檔丟回對話，我自動跑完剩下 5 步驟。"
