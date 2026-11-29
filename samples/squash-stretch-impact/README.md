---
tags: [squash-stretch, impact, drop, weight, dock, tabs, scale]
source-reference: 19-ux-animation-principles-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 1(20-principles-ux-animation（私人參考，未隨附）,0:00–0:02)
frame-fps: 15
---

# Squash & Stretch — 分段選擇器的彈性形變

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A rigid moving selection indicator can feel detached from the direction of travel.
- **Apply / Avoid:** Segmented controls with a moving indicator; avoid delaying actual selection or stretching text.
- **Change:** Deform only the indicator along its path, briefly compress on arrival and settle back to its normal shape.
- **Preserve:** Selected value, labels, hit areas and tab order.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Selection updates immediately; the indicator reaches the selected segment and recovers its normal size; text does not scale. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

比較固定寬度移動與拉伸、抵達時壓縮、反向過衝及回穩；文字維持原尺寸。

## 產品移植指引
分段選擇器、滑動選中指示器；不要延遲真實選取。 使用真實事件與狀態，展示循環/假資料不得照搬。

## 來源
19 UX & Animation Principles（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 frame 94–129（約略視窗）。現行參數為重製教學估計，非原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計

教學放大版，非原片逐幀量測，亦非正式產品預設參數。循環 2400ms；代表幀 1100ms。指示器基本尺寸 52×26px，文字為獨立元素，不變形。兩側在 400ms 同時起動、1000ms 完全停止；1680ms 同步返回、2280ms 完成。Before 等速、無形變。After 使用分段 CSS keyframes（非物理 spring solver）。

| 時間(ms) | X(px) | scaleX | scaleY | 狀態 |
|---:|---:|---:|---:|---|
| 0 | 0 | 1 | 1 | 原尺寸 |
| 400 | 0 | 1 | 1 | 原尺寸 |
| 550 | 62 | 1.7 | 0.7 | 拉伸 |
| 730 | 170 | 0.76 | 1.14 | 壓縮及過衝 |
| 850 | 157 | 1.12 | 0.91 | 回彈 |
| 940 | 167 | 0.94 | 1.04 | 回彈 |
| 1000 | 165 | 1 | 1 | 原尺寸 |
| 1680 | 165 | 1 | 1 | 原尺寸 |
| 1830 | 103 | 1.7 | 0.7 | 拉伸 |
| 2010 | -5 | 0.76 | 1.14 | 壓縮及過衝 |
| 2130 | 8 | 1.12 | 0.91 | 回彈 |
| 2220 | -2 | 0.94 | 1.04 | 回彈 |
| 2280 | 0 | 1 | 1 | 原尺寸 |
| 2400 | 0 | 1 | 1 | 原尺寸 |

相鄰變形段使用 cubic-bezier(.25,.1,.25,1)。數值兩側在1000/2280ms同步切換（展示用）；正式產品資料與選取狀態應由事件立即更新，勿等待視覺動畫。產品建議縮短至約 200–350ms，降低形變與過衝幅度並按情境調整。

## 對幀
`?embed=1&t=<ms>&pause=1`：依 registry.checkTimes。重點 550/730/850/940/1000 及反向 1830/2010/2130/2220/2280；驗證雙向、文字不變形、循環邊界、第二輪 live。

## 版面
678×226 embed；兩面板各310×190，stage top38/bottom4；244×136近距視窗；窄版直排。

---

## Superseded (Legacy Demo: Dock 圖示落下撞擊)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發
- 事件:自動循環,無互動
- 可中斷:否(循環動畫)

### 時序表 (Legacy, T=2000ms)
來源循環 ≈1.25s + 靜止 hold。demo 整合成 2000ms 單循環,兩面板共用同一條位移時間線,只差撞擊後有無形變。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | icon(兩面板相同) | translateY | 0 | -70px | 240ms | ease-out | 500ms | 從 dock 彈起(來源的循環重置動作) |
| 2 | icon | translateY | -70px | 0 | 260ms | ease-in | 800ms | 740–800ms 頂點停留；800–1060ms 落下 |
| 3 | icon(After) | scale | (1,1) | (1.38, 0.55) | 120ms | ease-out | 1060ms | 撞擊壓扁,origin bottom |
| 4 | icon(After) | scale | (1.38,0.55) | (1,1) | 320ms | 分段 CSS 緩動（非物理 spring） | 1180ms | 先過衝到 (0.93, 1.10) 再回正 |
| 5 | icon(Before) | scale | (1,1) | (1,1) | — | — | — | 剛體,全程不形變 |

- spring 近似移植參數:damping ≈ 12,stiffness ≈ 220,mass 1(估計:回彈恰一次過衝後收斂)
- 壓扁讀數來源:f_0012–f_0013 正面對比(52px 正方 → 約 72×29)

### 逐幀觀察(原始參考幀（未隨附） @15fps,幀 n = (n-1)/15 秒) (Legacy)
- f_0003–f_0006(0.13–0.33s):icon 從槽位升起(循環重置)
- f_0010(0.60s):半空,兩面板等高
- f_0012(0.73s):落地。After 立即壓扁,白圈變橢圓;Before 保持正方
- f_0012–f_0013(0.73–0.80s):After 壓扁峰值(持續 ~100ms)
- f_0014(0.87s):After 回彈中(比峰值高、仍略寬)
- f_0016+(1.00s+):兩面板完全一致靜止

### 移植對照 (Legacy)
| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `transform-origin: bottom`;落下到位後 keyframe `scale(1.38, 0.55)` → 過衝 `scale(0.93, 1.10)` → `scale(1,1)` |
| Motion (React) | `animate={{ scaleX:[1,1.38,0.93,1], scaleY:[1,0.55,1.10,1] }}` `times:[0,0.3,0.7,1]` |
| Reanimated | `withSequence(withTiming({x:1.38,y:0.55},{duration:120}), withSpring({x:1,y:1},{damping:12,stiffness:220}))` |

### 可複用的部分 (Legacy)
- 任何「落到定位」的瞬間:通知落在 top bar、拖拽卡片回格、加購商品飛進購物車 icon
- 公式:撞擊瞬間沿運動軸壓到 0.6–0.7、垂直軸脹到 1.3,峰值停留 ~100ms,spring 一次過衝回正
- 形變只發生在主角;dock 與鄰居完全不動
- 對幀驗證:`index.html?t=1100&pause=1` 應呈現壓扁峰值

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 4 項。原片以步數時間範圍切換展示數值/選取元件的柔性形變；與本 Demo 的碰撞形變情境不同。 原有 Demo 時序及實作僅適用於上述歷史版本；現行 Demo 已由本頁較上方的時序與設計取代。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 4 項（約 16–20s）。影片示範：照片愛心的壓縮拉伸。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
