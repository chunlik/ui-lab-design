# Semantic Action Icons — 圖示應傳達操作功能

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** One decorative icon reused for unrelated functions blurs semantics.
- **Apply / Avoid:** Toolbars and function menus; avoid replacing all icons with a trendy symbol.
- **Change:** Choose distinct meaningful icons appropriate to their actions, retaining labels.
- **Preserve:** Functions, accessible names, navigation and consistent icon style.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Search, download and AI actions remain distinguishable by meaning and text, not only decoration. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

相同星光圖示會模糊搜尋、下載與 AI 功能的區別；依功能選擇圖示，保留文字標籤。

## 產品移植指引
適合工具列、功能選單及 AI 入口；星光可用於確實與 AI 或魔法功能相關的情境。

## 設計規格
Before 以星光表示全部操作；After 搜尋、下載使用語意圖示，AI 摘要仍保留星光。

靜態 Before/After；無動畫、無 easing 或假 motion 參數。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 414–510（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。固定狀態 t=0/1/1000，無動畫；reduced motion 下內容不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
