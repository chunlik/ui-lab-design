# Evidence-based Metrics — 數據宣稱必須有依據

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Unsupported numerical marketing claims undermine credibility.
- **Apply / Avoid:** Pages or dashboards with unverified metrics; avoid inventing results or silently changing valid measured claims.
- **Change:** Replace unsupported claims with verifiable capability statements, or attach reliable measurement context.
- **Preserve:** Real product capability, sourced metrics, definitions and honest copy.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Every retained metric has traceable definition, period and source; unsupported numbers are removed or qualified. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

沒有量測或可信來源時，不要捏造成效百分比或倍數；改用可證實的產品能力，或補齊資料來源與量測條件。

## 產品移植指引
適合行銷頁、定價頁、儀表板；已有可靠數據時需明確說明來源、樣本、時間及定義。

## 設計規格
Before 的 98% 與 6× 都是虛構反例且明確標註；After 只使用假想產品可驗證的功能說明，不宣稱真實成效。

靜態 Before/After；無動畫、無 easing 或假 motion 參數。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 1220–1280（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。固定狀態 t=0/1/1000，無動畫；reduced motion 下內容不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
