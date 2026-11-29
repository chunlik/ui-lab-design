# Pointer-responsive Rim Light — 游標跟隨玻璃高光

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A fixed rim light may not correspond to pointer position.
- **Apply / Avoid:** Occasional desktop material-rich controls; avoid making hover essential to touch or status recognition.
- **Change:** Move the decorative highlight with the actual pointer within the control's visual bounds.
- **Preserve:** Accessible labels, control function, hit target, contrast and motion preference.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Highlight tracks actual pointer; touch/reduced motion have stable alternatives; state is not conveyed only by light. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3200 ms. Observed animation durations (ms): 3200. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

兩側游標同步移動，After 的邊緣高光與游標沿同一水平路徑移動，Before 高光固定。

## 產品移植指引
適合少量具材質特色的桌面控制項；觸控或 reduced motion 應使用穩定高光，不能只靠光影傳達狀態。

SVG radialGradient＋stroke mask，非真實光線追蹤或 pointer 事件。

## 來源
使用者提供的液態玻璃 UI 影片（私人參考：liquid-glass-interaction-reference，未隨附），30fps，零起始 frame 351–773（約略章節窗口、含兩端）。以下參數是教學重製，不是原片實測。

## 時序表

| 時間 | 行為 |
|---|---|
| 0–400ms | 起點靜止 |
| 400–1200ms | 同步位移 0→112px，linear |
| 1200–1800ms | 終點停留 |
| 1800–2600ms | 同步返回，linear |
| 2600–3200ms | 起點停留 |

SVG radialGradient＋stroke mask，非真實光線追蹤或 pointer 事件。 兩側內容及位移時序一致，僅比較上述效果。固定時間軸、非實際互動元件。產品實作需用事件驅動、保留對比與鍵盤操作，不必複製教學時長。Reduced motion 定格 1000ms。

## 驗收
`?embed=1&t=<ms>&pause=1`；檢查 [0, 400, 700, 1000, 1200, 1500, 1800, 2100, 2400, 2600, 2800, 3200, 3201, 6400]。678×226 embed，310×190 panels，244×136 示範。320–677px 堆疊。兩輪循環與 live 狀態為原開發驗收場景（測試檔未隨附）。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
