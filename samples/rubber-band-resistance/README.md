# Rubber Banding — 橡皮筋阻尼回饋

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Dragging past a boundary can feel unbounded or abruptly stopped.
- **Apply / Avoid:** Custom carousel or scroll boundaries; prefer native overscroll where appropriate.
- **Change:** Apply increasing resistance beyond legal bounds and return to the boundary on release.
- **Preserve:** Normal scroll, gesture arbitration, actual range and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Resistance increases without reversing movement; release returns within range; normal scroll still works. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

滑到清單邊界後，拖得越遠、畫面移動越少，放手時回到邊界。示範：商品輪播滑到最前端後繼續向右拖曳。

## 產品移植指引（先讀）

- **應移植的行為：**適合自訂 carousel 或手勢邊界；優先使用平台既有 overscroll，不阻擋正常捲動。
- **現行 Demo 時序：**T=2000；400–700 模擬 pull 0→96px；700–900 hold；900–1250 回正。Before offset=0；After 使用原片阻尼公式（96px 對應 22.974px），回正用 350ms ease-out 近似，不冒稱原片 spring 參數。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 1310–1420（約略重點區間，非精確剪接邊界）。30fps。
- 原片公式 over=max(0,pull−12)；offset=64×over/(over+150)，release spring offset→0。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=2000；400–700 模擬 pull 0→96px；700–900 hold；900–1250 回正。Before offset=0；After 使用原片阻尼公式（96px 對應 22.974px），回正用 350ms ease-out 近似，不冒稱原片 spring 參數。

### CSS 參考（本 Demo 現行動畫）

```css
.store{width:244px;height:136px;padding:10px;background:#fff;color:#4a3e35}.store-title{display:flex;justify-content:space-between;font-weight:750;margin-bottom:6px}.store-title span{font-size:9px;font-weight:400;color:#86796d}.rail{height:87px;overflow:hidden;border-radius:6px}.track{display:flex;gap:6px;width:100%;height:87px}.product{flex:1;border-radius:6px;padding:5px 8px;display:flex;flex-direction:column;line-height:13px}.product b{font-size:10px;white-space:nowrap}.product span{font-size:10px}.p1{background:#eddbce}.p2{background:#e9dfb8}.art{height:45px;display:grid;place-items:center;font-size:30px;color:#93755b}.p2 .art{color:#80753f}.pull{height:4px;background:#f0ece7;width:100%;border-radius:4px;margin-top:6px;overflow:hidden}.pull span{display:block;background:#b89d82;width:20%;height:100%;animation:pull 2000ms linear infinite}@keyframes pull{0%,20%{width:0}35%,45%{width:100%}62.5%,100%{width:0}}.after .track{animation:resistance 2000ms linear infinite}.before .track{animation:staticTrack 2000ms linear infinite}@keyframes staticTrack{0%,100%{transform:translateX(0)}}@keyframes resistance{0%,20%{transform:translateX(0)}20.00000000%{transform:translateX(0.00000px)}21.25000000%{transform:translateX(0.00000px)}22.50000000%{transform:translateX(1.66234px)}23.75000000%{transform:translateX(4.74074px)}25.00000000%{transform:translateX(7.52941px)}26.25000000%{transform:translateX(10.06742px)}27.50000000%{transform:translateX(12.38710px)}28.75000000%{transform:translateX(14.51546px)}30.00000000%{transform:translateX(16.47525px)}31.25000000%{transform:translateX(18.28571px)}32.50000000%{transform:translateX(19.96330px)}33.75000000%{transform:translateX(21.52212px)}35.00000000%{transform:translateX(22.97436px)}45%{transform:translateX(22.97436px);animation-timing-function:cubic-bezier(.2,.8,.2,1)}62.5%,100%{transform:translateX(0)}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900, 1075, 1250, 2000, 4000ms。Preview 750ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 5 項。相簿拖過邊界時拉伸並回彈；未明示阻尼公式。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 5 項（約 20–23s）。影片示範：相簿網格邊界回彈。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
