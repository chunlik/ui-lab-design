# Immediate Scroll Content — 捲動內容應即時可見

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Scroll-triggered entrance effects can delay reading and interaction.
- **Apply / Avoid:** Documents, forms and content lists; avoid delayed reveals for essential content.
- **Change:** Show essential content immediately when visible instead of waiting for entry animation.
- **Preserve:** Content, layout, scroll behavior, controls and reduced motion.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** At each scroll position important text is readable and controls operable immediately; no lost content. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同樣捲動距離下，避免每個內容區塊進入視窗時再延遲淡入；重要文字與操作應在可見時立即可讀。

## 產品移植指引
適合文件、表單、設定及內容清單；品牌敘事中的節制揭露可保留，並支援 reduced motion。

## 設計規格
同一個內部視窗、同樣內容；兩側 400–900ms 捲動78px，900–1500ms 停留，1500–2000ms 回到起點。Before 900–1300ms 才淡入；After 始終 opacity 1。此為 scripted scroll，不是實際可捲動產品；視窗外裁切是預期行為。

循環 2400ms；代表幀 1100ms。展示用參數，不是原片量測。真實產品以事件或狀態驅動，不複製教學循環。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 1380–1469（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。`?embed=1&t=<ms>&pause=1`；依 registry.checkTimes。Reduce Motion 定格代表幀。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
