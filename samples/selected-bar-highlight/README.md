# Selected Bar Highlight — 選中資料柱高亮

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Selected chart data can be hard to identify among similar bars.
- **Apply / Avoid:** Interactive activity or revenue charts; avoid dimming other values into illegibility.
- **Change:** Highlight the actual selected bar with a visible outline or other non-color cue and restrained de-emphasis.
- **Preserve:** All values, scales, labels, selection state and accessible data.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Selected bar and displayed value refer to the same data point; selection is discernible without hue alone. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
兩側顯示同一組資料與選中讀值；After 以亮柱、輪廓與淡化其他柱建立焦點。

## 產品移植指引
適合可探查的能耗、營收與活動圖表。保留原始數據與可讀標籤，不能只依顏色表達選取。

## Before / After
- Before：資料柱同樣醒目。
- After：選中資料柱與讀值連動。

## Motion spec
400–1100ms 由第 2 柱至第 7 柱，逐項切換；1800–2500ms 返回。兩側使用同一選中索引與讀值，Before 等強度，After 選中柱亮色＋外框，其餘柱淡化。

完整循環 3000ms。`?embed=1&t=1400&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 1400ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 400, 650, 900, 1100, 1400, 1800, 2100, 2500, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`creative-app-interactions-reference.mp4`（私人參考：creative-app-interactions-reference，未隨附），frame-range 660–1259（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
