# Synchronized Media Feedback — 播放狀態多元素聯動

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Decorative media motion can continue while playback is paused.
- **Apply / Avoid:** Media players with genuine playback events; avoid representing decorative bars as measured audio analysis.
- **Change:** Drive optional record or equalizer decoration from actual media state and stop it when paused.
- **Preserve:** True playback, progress, errors, controls and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Play/pause events drive both decoration and controls; buffering/error remain truthful; no fake audio measurement. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
兩側播放狀態與進度一致；After 的唱片及示意音量條跟隨播放狀態動作，暫停後停止。

## 產品移植指引
適合音樂與媒體播放器。裝飾音量條不代表真實音訊分析；實際播放事件與進度才是單一真相。

## Before / After
- Before：僅播放控制更新。
- After：唱片與音量視覺聯動。

## Motion spec
0–400ms 暫停；400–1800ms 模擬播放，進度 32→51%；1800–2600ms 暫停並保留進度及唱片角度；2600ms 教學循環重置。After 唱片一圈、音量柱依時間變化，暫停時凍結。

完整循環 3000ms。`?embed=1&t=1400&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 1400ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 399, 400, 700, 1100, 1400, 1799, 1800, 2200, 2599, 2600, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`creative-app-interactions-reference.mp4`（私人參考：creative-app-interactions-reference，未隨附），frame-range 2820–3509（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
