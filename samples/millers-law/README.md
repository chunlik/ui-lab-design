---
tags: [millers-law, chunking, memory, form, input]
source-reference: clip-millers-law (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 16(20-principles-ux-animation（私人參考，未隨附）,0:21.0–0:22.0)
frame-fps: 30
---

# Miller's Law — 工作記憶只有幾格

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Long uninterrupted numbers are difficult to scan and compare.
- **Apply / Avoid:** Card, phone or serial numbers where grouping has a clear convention; avoid a universal chunk count.
- **Change:** Group digits visually according to the relevant format without changing the underlying value.
- **Preserve:** Original digits, copy/paste, input semantics and accessible reading order.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Removing display separators reproduces the original value; formatting and copying remain correct. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一組虛構代碼：Before 連續 16 個字元 (Raw)，After 以 4-4-4-4 分塊 (Chunked)。分塊不改變原值；短代碼以 3-3-4 分組示範。實際產品依資料格式決定分組。

## 產品移植指引（先讀）

- **應移植的行為：**將長數字依語義格式化，保留實際值與輸入游標；電話格式按地區調整。
- **現行 Demo 時序：**T=1800ms；約 401ms 參考代碼一次切換分組、702ms 短代碼切換；高亮約 414–799ms 衰減。
- **產品驗收：**原始數字不變；貼上、刪除、選取不破壞格式；分組不等於限制資訊量。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:自動循環(分塊動畫)
- 可中斷:否

## 時序表

demo 為 1800ms 循環;分塊 ~0.4s(來源 0.4s 內完成)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 參考代碼(After) | 文字 | ABCDEFGHIJKLMNOP | ABCD EFGH IJKL MNOP | 離散切換 | steps(1) | 約 401ms | 一次插入空格 |
| 2 | 高亮(After) | 背景色 | 透明 | 橙 #F2B27E → 透明 | 400ms | linear | 400ms | 標出「剛被分塊」的區段 |
| 3 | 短代碼(After) | 文字 | ABCDEFGHIJ | ABC DEF GHIJ | 離散切換 | steps(1) | 702ms | 一次分塊 |
| 4 | 全部 | 循環重置 | — | — | hold ~600ms | — | — | |

- Before(Raw)全程不變,作對照

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0012(0–0.4s):歷史參考為連續數字；本版為連續虛構代碼
- f_0013–f_0025(0.43–0.83s):After 陸續插入空格,高亮掃過;Before 不動
- f_0026+:hold,After 維持分塊;循環重置回連續

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 高亮用 `background` 過渡;空格插入由輸入格式化函式處理(非動畫) |
| Motion (React) | 分塊值直接由 state 推導;高亮 `animate={{ backgroundColor }}` |
| Reanimated | 高亮 opacity 用 withTiming;分塊邏輯在 onChange |

## 可複用的部分

- 卡號、電話、身分證、序號、日期、IP——一切長代碼輸入
- 公式:3–4 個字符一分塊;分塊在輸入當下完成,不要讓使用者自己數
- 對幀驗證:`index.html?t=900&pause=1` After 應為分塊完成態

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
