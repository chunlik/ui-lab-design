---
tags: [hit-area, touch-target, heart, accessibility]
source-reference: clip-bigger-hit-areas (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 14(20-principles-ux-animation（私人參考，未隨附）,0:18.95–0:19.9)
frame-fps: 30
---

# Hit Areas — 視覺小,熱區大

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Small visual icons can have impractically small pointer targets.
- **Apply / Avoid:** Touch-heavy icon controls; avoid overlapping adjacent hit regions.
- **Change:** Increase the interactive area around the icon without necessarily increasing its visible glyph.
- **Preserve:** Icon, accessible name, surrounding layout and keyboard activation.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Edge taps activate the intended control; nearby targets do not overlap; keyboard activation still works. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同樣一顆愛心:24×24 的熱區,指尖稍微偏一點就「missed」;44×44 的熱區,點在旁邊也算命中。熱區是隱形的,但它決定成敗。

## 產品移植指引（先讀）

- **應移植的行為：**增加真正可點擊的目標範圍，不只是畫出虛線框；遵循目標平台尺寸與間距規範。
- **現行 Demo 時序：**T=1600ms；示範 24×24 與 44×44；500ms 觸發，608ms scale 1.15，704ms 回正。
- **產品驗收：**實際點擊邊緣、鍵盤啟用及相鄰熱區不互相搶事件；虛線框僅供解說。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:點擊(循環 demo,灰色點擊圈呈現指尖位置)
- 可中斷:否

## 時序表

demo 為 1600ms 循環。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 點擊圈 | left/top | 中心 +70px／基準 +12px | 中心 +22px／基準 +4px | 300ms | ease-out | 150ms | 指尖靠近 |
| 2 | Before 結果 | — | — | 愛心維持線框 +「missed」紅字浮現 | 108ms | linear | 500ms | 點在熱區外 |
| 3 | After 結果 | fill + scale | 線框 | 粉紅實心 + 1.15 過衝 | 204ms | ease-out | 500ms | 500–608ms 過衝，608–704ms 回正 |
| 4 | 全部 | 循環重置 | — | — | hold ~600ms | — | — | |

- 虛線熱區框只在點擊瞬間閃現(解說用),實務上不可見

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0010(0–0.33s):點擊圈從右側滑向愛心
- f_0011–f_0016(0.37–0.53s):點擊。Before 「missed」;After 愛心實心化 + 虛線框閃現
- f_0017+:hold;循環重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 按鈕 44×44、圖示置中;或 `::after { position:absolute; inset:-10px }` 擴大熱區 |
| Motion (React) | 命中:`animate={{ scale:[1,1.15,1], fill }}` |
| Reanimated | `withSequence(withTiming(1.15), withTiming(1))` |

## 可複用的部分

- 全部圖示型按鈕:愛心、收藏、分享、關閉
- 公式:熱區 ≥44×44(手指)/≥24×24(滑鼠);視覺可以小,熱區不能小
- 對幀驗證:`index.html?t=600&pause=1` Before 顯示 missed、After 應為實心

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
