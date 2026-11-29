# Tinted Text on Color — 有色背景上的文字配色

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Colored panels can use text colors that clash or lack contrast.
- **Apply / Avoid:** Notices and colored status surfaces; avoid treating hue similarity as sufficient accessibility.
- **Change:** Choose a readable related dark or light foreground appropriate for the background.
- **Preserve:** Status meaning, text, contrast and non-color cues.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Foreground meets applicable contrast; status remains distinguishable without color alone. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

有色背景可搭配同色系的深色文字，使資訊更協調。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 9 項。
- 參考區間約 23.75–27.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 1425–1634。
- 原片觀察：純黑文字 → 同色系深色文字。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 純黑文字 | 同色系深色文字 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.notice{background:#fff0c4;color:#171717;border-radius:8px;padding:12px;font-size:12px;line-height:1.4}.notice p{margin:7px 0}.after .notice{color:#854210}
```

## 產品移植指引

通知、警示、提示卡片；先滿足文字對比與語意，不依賴顏色傳達狀態。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
