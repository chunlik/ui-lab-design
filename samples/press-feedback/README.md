# Press Feedback — 按壓回饋

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A press can feel unacknowledged before the action completes.
- **Apply / Avoid:** Frequently pressed controls; avoid shrinking the actual hit area or implying success.
- **Change:** Provide small visual press-scale feedback while held, restoring on release or cancellation.
- **Preserve:** Actual activation, hit region, keyboard behavior, disabled state and accessible name.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Press/release/cancel restore correctly; hit area remains stable; keyboard activation works. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

按住按鈕時微幅縮小，放開後立即回正，讓操作有直接的觸覺般回饋。示範：加入購物袋。

## 產品移植指引（先讀）

- **應移植的行為：**適合頻繁操作的按鈕；不改變命中範圍，支援鍵盤與取消。
- **現行 Demo 時序：**T=1800；400–550 按下，550–800 持續按住，800–950 放開回正。Before 不縮放；After 1→.97→1。兩側按住時皆有相同狀態色；示範不實際新增商品。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 82–216（約略重點區間，非精確剪接邊界）。30fps。
- 原片 CSS button transition: scale 150ms ease-out；button:active scale .97。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=1800；400–550 按下，550–800 持續按住，800–950 放開回正。Before 不縮放；After 1→.97→1。兩側按住時皆有相同狀態色；示範不實際新增商品。

### CSS 參考（本 Demo 現行動畫）

```css
.product{width:224px;padding:12px;color:#3e3026}.item{display:flex;gap:9px;align-items:center;margin-bottom:10px}.swatch{display:grid;place-items:center;width:34px;height:34px;border-radius:7px;background:#e8d4b6;color:#896644;font-size:24px}.press{width:100%;height:32px;background:#a35d3b;color:white;transform-origin:center}.product>.caption{text-align:center;margin-top:4px}.before .press{--s:1}.after .press{--s:.97}.press{animation:press 1800ms linear infinite}@keyframes press{0%,22.222222%{transform:scale(1);background:#a35d3b;animation-timing-function:ease-out}30.555556%,44.444444%{transform:scale(var(--s));background:#84492d;animation-timing-function:ease-out}52.777778%,100%{transform:scale(1);background:#a35d3b}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 400, 475, 550, 600, 700, 800, 875, 950, 1799, 1800, 3600ms。Preview 600ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
