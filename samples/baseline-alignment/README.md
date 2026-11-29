# Baseline Alignment — 文字基線對齊

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Mixed font sizes centered vertically can appear misaligned in a numeric row.
- **Apply / Avoid:** Prices, KPIs and units on one line; avoid treating icons as text baselines.
- **Change:** Align text to a shared baseline and align non-text icons independently where appropriate.
- **Preserve:** Values, units, font hierarchy and wrapping.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Text baselines align at supported sizes; values and units remain readable with no clipping. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

不同字級放在同一行時，基線對齊通常比垂直置中更有閱讀秩序。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 10 項。
- 參考區間約 26.75–30.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 1605–1814。
- 原片觀察：垂直置中 → 對齊文字基線。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 垂直置中 | 對齊文字基線 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.price{display:flex;align-items:center;gap:6px;margin-top:6px}.price strong{font-size:42px;line-height:1.1}.price span{font-size:12px;color:#62666c}.after .price{align-items:baseline}
```

## 產品移植指引

定價、統計數字與單位；圖示等非文字元素可另行置中。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
