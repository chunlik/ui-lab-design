# Redundant Headline Labels — 移除冗餘標題標籤

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Repeated eyebrow text or badges duplicate a clear headline.
- **Apply / Avoid:** Headers with genuinely redundant labels; avoid deleting useful status, version or category information.
- **Change:** Remove duplicate labels that contribute no new meaning.
- **Preserve:** Headline meaning, necessary metadata, semantics and spacing.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Removed label adds no lost information; real status/version remains visible. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

標題已清楚交代主題時，不需要再加重複眉標與膠囊標籤。

## 產品移植指引
適合首頁、設定入口、功能介紹；真正有用的版本或狀態標記應保留。

## 設計規格
移除兩個重複的 Workspace 標籤，保留原主標、說明與 CTA。原片第15項一併補充參考。

靜態 Before/After；無動畫、無 easing 或假 motion 參數。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 174–235（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。固定狀態 t=0/1/1000，無動畫；reduced motion 下內容不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
