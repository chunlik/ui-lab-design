# Stable Status Indicators — 穩定狀態不必持續脈動

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** A steady confirmed status can look busy or imply an ongoing change when it pulses forever.
- **Apply / Avoid:** Stable service or sync status; avoid removing meaningful activity or urgent state cues.
- **Change:** Show a steady indicator and clear text for confirmed stable state.
- **Preserve:** Actual status, errors, activity, contrast and accessible announcements.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Stable status does not continuously pulse; changing and failed states are still distinct. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

已確認穩定的服務狀態不必一直脈動；用穩定圓點與明確文字傳達狀態。

## 產品移植指引
適合服務狀態、同步完成、連線狀態；進行中或需立即注意的事件仍可使用有意義且可停止的動效。

## 設計規格
兩邊狀態均為 operational；只有 Before 脈動。T=2400ms；兩次相同脈動（每1200ms）；300/1500ms 起亮，600/1800ms 擴張，保持至720/1920ms，960/2160ms 消失。After 保持靜止；本例不否定所有即時活動提示。

循環 2400ms；代表幀 600ms。展示用參數，不是原片量測。真實產品以事件或狀態驅動，不複製教學循環。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 700–780（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。`?embed=1&t=<ms>&pause=1`；依 registry.checkTimes。Reduce Motion 定格代表幀。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
