---
tags: [postels-law, input, forgiving, date, form]
source-reference: clip-postels-law (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 18(20-principles-ux-animation（私人參考，未隨附）,0:23.35–0:24.45)
frame-fps: 30
---

# Postel's Law — 對輸入寬容

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Rejecting harmless input format differences creates unnecessary correction work.
- **Apply / Avoid:** Dates and other normalizable structured input; avoid guessing ambiguous or invalid values.
- **Change:** Accept unambiguous supported variations and normalize to the canonical representation.
- **Preserve:** Original meaning, validation, locale and security constraints.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Equivalent inputs normalize consistently; ambiguous and invalid inputs require clarification rather than silent reinterpretation. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 900, 1900. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同樣打「15 jan 2026」按 return:Before 直接報錯要你重打(Strict);After 解讀成功,回傳正規格式「Thursday, 15 January 2026」+ 綠勾(Forgiving)。對輸入寬容、對輸出嚴謹。

## 產品移植指引（先讀）

- **應移植的行為：**接受可無歧義解析的格式並顯示標準化結果；曖昧或無效資料須確認。
- **現行 Demo 時序：**T=1900ms；約 101–760ms 打字，900–903ms 格式切換，約 901–922ms 邊框變色，950–1007ms 錯誤文字淡入。
- **產品驗收：**驗證真實日期、時區與地區歧義；展示 CSS 字串切換不是日期解析器。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:輸入 + 按 return(循環 demo,打字以 steps 呈現)
- 可中斷:否

## 時序表

demo 為 1900ms 循環。打字 11 字 ~660ms(steps(11)),解析 ~150ms。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 輸入文字(兩面板) | 顯示字數 | 0/11 | 11/11 | 660ms | steps(11) | 100ms | 尾端游標閃爍 |
| 2 | Before 邊框 | border-color | 黑 | 紅 #C4453A | 約 21ms | CSS 預設 ease | 約 901ms | + (!) 紅點 |
| 3 | Before 錯誤 | opacity | 0 | 1 | 57ms | CSS 預設 ease | 950ms | Use the format YYYY-MM-DD |
| 4 | After 文字 | 內容 | 15 jan 2026 | Thursday, 15 January 2026 | steps(1) | — | 900ms | + 邊框轉綠 ✓ |
| 5 | 全部 | 循環重置 | — | — | hold ~500ms | — | — | |

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0021(0–0.7s):兩面板同步打字「15 jan 2026」
- f_0022(0.73s):隱含 return
- f_0023–f_0030(0.77–1.0s):Before 紅框+錯誤訊息;After 原地轉正規格式+綠勾
- f_0031+:hold;循環重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 打字 `width` steps(11) + overflow hidden;解析結果 steps(1) 換內容 |
| Motion (React) | 打字 state 逐字;解析後 `animate={{ borderColor }}` |
| Reanimated | 文字長度驅動寬度;狀態切換 withTiming 邊框色 |

## 可複用的部分

- 日期、電話、地址、搜尋——一切使用者自由輸入的欄位
- 公式:能解析就解析成功,不能才報錯;報錯要講「怎麼改對」,不是只講「你錯了」
- 對幀驗證:`index.html?t=1100&pause=1` After 應顯示 Thursday, 15 January 2026 + 綠勾

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
