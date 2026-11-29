# Layered Shadows — 多層次陰影

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** A single dense shadow can obscure the intended elevation of an overlay.
- **Apply / Avoid:** Raised surfaces with meaningful depth; avoid decorative shadows on every flat container.
- **Change:** Use subtle contact and ambient shadow layers consistent with the actual elevation.
- **Preserve:** Surface hierarchy, theme, shape, contrast and surrounding spacing.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Shadow supports depth without muddy edges or reducing readability; flat surfaces stay flat. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

多個淡陰影可分別表現接觸與環境光，避免單一濃重陰影。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 7 項。
- 參考區間約 17.75–21.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 1065–1274。
- 原片觀察：單層濃重陰影 → 柔和多層陰影。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 單層濃重陰影 | 柔和多層陰影 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.demo{padding:10px;background:#e8e9ee;border-radius:8px}.shadowcard{box-shadow:0 13px 17px #1d23336b}.after .shadowcard{box-shadow:0 1px 2px #1d233312,0 5px 12px #1d233318,0 12px 24px #1d23330c}.actions{display:flex;gap:6px;margin-top:10px}
```

## 產品移植指引

只在需要深度的浮層使用；平面 Gallery 不必因此加陰影。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
