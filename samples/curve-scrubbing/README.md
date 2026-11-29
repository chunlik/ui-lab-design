# Curve Scrubbing — 曲線資料點探查

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A scrubbing indicator can become detached from the actual chart point.
- **Apply / Avoid:** Time-series exploration; avoid implying invented values between observations.
- **Change:** Map real pointer/keyboard position to data index or explicit interpolation and draw the guide on the curve.
- **Preserve:** Data, units, scale, touch/keyboard access and readable alternative table.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Marker, guide and value correspond to the actual curve/index; endpoints and input alternatives work. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
兩側以相同位置探查同一曲線；After 顯示貼在曲線上的資料點與垂直導引線。

## 產品移植指引
適合走勢、活動及時間序列圖表；真實數據使用時間索引與插值規則，支援鍵盤、觸控與可讀資料表。

## Before / After
- Before：只更新數值。
- After：游標與曲線同步。

## Motion spec
400–1100ms 探查位置從曲線 x=40 到 x=190，1800–2500ms 返回。沿同一 SVG path 二分搜尋 x，取 y 計算示意讀值；After 顯示精準貼合的 marker 與 guide。

完整循環 3000ms。`?embed=1&t=1400&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 1400ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 400, 650, 900, 1100, 1400, 1800, 2100, 2500, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`creative-app-interactions-reference.mp4`（私人參考：creative-app-interactions-reference，未隨附），frame-range 2070–2729（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
