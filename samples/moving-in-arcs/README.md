---
tags: [menu, motion-path, positioning]
source-reference: 19-ux-animation-principles-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 7(20-principles-ux-animation（私人參考，未隨附）,0:08.8–0:10.0)
frame-fps: 30
---

# Moving in Arcs — 快捷選單沿弧線展開

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Straight-line expansion can make the relationship between a trigger and its actions less legible.
- **Apply / Avoid:** Floating action menus where a curved path helps communicate origin; avoid decorative detours across important controls.
- **Change:** Move actions along a restrained arc from the real trigger to their intended destinations.
- **Preserve:** Action identities, final positions, menu order, accessibility and selection.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Every action reaches its original destination without obstructing required controls; open/close stays usable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同樣的快捷操作從加號展開至相同終點；比較直線與彎曲路徑。

## 產品移植指引
快捷選單、浮動操作；路徑應服務辨識，避免遮擋或過度移動。 使用真實事件與狀態，展示循環/假資料不得照搬。

## 來源
19 UX & Animation Principles（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 frame 324–352（約略視窗）。現行參數為重製教學估計，非原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計
循環 2400ms；代表幀 1100ms。400–800ms offset-distance 0→100%，三項同步進場；兩側同一終點；1680–2080ms 收回。路徑使用 SVG 線與 CSS offset-path 對應。

## 對幀
`?embed=1&t=<ms>&pause=1`：0, 400, 600, 800, 1100, 1680, 2080, 2400, 2401, 4800。正式整合前確認 reset、second cycle live、reduced motion。

## 版面
678×226 embed；兩面板各310×190，stage top38/bottom4；244×136近距視窗；窄版直排。

---

## Superseded (Legacy Demo: 商品飛入購物車)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發
- 事件:自動循環
- 可中斷:否

### 時序表 (Legacy, T=1500ms)
demo 為 1500ms 循環。飛行 750ms 為來源實測(~0.6s 抵達)拉長;2026-11-22 無死段改版:商品到達後留在車上,循環無空面板相位,主角放大(商品 34px、車 44px)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 商品(Before) | offset-distance | 0% | 100% | 750ms | linear | 90ms | offset-path = 直線 |
| 2 | 商品(After) | offset-distance | 0% | 100% | 750ms | ease-out | 90ms | offset-path = 弧線(先陡升後滑入) |
| 3 | 商品(到達後) | opacity | 1 | 1 | hold 至 92% | — | 840ms | **留在購物車上**,面板不放空 |
| 4 | 虛線路徑 | opacity | 1 | 0 | 240ms | linear | 930ms | 抵達後路徑淡出;1380ms 重繪 = 重置的原因 |
| 5 | 購物車 badge「1」 | scale + opacity | 0 | 1.25 過衝 → 1 | 150ms | ease-out | 840ms | 840–915ms 過衝，915–990ms 回穩 |
| 6 | 商品(重置) | opacity + offset-distance | 100%→0% | 於 opacity 0 中瞬移 | 120ms(96–97% 隱形瞬移,97–100% 淡入起點) | linear | 1380ms | 路徑重繪 + 商品回起點 = 可見的重置 |

- 弧線:path("M 55 128 C 60 40, 150 28, 248 52")——起始陡升、尾段貼著滑進購物車(車 44px,中心對齊 path 終點)
- 直線:path("M 55 128 L 248 52")

### 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒) (Legacy)
- f_0001–f_0005(0–0.15s):商品在左下,虛線路徑可見(直線 vs 弧線)
- f_0006–f_0023(0.17–0.75s):商品沿各自路徑飛行;After 先衝高再滑向車
- f_0024–f_0030(0.77–1.0s):抵達;badge 彈出、虛線淡出
- f_0031+:商品留車上至 92%,路徑重繪 + 商品淡回起點(重置有可見原因)

### 移植對照 (Legacy)
| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `offset-path: path("M 55 128 C 60 40, 150 28, 248 52")` + `offset-distance 0%→100%` |
| Motion (React) | `animate={{ offsetDistance: "100%" }}` 配同一條 path |
| Reanimated | 弧線取樣成點陣列,`withTiming` 逐段插值;或 react-native-svg 沿 path 移動 |

### 可複用的部分 (Legacy)
- 加購飛入購物車、拖拋物件、通知滑入角落、收藏飛向愛心
- 公式:拋擲類位移一律帶弧度(控制點拉高);badge/目標在到達瞬間做一次小過衝
- offset-path 座標原點 = 元素 static position(在 h2/p 之後):商品必須 `left:0;top:0` 讓 path 座標 = 面板座標;車子 center 對齊 path 終點 (248,52)
- 對幀驗證:`index.html?t=400&pause=1` After 商品應明顯高於直線路徑;`?t=0&pause=1` 商品中心應在 (55,128)

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 12 項。直線與弧形動作路徑的比較。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 12 項（約 45–48s）。影片示範：商品加入購物車。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
