---
tags: [secondary-action, sparkle, flourish, button, feedback]
source-reference: clip-secondary-action (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 8(20-principles-ux-animation（私人參考，未隨附）,0:10.0–0:11.6)
frame-fps: 30
---

# Secondary Action — 主角的支援演出

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A plain success state can lack a clear completion cue.
- **Apply / Avoid:** Meaningful task or save completion; avoid celebratory effects on routine actions or unconfirmed success.
- **Change:** Add a restrained secondary ring or accent after the primary success cue, driven by actual completion.
- **Preserve:** Real result, error handling, accessible status and existing primary action.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** No success effect before completion; primary check or message stays dominant and readable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

點 Save:主瞬間是「Save → ✓ Saved」。Before 只有文字換掉;After 額外一段小助興——橙圈繞按鈕 pul一次 + 火花向外散開——主瞬間因此更有「完成感」,但助興永遠比主角小。

## 產品移植指引（先讀）

- **應移植的行為：**儲存成功是主回饋，光圈與火花只是短暫補充；僅在真實成功後出現。
- **現行 Demo 時序：**T=1800ms；主回饋約 432ms 起，按鈕 504ms 達 1.06、641ms 回正；光圈 540ms 達 scale 1.02、882ms 消失。Before 提前 700ms 是展示相位。
- **產品驗收：**文字及勾號清楚，輔助效果不搶焦點；失敗不播放成功動畫。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:點擊(demo 以游標移入 + 下壓呈現)
- 可中斷:否

## 時序表

demo 為 1800ms 循環。文字換裝與火花段來源實測(~0.4s),游標進場段為重構值。2026-11-22 修正:Before 面板整體提早 700ms(順敘演示——Before 先做完普通版,After 再演示加助興版),任一時刻兩面板相位不同,縮圖不會同時空;按鈕 160×52、游標 22px。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 游標 | translate | (132px, 96px) | (0, 0)(按鈕中心) | 300ms | ease-out | 100ms | 從右下進場 |
| 2 | 按鈕文字 | 內容 Save → ✓ Saved + 勾勾描繪 | — | ~200ms | ease-out | 433ms | 勾為 SVG stroke-dash 描繪 |
| 3 | 按鈕 | scale | 1 | 1.06 → 1 | 200ms | ease-out | 433ms | 兩面板皆有(點擊回饋) |
| 4 | 橙圈(After) | scale+opacity | 0.9 / 0 | 1.02 / 1 → 1.15 / 0 | 450ms | ease-out | 433ms | 圍繞按鈕一次脈衝 |
| 5 | 火花 ×8(After) | translate(徑向)+opacity | 0 / 1 | ±(26–34px) / 0 | ~400ms | ease-out | 433ms | 8 方向小點,延遲交錯 ≤60ms |
| 6 | 全部 | 循環重置 | — | — | hold ~600ms | — | — | Saved 狀態停留後重置;Before 面板 --ph -700ms 交錯 |

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0010(0–0.33s):游標從右下移向按鈕
- f_0014–f_0020(0.45–0.67s):點擊;文字換裝;After 橙圈與火花同步爆發
- f_0021–f_0035(0.68–1.15s):火花飛散淡出;Saved 狀態
- f_0036+:hold;循環尾重置回 Save

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 主體換裝 + `scale` 脈衝;火花 = 8 個絕對定位小點,各自 `translate(var(--dx),var(--dy))` + opacity 淡出 |
| Motion (React) | 主體 `animate={{ scale:[1,1.06,1] }}`;火花 stagger children 0.02s |
| Reanimated | 火花 `withDelay(i*20, withTiming(0,{duration:400}))` 沿徑向向量 |

## 可複用的部分

- 任何「主瞬間」:送出成功、儲存、加購、打卡完成
- 公式:主瞬間先做(≤200ms);助興(圈、火花、微光)延遲 0–60ms、幅度 ≤ 主體、壽命 400ms 內退場
- 對幀驗證:`index.html?t=520&pause=1` 應看到換裝完成 + After 火花/橙圈還在飛散

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 16 項。按愛心時額外粒子支援主要收藏回饋。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 16 項（約 59–63s）。影片示範：收藏後補充回饋。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
