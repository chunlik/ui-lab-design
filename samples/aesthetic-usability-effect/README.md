---
tags: [aesthetic-usability, visual-polish, button, card, hierarchy, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 01 Aesthetic-usability effect (0.20–0.46s)
frame-fps: 30
---

# Aesthetic-usability effect — 美感易用性效應

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Weak hierarchy can make an otherwise functional card feel harder to understand.
- **Apply / Avoid:** Cards or forms with unclear visual hierarchy; avoid treating attractiveness as proof of usability.
- **Change:** Clarify the primary information and action using restrained hierarchy, spacing and shape.
- **Preserve:** Order data, actual tracking action, readable contrast and all essential functionality.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Primary information and action are easier to identify; actual usability is tested separately from visual preference. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1200 ms. Observed animation durations (ms): 1200. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

訂單卡片圓角化，按鈕變寬並加深藍色，同時建立更清晰的文字層級。美觀的介面讓使用者感覺更容易操作。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**改善資訊層級與主要操作辨識性，保留品牌設計及語義；美觀不等於實際易用性。
- **現行 Demo 時序：**T=1200ms；約 200–480ms 改善樣式，480–900 停留，900–1100 還原；進場 ease-out，還原採 CSS 預設 ease。
- **產品驗收：**主要操作文字完整、對比足夠、熱區可用；尺寸依目標文字調整。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（卡片進場 / 狀態切換）
- 可中斷：否

## 時序表

demo 為 1200ms 循環。動效區間來自參考檔估計值（0.20–0.46s ≈ 280ms）；非原作者精確參數。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 卡片 | border-radius | 4px | 12px | 280ms | ease-out | 約 200ms | 圓角化 |
| 2 | 按鈕 | width | 80px | 140px | 280ms | ease-out | 約 200ms | 變寬 |
| 3 | 按鈕 | background | #9AA0A6 | #285AC7 | 280ms | ease-out | 約 200ms | 加深藍色 |
| 4 | 標題 | font-weight / color | 400 / #6B6759 | 700 / #1C1C1C | 280ms | ease-out | 約 200ms | 文字層級 |
| 5 | 全部 | 循環重置 | — | — | hold 420ms → reset 200ms → Before 100ms | — | — | |

## Easing / Spring 參數

- CSS：`cubic-bezier(0, 0, 0.2, 1)`
- Motion：`cubicBezier(0, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)`
- 三者為同一條 Bézier；參數來源為參考檔估計值,非原作者精確參數

## 逐幀觀察（原始參考幀（未隨附） @30fps）

- 0ms (0%)：完整 Before（圓角 4px、按鈕 80px 灰色、標題 400/#6B6759）
- 200ms (16.7%)：動畫開始（transition 起點）
- 340ms (28.3%)：動畫中段（按鈕 ~130px，ease-out 前段加速）
- 480ms (40%)：完整 After（圓角 12px、按鈕 140px 藍色、標題 700/#1C1C1C）
- 900ms (75%)：After 停留結束
- 1100ms (91.7%)：重置完成（回到 Before）
- f_0007 (0.20s)：卡片開始圓角化、按鈕開始變寬
- f_0014 (0.46s)：After 狀態完成
- f_0015+：hold；循環尾重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `transition: all 280ms cubic-bezier(0, 0, 0.2, 1)` |
| Motion (React) | `animate={{ borderRadius: 12, ... }} transition={{ duration: 0.28, ease: cubicBezier(0, 0, 0.2, 1) }}` |
| Reanimated | `withTiming(1, { duration: 280, easing: Easing.bezier(0, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 任何「未打磨 → 打磨」的狀態切換：按鈕強調、卡片升級、表單聚焦
- 公式：圓角 +8px、按鈕寬度 +60px、主色加深、文字權重提升，280ms ease-out 一次到位

對幀驗證:`index.html?t=340&pause=1` 為動畫中段;`index.html?t=480&pause=1` After 狀態才完成。
> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
