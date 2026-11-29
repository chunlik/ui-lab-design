# Radial Value Control — 環形數值控制

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A radial display may not clearly communicate current numeric value.
- **Apply / Avoid:** Bounded instrument-like controls; avoid replacing a more precise or accessible linear input without reason.
- **Change:** Map actual value to a bounded arc and synchronize the visible number.
- **Preserve:** Range, units, precision, keyboard and alternate numeric input.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Arc and number agree at min/max and intermediate values; keyboard or direct input works. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
相同溫度範圍與數值，After 用 270° 弧線顯示目前位置，數字與進度同步更新。

## 產品移植指引
適合溫度、音量等具有刻度或儀表意象的控制。線性控制仍可能更精確、可及；正式元件提供鍵盤與數值輸入。

## Before / After
- Before：線性控制。
- After：環形控制與數值同步。

## Motion spec
16–28°C 範圍，18.5→22.0°C，400–1100ms 連續線性變化，1800–2500ms 返回。兩側使用同一正規化值；After 270° 弧線 pathLength=100，填充比例與數字一致。

完整循環 3000ms。`?embed=1&t=1400&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 1400ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 400, 650, 900, 1100, 1400, 1800, 2100, 2500, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`creative-app-interactions-reference.mp4`（私人參考：creative-app-interactions-reference，未隨附），frame-range 1320–2009（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
