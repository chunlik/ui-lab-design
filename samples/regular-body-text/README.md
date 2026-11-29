# Regular Body Text — 內文字重控制

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Heavy body text competes with headings and key information.
- **Apply / Avoid:** Settings, notification explanations and forms; avoid reducing emphasis that carries meaning.
- **Change:** Use regular body weight and reserve stronger weight for meaningful emphasis.
- **Preserve:** Copy, semantic hierarchy, contrast and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Body is readable; key emphasis remains clear; contrast and line wrapping are preserved. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

僅保留必要的標題或重點粗體，讓內文維持易讀的正常字重。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 3 項。
- 參考區間約 5.75–9.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 345–554。
- 原片觀察：整段粗體 → 內文正常字重。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 整段粗體 | 內文正常字重 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.copy{font-size:12px;line-height:1.4;font-weight:700;margin:8px 0}.after .copy{font-weight:400}
```

## 產品移植指引

設定頁、通知說明、表單提示。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
