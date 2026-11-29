# Sliding Tab Indicator — 固定分頁與滑動指示線

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A moving selection cue can delay or disturb tab navigation.
- **Apply / Avoid:** Equal-width tabs or navigation with a persistent indicator; avoid using it as fake loading progress.
- **Change:** Update selection immediately and animate only the indicator to the real selected destination.
- **Preserve:** Tab order, selected state, text, layout and keyboard/reduced-motion behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Selection changes immediately; indicator lands at correct tab; labels and navigation do not reflow. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
分頁位置與選取文字立即更新；After 僅讓細指示線滑向目標，避免重排導航或等待選取。

## 產品移植指引
適合等寬底部導航與分頁列。正式產品以實際導航狀態驅動，支援 reduced motion 與鍵盤操作；不是載入進度條。

## Before / After
- Before：指示線立即跳轉。
- After：指示線滑向新分頁。

## Motion spec
400ms 選取 Insights、1800ms 回 Home；兩側文字立即更新。Before 指示線跳至 x=165；After 600ms 由 x=30 滑至 x=165，ease-out cubic（1−(1−u)^3），返回同理；展示放慢，產品建議 180–240ms。

完整循環 3000ms。`?embed=1&t=550&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 550ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 399, 400, 550, 700, 1000, 1400, 1799, 1800, 1950, 2100, 2400, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`bottom-navigation-designs-reference.mp4`（私人參考：bottom-navigation-designs-reference，未隨附），frame-range 2490–3209（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
