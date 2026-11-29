# Smooth Auto Height — 自適應高度動畫

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Variable-height expansion can cause abrupt layout jumps.
- **Apply / Avoid:** FAQ and expandable content; avoid fixed heights that truncate arbitrary text.
- **Change:** Animate measured or intrinsic content height using existing platform support and a safe fallback.
- **Preserve:** Actual content, document flow, expanded state, focus and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Longer content and resize remain correct; no clipping at rest; rapid toggles resolve smoothly. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

展開高度取決於實際內容時，讓內容自然展開，而非突然跳開。示範：常見問題的答案與下方項目一起移動。

## 產品移植指引（先讀）

- **應移植的行為：**適合 FAQ、可展開清單；用原生 intrinsic-size 支援或可測量的 fallback，不固定內容高度。
- **現行 Demo 時序：**T=2000；400–650 展開，1200–1450 收合；Before 瞬間切換。草稿採 grid-template-rows:0fr→1fr 的相容做法（不是原片 CSS）；答案高度由文字決定。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 460–630（約略重點區間，非精確剪接邊界）。30fps。
- 原片：interpolate-size: allow-keywords；height:0 → auto；250ms cubic-bezier(.77,0,.175,1)；overflow:clip。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=2000；400–650 展開，1200–1450 收合；Before 瞬間切換。草稿採 grid-template-rows:0fr→1fr 的相容做法（不是原片 CSS）；答案高度由文字決定。

### CSS 參考（本 Demo 現行動畫）

```css
.faq{width:232px;align-self:start;margin-top:18px;overflow:hidden;background:#fff;color:#544060}.question{display:flex;justify-content:space-between;align-items:center;padding:11px 10px;font-size:11px}.question span{color:#887298}.second{border-top:1px solid #ece6f0}.answer{display:grid;grid-template-rows:0fr}.answer>div{min-height:0;overflow:hidden}.answer p{margin:0;padding:0 10px 8px;line-height:14px;font-size:10px;color:#675d70}.before .answer{animation:jump 2000ms steps(1,end) infinite}.after .answer{animation:grow 2000ms linear infinite}@keyframes jump{0%{grid-template-rows:0fr}20%{grid-template-rows:1fr}60%,100%{grid-template-rows:0fr}}@keyframes grow{0%,20%{grid-template-rows:0fr;animation-timing-function:cubic-bezier(.77,0,.175,1)}32.5%,60%{grid-template-rows:1fr;animation-timing-function:cubic-bezier(.77,0,.175,1)}72.5%,100%{grid-template-rows:0fr}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 399, 400, 525, 650, 900, 1200, 1325, 1450, 1999, 2000, 4000ms。Preview 900ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
