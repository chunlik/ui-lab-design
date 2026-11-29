# Directional Slides — 方向性步驟轉場

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Forward and backward step changes can look indistinguishable.
- **Apply / Avoid:** Wizards, onboarding and checkout; avoid spatial motion unrelated to step order.
- **Change:** Use opposing directions for real forward/back transitions.
- **Preserve:** Form values, validation, progress, step history and focus.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Directions reflect real step changes; returning preserves data and appropriate focus. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

多步驟流程的前進與返回採相反的滑動方向，使用者更容易理解所在步驟。示範：從聯絡資料到方案選擇，再返回。

## 產品移植指引（先讀）

- **應移植的行為：**適合 onboarding、表單精靈及結帳步驟；保持表單資料與焦點。
- **現行 Demo 時序：**T=2400；400–750 前進，1200–1550 返回，350ms 同曲線。Before 交叉淡化，After 舊內容向左、新內容從右進入，返回時反向。導覽按鈕固定。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 310–455（約略重點區間，非精確剪接邊界）。30fps。
- 原片比較 opacity 與 translate；350ms cubic-bezier(.77,0,.175,1)，next/back 方向相反。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=2400；400–750 前進，1200–1550 返回，350ms 同曲線。Before 交叉淡化，After 舊內容向左、新內容從右進入，返回時反向。導覽按鈕固定。

### CSS 參考（本 Demo 現行動畫）

```css
.wizard{width:236px;padding:10px;background:#fff}.viewport{position:relative;height:54px;overflow:hidden;border-radius:5px}.step{position:absolute;inset:0;display:flex;align-items:center;gap:9px;background:white;padding:5px}.symbol{width:30px;height:30px;display:grid;place-items:center;border-radius:8px;background:#dfeee8;color:#276956;font-size:16px}.step b{font-size:13px}.nav{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.back{background:#f1f3f1}.next{background:#276956;color:white}.dots{display:flex;gap:5px}.dots i{width:6px;height:6px;border-radius:50%;background:#d0d7d4}.dots i:first-child{animation:d1 2400ms steps(1,end) infinite}.dots i:last-child{animation:d2 2400ms steps(1,end) infinite}@keyframes d1{0%{background:#276956}31.25%{background:#d0d7d4}64.583333%,100%{background:#276956}}@keyframes d2{0%{background:#d0d7d4}31.25%{background:#276956}64.583333%,100%{background:#d0d7d4}}.before .one{animation:f1 2400ms linear infinite}.before .two{animation:f2 2400ms linear infinite}.after .one{animation:s1 2400ms linear infinite}.after .two{animation:s2 2400ms linear infinite}@keyframes f1{0%,16.666667%{opacity:1;animation-timing-function:cubic-bezier(.77,0,.175,1)}31.25%,50%{opacity:0;animation-timing-function:cubic-bezier(.77,0,.175,1)}64.583333%,100%{opacity:1}}@keyframes f2{0%,16.666667%{opacity:0;animation-timing-function:cubic-bezier(.77,0,.175,1)}31.25%,50%{opacity:1;animation-timing-function:cubic-bezier(.77,0,.175,1)}64.583333%,100%{opacity:0}}@keyframes s1{0%,16.666667%{transform:translateX(0);animation-timing-function:cubic-bezier(.77,0,.175,1)}31.25%,50%{transform:translateX(-100%);animation-timing-function:cubic-bezier(.77,0,.175,1)}64.583333%,100%{transform:translateX(0)}}@keyframes s2{0%,16.666667%{transform:translateX(100%);animation-timing-function:cubic-bezier(.77,0,.175,1)}31.25%,50%{transform:translateX(0);animation-timing-function:cubic-bezier(.77,0,.175,1)}64.583333%,100%{transform:translateX(100%)}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 400, 575, 750, 900, 1200, 1375, 1550, 2399, 2400, 4800ms。Preview 900ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
