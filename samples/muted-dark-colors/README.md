# Muted Dark-mode Colors — 深色模式色彩調整

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Highly saturated dark-mode accents can dominate or reduce readability.
- **Apply / Avoid:** Dark theme calendars and status graphics; avoid muting essential warning distinctions.
- **Change:** Tune saturation and lightness of appropriate dark-theme tokens while preserving meaningful contrast.
- **Preserve:** Status semantics, theme system, text and non-color cues.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Colors remain distinguishable and accessible; important states are not flattened. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

深色介面的高飽和色塊容易過度突出，可調整明度與飽和度來維持視覺舒適與對比。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 16 項。
- 參考區間約 44.75–48.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 2685–2894。
- 原片觀察：高飽和色塊 → 降低飽和度、維持辨識。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 高飽和色塊 | 降低飽和度、維持辨識 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.dark{background:#15171e;border-radius:8px;padding:10px;color:#f1f3f6}.dark small{color:#c6c8cf}.event{display:flex;justify-content:space-between;padding:6px;margin-top:5px;border-radius:4px;font-size:10px;color:#111827;background:#2864ff}.event:nth-child(3){background:#00e65e}.event:nth-child(4){background:#ff5144}.after .event{background:#90b1e8}.after .event:nth-child(3){background:#89c5a4}.after .event:nth-child(4){background:#ed9c98}
```

## 產品移植指引

日曆、狀態圖表、深色主題；仍須檢查對比與狀態辨識。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
