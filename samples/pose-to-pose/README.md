---
tags: [pose-to-pose, key-poses, arc, path, timeline]
source-reference: clip-pose-to-pose (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 4(20-principles-ux-animation（私人參考，未隨附）,0:04.73–0:05.73)
frame-fps: 30
---

# Pose to Pose — 先定姿態,再補中間

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** An unconstrained interpolation can miss important poses or produce an awkward trajectory.
- **Apply / Avoid:** Choreographed movement, reorder or cross-region transitions; avoid adding poses to trivial state changes.
- **Change:** Define start, meaningful intermediate poses and final pose, then interpolate between them. The reference is a single-panel teaching example, not an After variant.
- **Preserve:** Actual destination, item order, focus and interaction state.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Movement passes through intended poses and lands accurately; reordering matches real order; no ghost trail or teaching timeline is required. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1400. These are demonstration observations, not product requirements. Single-panel legacy teaching example; no After panel. The observed 1400ms animation duration is not a registry-certified cycle or deterministic seek guarantee.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

主角沿 Start → Key pose → End 三個關鍵姿態構成的弧線移動,途中留下淡出的鬼影軌跡,下方時間軸同步走 0→250→500ms——路徑與節奏由「姿態」定義,不是逐格 hardcode。

## 產品移植指引（先讀）

- **應移植的行為：**先定義開始、中間與結束姿態，再以目標框架插值；殘影與時間軸是解說元素。
- **現行 Demo 時序：**T=1400ms；約 98–602ms 沿 path 移動，進度條同樣採 cubic-bezier(.45,.05,.55,.95)，並非線性。
- **產品驗收：**經過關鍵姿態並準確落位；重排須同步實際順序及焦點。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:自動循環
- 可中斷:否

## 時序表

demo 為 1400ms 循環。移動段 500ms 為來源實測(時間軸 0/250/500ms 標記),鬼影衰減與 hold 為重構值。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 主角方塊 | offset-distance | 0% | 100% | 約 504ms | cubic-bezier(.45,.05,.55,.95) | 約 98ms | 沿弧線 path 經過 Key pose |
| 2 | 鬼影 ×20(JS 生成) | opacity | 0 | 0.45 → 0.18 常駐 | 衰減至 48% 後保持殘影 | linear | i×25ms(i=0..19) | 沿弧線等距排布,依主角經過時間依序浮現;hold 段保留 0.18 殘影,面板不裸 |
| 3 | 時間軸進度 | width | 0 | 100%(500ms 段) | 約 504ms | cubic-bezier(.45,.05,.55,.95) | 約 98ms | 與主角同步 |
| 4 | 主角/進度 | 循環重置 | — | — | 96% 淡出、97% 隱形回 Start、100% 淡入;進度條 96% 收回 | linear | 92% | 重置有可見原因(2026-11-22:hold 段改為結果保持,不再是裸時間軸) |

- 弧線:path("M 59 83 Q 264 13 494 85")(panel 座標;2026-11-22 構圖下移 40px,姿態框不再被上緣裁切);三個虛線框標出關鍵姿態位置
- 主角保持直立,不沿切線旋轉(來源觀察)

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0005(0–0.13s):方塊在 Start,開始起飛
- f_0008–f_0017(0.23–0.55s):沿弧線經過 Key pose,鬼影沿途出現且前段已開始衰減
- f_0018–f_0021(0.57–0.67s):抵達 End;時間軸走滿
- f_0022–f_0032(0.70–1.03s):鬼影衰減為 0.18 殘影(不歸零),結果保持
- f_0033+:96% 起可見重置:球淡出、進度條收回、97% 隱形回 Start

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `offset-path: path("M 59 83 Q 264 13 494 85")` + `offset-distance: 0%→100%` 500ms |
| Motion (React) | `animate={{ offsetDistance: "100%" }}` 或 keyframes 沿三點 | 
| Reanimated | 沿 path 取樣點陣列 + `withTiming` 逐段插值(三關鍵姿態) |

## 可複用的部分

- 任何「跳過中間過程」的移動:購物車飛入、拖拽重排、角色位移
- 公式:先定 2–3 個關鍵姿態(起/轉折/終),中間交給 easing;路徑可視化用等距鬼影,出現時機對齊主角經過時間
- 對幀驗證:`index.html?t=350&pause=1` 主角應在弧線中段(Key pose 附近);`?t=1050&pause=1` 球停 End、殘影 0.18 可見;`?t=1380&pause=1` 重置中(球淡入回 Start)

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
