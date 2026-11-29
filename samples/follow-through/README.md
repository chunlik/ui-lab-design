---
tags: [follow-through, settle, stagger, notification, toast]
source-reference: clip-follow-through (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 5(20-principles-ux-animation（私人參考，未隨附）,0:05.73–0:06.9)
frame-fps: 30
---

# Follow Through — 不同時停

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A container and all its contents stopping together can look mechanically rigid.
- **Apply / Avoid:** Layered notifications or overlays; avoid secondary motion that delays access to content.
- **Change:** Let the primary container settle first and allow its inner content a smaller, shorter follow-through.
- **Preserve:** Notification content, actionable controls, hit areas and final alignment.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Inner content settles after the container without escaping it, obscuring text or delaying interaction. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

通知卡從左側滑入;Before 整張卡像一塊積木同時停住,After 卡身先停、內容(頭貼與文字)多走幾 px 再沉降——層次感來自「不同時停」。

## 產品移植指引（先讀）

- **應移植的行為：**容器進場及內容回穩分成兩層；內容延續動作應小於主體。
- **現行 Demo 時序：**T=1600ms；卡片 496–720ms 從相對 panel 左側 -44px（外側 inset 16px）滑到 +6px 過衝，720–800 回正；內容 672–768 從 0 到 +5px，768–880 回正。卡片寬 190px、置中於 panel（settled 時 card x=60 相對 panel）。
- **產品驗收：**內容不溢出、不遮住操作；停留時間依產品需求。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:自動循環(卡片進場)
- 可中斷:否

## 時序表

demo 為 1600ms 循環。滑入段 ~280ms 為來源實測;沉降段讀數受解析度限制,標記為估計。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 通知卡(兩面板) | translate | 相對 panel -44px（外緣 inset 16px） | 0（置中） | 304ms | 兩段 cubic-bezier | 496ms | 496–720ms 移至 +6px 過衝，720–800ms 回正；卡片寬 190px |
| 2 | 卡內內容(After) | translateX | 0 | +5px 過衝 → 0 | 208ms | ease-out → ease-in-out | 672ms(42%) | 672–768ms 過衝 +5px，768–880ms 回正 |
| 3 | 卡內內容(Before) | — | 隨卡體 | — | — | — | — | 與卡同進同停,無自己的運動 |
| 4 | 全部 | 循環重置 | — | — | hold ~500ms | — | — | |

- 觀察重點:After 面板「卡停了但裡面還在動」的那 ~200ms

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0009(0–0.27s):兩面板通知卡同步從左滑入
- f_0010(0.30s):卡身到位;After 的內容仍略偏右、繼續左移
- f_0012–f_0022(0.37–0.70s):After 內容沉降完成;Before 全卡靜止
- f_0023+:hold;循環尾重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 卡 `translate: calc(-50% - 44px)` → `calc(-50% + 6px)`（224ms, cubic-bezier(.22,1,.36,1)）→ `-50%`（80ms, cubic-bezier(.3,0,.3,1)）；內容 `translateX 0→5px`（96ms）`→0`（112ms），delay 176ms |
| Motion (React) | 卡 `animate={{ x: [ -44, 6, 0 ] }} transition={{ duration: 0.304, ease: cubicBezier(.22,1,.36,1), times:[0,0.74,1] }}`；內容 `animate={{ x: [0, 5, 0] }} transition={{ delay: 0.176, duration: 0.208, ease: cubicBezier(.3,0,.3,1) }}`（兩段各自 delay，容器 0ms、內容 176ms） |
| Reanimated | 卡 `withSequence(withTiming(6,{duration:224,easing:Easing.bezier(.22,1,.36,1)}),withTiming(0,{duration:80,easing:Easing.bezier(.3,0,.3,1)}))`；內容 `withDelay(176, withSequence(withTiming(5,{duration:96}),withTiming(0,{duration:112})))` |

## 補充來源註記（Transition/Hacks 合輯，2026-11）

- 另一份來源 `niche-animation-hacks-reference（私人參考，未隨附）`（30fps、1080×1920、1453 frames）在 n=630–815 比較 CSS `left` transition 與 `transform` transition，時間 300ms、`cubic-bezier(.32,.72,0,1)`。此段只用來佐證「位置位移優先用 transform」的通用做法，**不是本 demo 的實測參數**，也不改動上方時序表或 `index.html`。
- 通則：transform 通常可避免位置-only 動畫的 layout 工作，但瀏覽器是否提升到合成層、是否完全不重繪，取決於實作與平台，**不保證零 paint**；不得把「left 一定重排、transform 一定不重排」當成效能結論。
- 本 sample 既有 #04 主要來源（`20-principles-ux-animation（私人參考，未隨附）`）與 approved HTML 完全不變。

## 可複用的部分

- 任何「容器到位、內容還在動」的進場:toast、下拉通知、modal 內容、列表頁首
- 公式:內容比容器晚到位、多走 5–8px,沉降起點與容器減速尾巴重疊;零件越多、delay 階梯越細(40/60ms)
- 對幀驗證:`index.html?t=880&pause=1` After 內容應仍在沉降、Before 已全停

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 11 項。主體停止後細節再延續短暫動作。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 11 項（約 41–45s）。影片示範：分享表主體與內容回穩。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
