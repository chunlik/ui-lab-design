# Meaningful Button Icons — 按鈕圖示應有語意

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** A generic arrow on every button obscures the meaning of different actions.
- **Apply / Avoid:** Buttons with misleading icons; avoid removing meaningful navigation arrows.
- **Change:** Use an action-appropriate icon or plain text when an icon adds no meaning.
- **Preserve:** Action text, accessible name, existing functionality and hierarchy.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Download, cancel and navigation are distinguishable; label still communicates action without icon. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

不要在每個按鈕都加向右箭頭；下載、取消與前往下一頁應使用符合動作的圖示或純文字。

## 產品移植指引
適合表單、工具列、流程 CTA；導覽箭頭仍可保留。

## 設計規格
保留 Export history 的導覽箭頭；下載改為下載圖示，取消維持純文字。不是禁止箭頭。

靜態 Before/After；無動畫、無 easing 或假 motion 參數。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 30–90（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。固定狀態 t=0/1/1000，無動畫；reduced motion 下內容不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
