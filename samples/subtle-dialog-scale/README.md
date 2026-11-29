# Scale from 0.97 — 微幅縮放進場

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Scaling a dialog from zero can make a small overlay feel unstable.
- **Apply / Avoid:** Small confirmations and dialogs; avoid exaggerated scale or delaying focus.
- **Change:** Use a subtle near-full-size entry instead of a large zoom.
- **Preserve:** Dialog semantics, content, focus trap, cancellation and reduced motion.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Dialog remains readable and actionable; cancellation works; direct appearance is supported. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

對話框進場時，從接近原尺寸的狀態微幅放大，比從零放大更穩定。示範：文件發布確認視窗。

## 產品移植指引（先讀）

- **應移植的行為：**適合確認視窗及小型浮層；保留焦點與取消操作，減少動態時直接切換。
- **現行 Demo 時序：**T=2000；400–650 進場（250ms），650–1300 停留，1300–1500 淡出（200ms）。Before scale 0→1；After .97→1；兩者 opacity 0→1。退場相同，不反向縮成零。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 0–80（約略重點區間，非精確剪接邊界）。30fps。
- 原片示範從 scale:0 改為 .97，opacity 從 0 起；250ms，cubic-bezier(.32,.72,0,1)。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=2000；400–650 進場（250ms），650–1300 停留，1300–1500 淡出（200ms）。Before scale 0→1；After .97→1；兩者 opacity 0→1。退場相同，不反向縮成零。

### CSS 參考（本 Demo 現行動畫）

```css
.dialog{width:224px;padding:16px;background:#fff;color:#28324b}.dialog p{margin:7px 0 15px;font-size:10px}.actions{display:flex;justify-content:flex-end;gap:6px}.cancel{background:#f0f1f6}.primary{background:#5268ba;color:white}.before .dialog{--start:0}.after .dialog{--start:.97}.dialog{animation:enter 2000ms linear infinite}@keyframes enter{0%,20%{opacity:0;transform:scale(var(--start));animation-timing-function:cubic-bezier(.32,.72,0,1)}32.5%,65%{opacity:1;transform:scale(1);animation-timing-function:ease-out}75%{opacity:0;transform:scale(1)}75.05%,100%{opacity:0;transform:scale(var(--start))}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 399, 400, 525, 650, 900, 1300, 1400, 1500, 1999, 2000, 4000ms。Preview 900ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 補充來源（非本 Demo 參數）：3 Animation Rules（私人參考：three-animation-rules-reference，未隨附） Rule 3 約 9.7–13.5s，建議不要從 scale(0) 開始，改由約 0.95 搭配 fade-in。原 #48 的 0.97/250ms 為另一來源的示範，仍維持不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
