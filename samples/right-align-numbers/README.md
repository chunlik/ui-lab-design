# Right-align Numbers — 數字欄位靠右

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Left-aligned proportional numeric columns hinder comparison.
- **Apply / Avoid:** Tables of comparable amounts; avoid pretending unlike units or precision are equivalent.
- **Change:** Right-align comparable numeric values and use tabular figures where supported.
- **Preserve:** Values, signs, currency/units, required precision and table semantics.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Comparable numbers align consistently; formatting, sorting and original data remain correct. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同欄金額採右對齊與等寬數字，方便比較數值及小數位。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 17 項。
- 參考區間約 47.75–51.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 2865–3074。
- 原片觀察：金額靠左 → 金額靠右對齊。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 金額靠左 | 金額靠右對齊 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
table{border-collapse:collapse;width:100%;font-size:11px}td{padding:7px 0;border-bottom:1px solid #eee}.amount{text-align:left;white-space:nowrap;padding-left:8px;font-variant-numeric:tabular-nums}.after .amount{text-align:right}
```

## 產品移植指引

表格、帳單與財務資料；不同單位或小數精度需先標準化。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
