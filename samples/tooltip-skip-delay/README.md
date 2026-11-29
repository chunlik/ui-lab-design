# Tooltip Skip Delay — 智慧提示延遲

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Every tooltip waits even when moving quickly among related tools.
- **Apply / Avoid:** Desktop tool groups and keyboard focus; avoid hover-only information on touch.
- **Change:** Use an initial delay, then a brief skip-delay window for nearby tooltips.
- **Preserve:** Accessible names, dismissal, keyboard focus and touch alternative.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** First hover delay and fast subsequent switching are distinct; stale tooltip cannot remain after dismissal. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

第一次停留在工具上時等待片刻才顯示提示；短時間內移至另一工具時立即顯示，避免重複等待。示範：文字編輯工具列。

## 產品移植指引（先讀）

- **應移植的行為：**適合滑鼠與鍵盤的工具提示；觸控不依賴 hover，維持可存取名稱。
- **現行 Demo 時序：**T=3000；400ms 進入 Bold，1000ms 初次提示；1250ms 離開，1350ms 進入 Link（空窗100ms）。Before 1950ms 才顯示，After 1350ms 立即顯示；2100ms 離開。背景高亮及滑鼠游標為解說用。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說游標與高亮。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 1015–1150（約略重點區間，非精確剪接邊界）。30fps。
- 原片 Tooltip.Provider delayDuration={600}；skipDelayDuration 0→300（Radix 語義：短暫關閉後可跳過下一次等待）。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=3000；400ms 進入 Bold，1000ms 初次提示；1250ms 離開，1350ms 進入 Link（空窗100ms）。Before 1950ms 才顯示，After 1350ms 立即顯示；2100ms 離開。背景高亮及滑鼠游標為解說用。

### CSS 參考（本 Demo 現行動畫）

```css
.toolbox{width:222px;position:relative;padding-top:27px;text-align:center}.tools{height:41px;display:grid;grid-template-columns:repeat(6,1fr);align-items:center;position:relative;background:#fff;color:#293848}.tools>span:not(.hover){font-size:16px;font-weight:650;z-index:1}.tools>span:last-of-type{pointer-events:none}.hover{position:absolute;left:3px;top:5px;width:30px;height:30px;background:#d9e7fc;border-radius:6px;animation:hover 3000ms steps(1,end) infinite}.toolbox>.caption{margin-top:7px}.tip{position:absolute;top:0;background:#293848;color:white;padding:4px 7px;border-radius:5px;font-size:10px;opacity:0}.t1{left:3px;animation:first 3000ms steps(1,end) infinite}.t2{left:149px}.before .t2{animation:late 3000ms steps(1,end) infinite}.after .t2{animation:early 3000ms steps(1,end) infinite}@keyframes hover{0%{opacity:0;transform:translateX(0)}13.333333%{opacity:1;transform:translateX(0)}41.666667%{opacity:0;transform:translateX(0)}45%{opacity:1;transform:translateX(147px)}70%,100%{opacity:0;transform:translateX(147px)}}@keyframes first{0%{opacity:0}33.333333%{opacity:1}41.666667%,100%{opacity:0}}@keyframes late{0%{opacity:0}65%{opacity:1}70%,100%{opacity:0}}@keyframes early{0%{opacity:0}45%{opacity:1}70%,100%{opacity:0}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 400, 999, 1001, 1249, 1251, 1351, 1500, 1949, 1951, 2101, 3000, 6000ms。Preview 1500ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

## 解說游標（精修）

兩面板各有一個 aria-hidden SVG 游標，不參與實際 hover 或點擊。200–400ms 移入 Bold，1250–1350ms 經工具列下方移到 Link，2100–2200ms 離開；後段淡出並復位。原有 600ms 初次延遲、300ms skip-delay window、Before 1950ms / After 1350ms 顯示 Link 的時序不變。

```css
/* Explanatory pointer only; the tooltip timing and toolbar are unchanged. */
.demo-cursor{position:absolute;left:0;top:0;z-index:4;pointer-events:none;filter:drop-shadow(0 1px 1px #0003);animation:demo-pointer 3000ms linear infinite;transform-origin:0 0}
@keyframes demo-pointer{
0%,6.666667%{transform:translate(-8px,70px);opacity:1}
13.333333%,41.666667%{transform:translate(26px,50px);opacity:1}
43.333333%{transform:translate(98px,70px);opacity:1}
45%,70%{transform:translate(173px,50px);opacity:1}
73.333333%{transform:translate(209px,70px);opacity:1}
76.666667%{transform:translate(209px,70px);opacity:0}
80%{transform:translate(-8px,70px);opacity:0}
90%,100%{transform:translate(-8px,70px);opacity:1}
}
```

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
