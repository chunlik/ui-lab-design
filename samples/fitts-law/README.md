---
tags: [button, touch-target, positioning]
source-reference: 19-ux-animation-principles-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 13(20-principles-ux-animation（私人參考，未隨附）,0:17.9–0:18.95)
frame-fps: 30
---

# Fitts's Law — 播放按鈕的距離與尺寸

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Frequently used actions may be slow to reach because of target size or distance.
- **Apply / Avoid:** High-frequency controls with evidence of reachability problems; avoid treating demo cursor timing as measured human performance.
- **Change:** Make the relevant target easier to acquire through appropriate size or proximity.
- **Preserve:** Task semantics, adjacent controls, platform conventions and accessible operation.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Target is easier to reach without accidental neighboring activation; any performance claim requires real measurement. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

比較音樂播放器較遠的小播放目標與較近的大目標，游標從同一位置出發。

## 產品移植指引
高頻操作；考量尺寸、距離及可及性。示範時間不代表實測命中時間。 使用真實事件與狀態，展示循環/假資料不得照搬。

## 來源
19 UX & Animation Principles（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 frame 216–237（約略視窗）。現行參數為重製教學估計，非原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計
循環 2400ms；代表幀 1200ms。Before 游標400–1100ms，After 400–700ms；目標直徑18/36為縮小教學視窗的視覺尺寸，不是產品熱區規格。起點一致，終點到按鈕中心；1680–2040ms返回。

## 對幀
`?embed=1&t=<ms>&pause=1`：0, 400, 700, 900, 1100, 1200, 1680, 2040, 2400, 2401, 4800。正式整合前確認 reset、second cycle live、reduced motion。

## 版面
678×226 embed；兩面板各310×190，stage top38/bottom4；244×136近距視窗；窄版直排。

---

## Superseded (Legacy Demo: 抽象關閉按鈕)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發
- 事件:游標移動至目標(循環 demo)
- 可中斷:否

### 時序表 (Legacy, T=1500ms)
demo 為 1500ms 循環。移動時長取來源計時標籤(517ms / 330ms)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 游標(Before) | translate | (-80px, 56px)(面板內左下,原本停在面板外) | 小 ×(右上角) | 517ms | ease-out | 250ms | 長途 |
| 2 | 游標(After) | translate | (-60px, 50px) | 大 Close(中右) | 330ms | ease-out | 250ms | 近距 |
| 3 | 目標(Before/After) | 狀態 | 普通 | 反白/按下 | Before 約 15ms；After 約 4.5ms | linear | 765ms／580.5ms | 各自到達後高亮 |
| 4 | 計時標籤 | opacity | 0 | 1 | 135ms | linear | 765ms | 517ms / 330ms(mono) |

- 目標:Before = 16px ×(panel 右上);After = 110×40 Close pill(中右)

### 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒) (Legacy)
- f_0001–f_0008(0–0.25s):游標在左下待命
- f_0009–f_0030(0.27–1.0s):Before 長途飛行;After 早早抵達 Close
- f_0031(1.03s):各自命中;計時標籤浮現
- f_0032+:hold;循環重置

### 移植對照 (Legacy)
| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 游標位移動畫;目標到達態 `filter: invert(0.08)` / active 樣式 |
| Motion (React) | `animate={{ x: targetX, y: targetY }}` `transition={{ duration: 0.517 }}` |
| Reanimated | `withTiming` 依目標距離給不同時長 |

### 可複用的部分 (Legacy)
- 關閉鈕、主 CTA、行動裝置底部操作列的位置決策
- 公式:高頻動作 = 大目標 + 近距離;角落的 16px 圖示是高成本目標
- 對幀驗證:`index.html?t=900&pause=1` 兩個游標都應抵達目標、標籤浮現

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 8 項。原片強調目標尺寸與操作距離；不應把 Fitts 模型簡化成固定尺寸硬規則。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 8 項（約 30–33s）。影片示範：草稿送出按鈕大小與位置。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
