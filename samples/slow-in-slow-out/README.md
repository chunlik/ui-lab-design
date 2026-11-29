---
tags: [easing, duration, settings]
source-reference: 19-ux-animation-principles-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 6(20-principles-ux-animation（私人參考，未隨附）,0:06.9–0:08.8)
frame-fps: 30
---

# Slow In & Slow Out — 開關的加減速

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Constant-speed motion can feel abrupt at start and stop.
- **Apply / Avoid:** Discrete toggle or indicator movement; avoid easing a measured linear progress value.
- **Change:** Use a deliberate acceleration and deceleration curve for the visual movement, with the same start and destination.
- **Preserve:** True toggle state, distance, control semantics and readable progress.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Start/end positions remain correct; motion accelerates and decelerates; real progress remains truthful. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

相同 152px 位移與 700ms 時長下，比較開關滑塊的 linear 與較明顯的加減速，等時間取樣標記由同一條曲線求解。

## 產品移植指引
Toggle、滑塊及位移；等速進度不必使用緩動。 使用真實事件與狀態，展示循環/假資料不得照搬。

## 來源
19 UX & Animation Principles（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 frame 238–274（約略視窗）。現行參數為重製教學估計，非原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計

教學放大版，非原片逐幀量測，亦非正式產品預設參數。循環 2400ms；代表幀 1200ms。兩側相同 196×44px 軌道、36px 圓形滑塊、152px 行程。400–1100ms 向右、1600–2300ms 向左，單趟 700ms。Before linear；After cubic-bezier(.7,0,.3,1)，兩方向相同曲線，無過衝。背景變化兩側一致。

等時間取樣（0、1/8、…、1）：Before 等距；After 以下位置百分比由實際 cubic-bezier 求解：

0.00%, 1.25%, 6.19%, 18.73%, 50.00%, 81.27%, 93.81%, 98.75%, 100.00%。短線表示等時間取樣，不是進度條。正式 Toggle 應按情境使用較短動畫（例如 180–300ms），不要將 700ms 當成建議預設。

## 對幀
`?embed=1&t=<ms>&pause=1`：依 registry.checkTimes。575/925ms 為去程四分之一／四分之三；1775/2125ms 為回程；750/1950ms 為中點。驗證同起終點、同時長、前慢後快再減速、雙向、循環邊界及第二輪 live。

## 版面
678×226 embed；兩面板各310×190，stage top38/bottom4；244×136近距視窗；窄版直排。

---

## Superseded (Legacy Demo: 小球與殘影)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發
- 事件:自動循環(小球沿線往返)
- 可中斷:否

### 時序表 (Legacy, T=1800ms單趟/往返)
單趟 900ms(來源 1.9s 內可見兩趟餘,讀數標記為估計);`alternate` 往返 = 1800ms 循環。2026-11-22 修正:code 原寫 1800ms 單趟(慢一半播放),且球的元素級 timing 被 shorthand 重置成 ease——標籤與實際動作矛盾,均已修正。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 球(Before) | left | 0 | +210px | 900ms | **linear** | 0ms | 無限 alternate(900ms 單趟) |
| 2 | 球(After) | left | 0 | +210px | 900ms | **quad-in-out `cubic-bezier(.455,.03,.515,.955)`** | 0ms | 無限 alternate;與鬼影取樣同一條曲線 |
| 3 | 鬼影 ×9(Before) | 位置 | — | — | — | — | — | 等距排布(線性取樣) |
| 4 | 鬼影 ×9(After) | 位置 | — | — | — | — | — | 依 ease-in-out 曲線取樣:兩端密、中間疏 |

- 鬼影 = 同一條路徑的等時間取樣點;位置差異就是 easing 曲線的形狀
- 2026-11-22 修正:球與鬼影取樣曾各自為政(球的元素級 timing 被 animation shorthand 重置成預設 ease,面板標籤因此與實際動作矛盾);timing 必須寫進 shorthand

### 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒) (Legacy)
- f_0001–f_0030(0–1.0s):兩顆球同時出發;Before 球逐幀等距前進,After 球先慢後快
- f_0031–f_0057(1.0–1.9s):折返與第二趟;鬼影形狀不變(等距 vs 兩端密)

### 移植對照 (Legacy)
| 框架 | 關鍵寫法 |
|------|----------|
| CSS | Before `transition: transform 900ms linear`;After `cubic-bezier(.455,.03,.515,.955)` |
| Motion (React) | `transition={{ duration: 0.9, ease: "linear" }}` vs `ease: [0.455,0.03,0.515,0.955]` |
| Reanimated | `withTiming(x,{duration:900,easing:Easing.linear})` vs `Easing.bezier(.455,.03,.515,.955)` |

### 可複用的部分 (Legacy)
- 所有位移/展開/淡入的預設:UI 動效幾乎不該用 linear(進度條、旋轉 loader 除外)
- 公式:預設 ease-in-out(cubic-bezier(.45,0,.55,1));進出畫面用 ease-out 起步快、ease-in 收尾快
- 對幀驗證:`index.html?t=450&pause=1` Before 球應在中點附近、After 球已過中點更遠

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 9 項。開關的移動速度比較：等速 vs 起終點減速。 原有 Demo 時序及實作僅適用於上述歷史版本；現行 Demo 已由本頁較上方的時序與設計取代。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 9 項（約 33–37s）。影片示範：設定頁開關與位移對比。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
