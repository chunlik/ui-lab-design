# Velocity Springs — 保留手勢速度

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A released gesture can jump into an animation unrelated to its velocity.
- **Apply / Avoid:** Draggable sheets and cards; avoid fixed scripted velocity or applying spring to unsafe destinations.
- **Change:** Carry measured release velocity into a spring toward the legal target; maintain readable metadata outside sheet coverage.
- **Preserve:** Real gesture, bounds, cancel state, content and existing spring implementation.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Release is continuous from current position/velocity; sheet settles correctly; required metadata stays readable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it. V10: .album padding-top 9px and gap 1px; .moon 30×30px and margin-bottom 1px. Original spring keyframes, 42px drag and 2000ms cycle remain. The scripted +210px/s reference velocity is an estimate for this demo, not a product constant.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

手勢放開時將當下速度交給彈簧，讓回彈延續原本的移動，而非像重新啟動一段固定動畫。示範：音樂播放面板下拉後回到原位。

## Standalone 動效控制

- 一般動態偏好維持自動循環；Reduced Motion 初始停在 525ms（註冊預覽時間）。
- 獨立頁提供單一「播放動效／暫停動效」按鈕，同步控制兩面板既有動畫，暫停保留當下進度。
- 系統改為 Reduced Motion 時停止；放寬偏好不強制重播。`embed=1`、`t` 或 `pause` 查詢參數走原有路徑，不加入此控制。
- 此為 Demo 的可存取性控制，不是目標產品的固定實作或動畫時序要求。僅此樣本已完成候選驗證，不代表全庫無障礙符合性。

## 產品移植指引（先讀）

- **應移植的行為：**適合可拖曳面板、卡片及手勢結束；真實產品讀取手勢速度，依方向及狀態選擇目標。
- **現行 Demo 時序：**T=2000；200–400 共用下拉 42px。400ms 放開，Before 固定 300ms ease-in-out；After 使用臨界阻尼 x(t)=(42+(210+14×42)t)e^(-14t)，速度+210px/s，500ms 有限展示尾端歸零。25ms 離散採樣 CSS 線性插值（教學近似，非 Motion 求解器）。
- **產品驗收：**真實狀態驅動；保留內容、焦點、命中區與可存取性，支援取消、重複操作及 reduced motion。不要複製無限展示循環、假資料或解說指示環。

## 來源觀察

- 原始影片（私人參考：niche-animation-hacks-reference，未隨附），零起始 inclusive focus range 1155–1306（約略重點區間，非精確剪接邊界）。30fps。
- 原片固定 animate(y,0,{duration:.3,ease:"easeInOut"})；改為 type:spring,duration:.5,bounce:0,velocity:y.getVelocity()。
- 來源明示數值與重製值分開；以上未宣稱逐幀量測 easing 或原始求解器。

## 觸發與實作

展示以 CSS deterministic cycle 重播。產品由真實事件觸發，依現有框架重製。Before / After 同一組內容與色彩（主題切換比較兩者最終狀態一致），只改目標動效。

### 時序

T=2000；200–400 共用下拉 42px。400ms 放開，Before 固定 300ms ease-in-out；After 使用臨界阻尼 x(t)=(42+(210+14×42)t)e^(-14t)，速度+210px/s，500ms 有限展示尾端歸零。25ms 離散採樣 CSS 線性插值（教學近似，非 Motion 求解器）。

### CSS 參考（本 Demo 現行動畫）

```css
.player{width:224px;height:136px;position:relative;overflow:hidden;border-radius:11px;background:#27313e;color:white}.album{height:100%;padding:9px 14px 12px;background:linear-gradient(120deg,#263b55,#685b87);display:flex;flex-direction:column;gap:1px}.moon{width:30px;height:30px;background:radial-gradient(circle at 60% 40%,#ede3f9,#a5b4d6);border-radius:50%;margin-bottom:1px}.album span{font-size:10px;opacity:.75}.sheet{position:absolute;bottom:0;left:0;right:0;height:58px;border-radius:10px 10px 0 0;background:#fff;color:#28313c;padding:7px 11px}.handle{height:3px;width:24px;background:#b7b9bf;border-radius:4px;margin:0 auto 5px}.song{display:flex;align-items:center;gap:5px;font-size:10px;margin-top:4px}.song small{margin-left:auto}.before .sheet{animation:fixed 2000ms linear infinite}.after .sheet{animation:springReturn 2000ms linear infinite}@keyframes fixed{0%,10%{transform:translateY(0)}20%{transform:translateY(42px);animation-timing-function:ease-in-out}35%,100%{transform:translateY(0)}}@keyframes springReturn{0%,10%{transform:translateY(0)}20%{transform:translateY(42px)}20.000000000%{transform:translateY(42.00000px)}21.250000000%{transform:translateY(43.65543px)}22.500000000%{transform:translateY(40.67034px)}23.750000000%{transform:translateY(35.64116px)}25.000000000%{transform:translateY(30.03551px)}26.250000000%{transform:translateY(24.63246px)}27.500000000%{transform:translateY(19.80120px)}28.750000000%{transform:translateY(15.67523px)}30.000000000%{transform:translateY(12.25931px)}31.250000000%{transform:translateY(9.49389px)}32.500000000%{transform:translateY(7.29267px)}33.750000000%{transform:translateY(5.56359px)}35.000000000%{transform:translateY(4.21976px)}36.250000000%{transform:translateY(3.18443px)}37.500000000%{transform:translateY(2.39259px)}38.750000000%{transform:translateY(1.79072px)}40.000000000%{transform:translateY(1.33567px)}41.250000000%{transform:translateY(0.99322px)}42.500000000%{transform:translateY(0.73654px)}43.750000000%{transform:translateY(0.54485px)}45.000000000%{transform:translateY(0.00000px)}45.000000000%,100%{transform:translateY(0)}}
```

## 版面契約

678×226 embed、兩個 310×190 panel、stage top 38 bottom 4；近距 UI 視窗 244×136，375px standalone 直排。動畫中的有意遮罩只允許出現在內容視窗，不能裁切標題或最終可見文字。

## 對幀驗收

`?embed=1&t=<ms>&pause=1`：0, 200, 300, 400, 425, 450, 525, 650, 700, 900, 1999, 2000, 4000ms。Preview 525ms。

本 Demo 的驗收場景。專屬斷言參考原開發驗收紀錄（未隨附）；實際 screenshot 和 second-cycle live 均須驗證。

## 框架移植

使用目標專案已採用的動畫 API；CSS 是實作參考，不要求照搬 DOM。以上時間及尺寸為教學示範；Motion / Reanimated 請按上述行為、曲線與真實狀態實作並測試，不將固定時間、模擬資料或假手勢當成產品邏輯。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
