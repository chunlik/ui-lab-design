# Instant Theme Switch — 即時主題切換

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Independent color transitions can briefly create mismatched theme contrast.
- **Apply / Avoid:** Global theme switch; avoid permanently disabling normal local feedback.
- **Change:** Apply theme change atomically and temporarily suspend only conflicting color transitions, restoring them afterwards.
- **Preserve:** Theme choice, content, normal transitions and contrast.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** All theme surfaces update together; temporary transition suppression is removed; contrast remains valid. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

全局主題切換時暫時停用不必要的局部顏色動畫，避免文字與背景在不同速度下變色。示範：營收卡片切換深淺色。

## 產品移植指引（先讀）

- **應移植的行為：**適合全局深淺模式切換；不取消其他正常互動動畫，注意對比及恢復 transition。
- **現行 Demo 時序：**T=2000；400ms 切深色，1200ms 切回。Before 背景 300ms、文字 150ms；After 同一時點離散切換，圖表資料與位置不變。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 815–1010（約略重點區間，非精確剪接邊界）。30fps。
- 原片 background 300ms、color 150ms；.theme-switching * { transition:none !important }。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=2000；400ms 切深色，1200ms 切回。Before 背景 300ms、文字 150ms；After 同一時點離散切換，圖表資料與位置不變。

### CSS 參考（本 Demo 現行動畫）

```css
.revenue{width:232px;height:118px;padding:10px 12px;background:white;color:#17232d;border:0}.rev-top{display:flex;justify-content:space-between;align-items:center;font-size:10px}.theme-icon{width:19px;height:19px;border:1px solid currentColor;border-radius:5px;display:grid;place-items:center}.amount{font-size:20px;font-weight:750;line-height:26px}.bars{display:flex;align-items:end;gap:4px;height:53px;margin-top:1px}.bars i{flex:1;background:currentColor;opacity:.23;border-radius:3px}.bars i:last-child{background:#477ded;opacity:1}.before .revenue{animation:bg 2000ms linear infinite,fg 2000ms linear infinite}.after .revenue{animation:instant 2000ms steps(1,end) infinite}@keyframes bg{0%,20%{background:#fff}35%,60%{background:#18212b}75%,100%{background:#fff}}@keyframes fg{0%,20%{color:#17232d}27.5%,60%{color:#f2f5f8}67.5%,100%{color:#17232d}}@keyframes instant{0%{background:#fff;color:#17232d}20%{background:#18212b;color:#f2f5f8}60%,100%{background:#fff;color:#17232d}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 399, 400, 475, 550, 700, 900, 1199, 1200, 1350, 1500, 2000, 4000ms。Preview 900ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
