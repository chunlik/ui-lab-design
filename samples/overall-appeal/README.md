---
tags: [overall-appeal, download, progress, polish, detail]
source-reference: clip-overall-appeal (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 12(20-principles-ux-animation（私人參考，未隨附）,0:16.6–0:17.9)
frame-fps: 30
---

# Appeal — 細節的總和

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Changing only a button label can obscure meaningful operation states.
- **Apply / Avoid:** Downloads/uploads with real progress; avoid fabricated progress and success.
- **Change:** Represent idle, active progress and completion using actual task state; change the control presentation to match.
- **Preserve:** Task identity, cancel/retry behavior, real progress and result.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Displayed progress comes from the operation; errors or cancellation never show success; completion is announced correctly. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 2200. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一個下載:Before 一顆灰色小按鈕換文字,能用但無感;After 按鈕縮成圓形、橙色進度環走完、展開成「✓ Done」——按鈕本身的形狀、顏色、進度、完成態全部被設計過。Appeal = 細節總和。

## 產品移植指引（先讀）

- **應移植的行為：**下載按鈕由 idle/loading/success/error 驅動；進度環對應真實進度，未知時顯示不確定進度。
- **現行 Demo 時序：**T=2200ms；約 198–499ms 寬度 128→40px（40×40 正圓），499–1276ms 進度環（環心與按鈕同心），1276–1551ms 展回 128px；完成標籤約 1552ms 可見。
- **產品驗收：**完成、失敗、取消皆有正確回饋，不以固定時間假造下載成功。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:點擊 Download(循環 demo)
- 可中斷:否

## 時序表

demo 為 2200ms 循環;進度環 ~800ms 為來源讀數(0.8s 內走完)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 文字(Before) | 內容 | Download | Downloading... → Done | — | steps(1) | 200ms | 只換字,無狀態變化 |
| 2 | 按鈕(After) | width | 128px | 40px(縮成 40×40 正圓) | 300ms | ease-in-out | 200ms | 文字同時淡出 |
| 3 | 進度環(After) | stroke-dashoffset | 滿 | 0(一圈) | 約 777ms | linear | 約 499ms | 橙色 #EE8B47 |
| 4 | 按鈕(After) | width | 40px | 128px(展開 ✓ Done) | 275ms | ease-out | 1276ms | 圖示 ↓→✓ |
| 5 | 全部 | 循環重置 | — | — | hold ~400ms | — | — | |

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0006(0–0.2s):兩顆按鈕 idle
- f_0007–f_0015(0.23–0.5s):點擊;After 縮成圓、Before 換字 Downloading...
- f_0016–f_0039(0.53–1.3s):After 環走完;Before 停在 Downloading...
- f_0040–f_0047(1.33–1.57s):After 展開「✓ Done」;Before 換 Done
- f_0048+:hold;循環尾重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `width` 過渡 + SVG `stroke-dashoffset` 環;步驟間用同一時間線排 phase |
| Motion (React) | `variants` 切 idle→loading→done;width/背景/animate 同步 |
| Reanimated | `withSequence(withTiming(40,{duration:300}),withDelay(777,withTiming(128,{duration:275})))` + 環用 SVG props 驅動 |

## 可複用的部分

- 上傳/下載/同步/付款等「多狀態按鈕」
- 公式:idle→loading→done 三態各自有形狀變化,不只換字;環形進度是最省空間的進度表達
- 對幀驗證:`index.html?t=900&pause=1` After 應是圓形+環走一半

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
