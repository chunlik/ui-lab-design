# Continuous Light Temperature — 冷暖色溫連續回饋

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A continuous slider that changes light only at endpoints provides misleading feedback.
- **Apply / Avoid:** Temperature, brightness or mixing controls; avoid claiming unsupported hardware changes.
- **Change:** Update the visual light state and displayed value continuously from the same actual slider state.
- **Preserve:** Range, units, keyboard operation, device confirmation and accessible value.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Slider, numeric value and color update coherently within range; keyboard changes work; hardware errors remain honest. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3200 ms. Observed animation durations (ms): 3200. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

兩側滑塊同步移動 112px，After 光色和背景隨位置連續改變，Before 只在端點跳變。

## 產品移植指引
適合色溫、亮度、混色等連續控制；正式產品應即時更新值並提供鍵盤與可讀數值。

兩端色彩為示意 sRGB 值，未做 Kelvin 色溫校準；不是全域主題切換。

## 來源
使用者提供的液態玻璃 UI 影片（私人參考：liquid-glass-interaction-reference，未隨附），30fps，零起始 frame 140–350（約略章節窗口、含兩端）。以下參數是教學重製，不是原片實測。

## 時序表

| 時間 | 行為 |
|---|---|
| 0–400ms | 起點靜止 |
| 400–1200ms | 同步位移 0→112px，linear |
| 1200–1800ms | 終點停留 |
| 1800–2600ms | 同步返回，linear |
| 2600–3200ms | 起點停留 |

兩端色彩為示意 sRGB 值，未做 Kelvin 色溫校準；不是全域主題切換。 兩側內容及位移時序一致，僅比較上述效果。固定時間軸、非實際互動元件。產品實作需用事件驅動、保留對比與鍵盤操作，不必複製教學時長。Reduced motion 定格 1000ms。

## 驗收
`?embed=1&t=<ms>&pause=1`；檢查 [0, 400, 700, 1000, 1200, 1500, 1800, 2100, 2400, 2600, 2800, 3200, 3201, 6400]。678×226 embed，310×190 panels，244×136 示範。320–677px 堆疊。兩輪循環與 live 狀態為原開發驗收場景（測試檔未隨附）。


> 補充來源：creative-app-interactions-reference.mp4，約 120–142s，亮度控制與局部光暈半徑、透明度連動。此例為亮度而非色溫；不覆寫核准參數。
> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
