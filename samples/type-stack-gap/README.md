# Type Stack Gap — 大小文字間距

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Different text sizes in a stack can create awkward gaps or ambiguous grouping.
- **Apply / Avoid:** KPI and card text stacks; avoid a universal spacing formula.
- **Change:** Start from the smaller text's line rhythm and adjust gap to express actual grouping.
- **Preserve:** Text hierarchy, content, responsive wrapping and accessible reading order.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Text stack reads as intended without collision or excessive separation at larger type sizes. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

堆疊大小不同的文字時，可從小字行高估算間距，再依視覺分組微調。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 18 項。
- 參考區間約 50.75–54.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 3045–3254。
- 原片觀察：數值與說明太近 → 依小字行高留白。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 數值與說明太近 | 依小字行高留白 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.stats{display:flex;gap:8px}.stat{flex:1;min-width:0;background:#f0f1f3;border-radius:7px;padding:10px}.stat strong{font-size:21px;display:block;letter-spacing:-.4px}.stat small{font-size:10px;line-height:14px;display:block;margin-top:1px;white-space:normal}.after .stat small{margin-top:14px}
```

## 產品移植指引

KPI、卡片標題與描述；原片示例不是固定比例規則。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
