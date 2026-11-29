# Tinted Neutrals — 帶色調的中性色

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Neutral surfaces can feel disconnected from a coherent palette.
- **Apply / Avoid:** Workspaces or navigation with an established brand tone; avoid forcing a tint or sacrificing contrast.
- **Change:** Apply a subtle related tint to suitable neutral tokens rather than recoloring every surface.
- **Preserve:** Brand palette, status colors, readable contrast and theme behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Tinted neutrals remain distinct where necessary and all text/status contrast stays adequate. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

中性色可帶極淡品牌色調，讓背景與文字更一致。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 4 項。
- 參考區間約 8.75–12.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 525–734。
- 原片觀察：純灰色階 → 微藍中性色階。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 純灰色階 | 微藍中性色階 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.workspace{width:100%;display:flex;background:#fff;border-radius:7px;overflow:hidden;border:1px solid #ddd;color:#444}.nav{background:#f4f4f4;width:88px;display:grid;gap:7px;padding:9px;font-size:10px}.docs{flex:1;padding:10px;font-size:10px}.docs div{padding:8px 0;border-bottom:1px solid #eee}.search{background:#fff;padding:4px;border-radius:3px}.after .nav{background:#edf1f7;color:#43546a}.after .workspace{border-color:#dce3ec;color:#34445b}
```

## 產品移植指引

適合工作台與導航；藍灰不是通則，依產品調性與對比選擇。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
