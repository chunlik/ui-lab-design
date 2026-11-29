# Consistent Hue Scale — 統一色相的色階

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Unrelated hues can obscure ordering in a single continuous data series.
- **Apply / Avoid:** Ordered or related values; avoid encoding unrelated categories as a single scale.
- **Change:** Use a coherent hue with meaningful ordered lightness or intensity variation.
- **Preserve:** Actual values, scale direction, legend, contrast and accessible alternatives.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Color ordering matches the data; unrelated categories retain suitable distinction; values remain readable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

有序的同系列數據使用同一色相的明暗變化，讓層級關係更一致。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 12 項。
- 參考區間約 32.75–36.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 1965–2174。
- 原片觀察：同系列混用色相 → 同色相深淺分級。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 同系列混用色相 | 同色相深淺分級 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.legend{display:flex;gap:9px;font-size:9px;margin:6px 0;color:#62666c}.legend span::before{content:"";display:inline-block;width:6px;height:6px;margin-right:3px;border-radius:2px;background:#a28bef}.legend span:nth-child(2)::before{background:#38b9cd}.legend span:nth-child(3)::before{background:#285ac7}.after .legend span::before{background:hsl(219 73% 80%)}.after .legend span:nth-child(2)::before{background:hsl(219 73% 62%)}.after .legend span:nth-child(3)::before{background:hsl(219 73% 43%)}.chart{height:62px;display:flex;align-items:flex-end;justify-content:space-between;gap:4px}.bar{display:flex;flex-direction:column;width:24px;border-radius:3px 3px 0 0;overflow:hidden}.bar i{height:33.333%;background:#a28bef}.bar i:nth-child(2){background:#38b9cd}.bar i:nth-child(3){background:#285ac7}.after .bar i{background:hsl(219 73% 80%)}.after .bar i:nth-child(2){background:hsl(219 73% 62%)}.after .bar i:nth-child(3){background:hsl(219 73% 43%)}.days{font-size:9px;color:#62666c;margin-top:3px;text-align:center}
```

## 產品移植指引

只適用有序或相關數據；不同類別可能需要不同色相。原片 device 類別圖改為有序示例，避免誤導。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
