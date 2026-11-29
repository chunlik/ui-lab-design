# Glass Refraction Lens — 玻璃透鏡折射

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A glass effect can appear disconnected from the background it supposedly refracts.
- **Apply / Avoid:** Selective material treatments; avoid using refraction where it obscures labels or reduces performance.
- **Change:** Tie the lens magnification to the actual underlying pattern and position; keep text on a clear independent layer.
- **Preserve:** Controls, labels, hit areas, background mapping and readability.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Lens follows the real background relationship; text stays clear; a simpler fallback remains usable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3200 ms. Observed animation durations (ms): 3200. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

兩側玻璃沿同一軌跡移動，After 透鏡內的圖案放大 1.24 倍並保持與背景位置相關。

## 產品移植指引
適合有材質表現需求的局部控制項；文字、操作標籤應置於獨立清晰圖層。

SVG clipPath 與重複背景取樣，1.24× 放大，並非真實光學折射、色散或 Apple Liquid Glass API。

## 來源
使用者提供的液態玻璃 UI 影片（私人參考：liquid-glass-interaction-reference，未隨附），30fps，零起始 frame 0–139（約略章節窗口、含兩端）。以下參數是教學重製，不是原片實測。

## 時序表

| 時間 | 行為 |
|---|---|
| 0–400ms | 起點靜止 |
| 400–1200ms | 同步位移 0→112px，linear |
| 1200–1800ms | 終點停留 |
| 1800–2600ms | 同步返回，linear |
| 2600–3200ms | 起點停留 |

SVG clipPath 與重複背景取樣，1.24× 放大，並非真實光學折射、色散或 Apple Liquid Glass API。 兩側內容及位移時序一致，僅比較上述效果。固定時間軸、非實際互動元件。產品實作需用事件驅動、保留對比與鍵盤操作，不必複製教學時長。Reduced motion 定格 1000ms。

## 驗收
`?embed=1&t=<ms>&pause=1`；檢查 [0, 400, 700, 1000, 1200, 1500, 1800, 2100, 2400, 2600, 2800, 3200, 3201, 6400]。678×226 embed，310×190 panels，244×136 示範。320–677px 堆疊。兩輪循環與 live 狀態為原開發驗收場景（測試檔未隨附）。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
