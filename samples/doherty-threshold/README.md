---
tags: [search, loading, response-time, gallery]
source-reference: 19-ux-animation-principles-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 17(20-principles-ux-animation（私人參考，未隨附）,0:22.0–0:23.35)
frame-fps: 30
---

# Doherty Threshold — 搜尋時快速提供真實回饋

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A search interface can appear unresponsive while waiting for fresh results.
- **Apply / Avoid:** Requests with genuine cached results or meaningful loading state; avoid pretending work is complete.
- **Change:** Show available cached content immediately with an updating indication, then replace it with the actual response.
- **Preserve:** Request identity, freshness, error state and result integrity.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Cached data is real and marked appropriately; stale responses cannot overwrite newer ones; empty and error paths work. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2600 ms. Observed animation durations (ms): 2600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一個搜尋請求在1200ms完成；After 先顯示確實存在的快取結果，並標示更新中。

## 產品移植指引
搜尋、列表載入；沒有快取時使用真實進度或 skeleton，不提前宣告成功。 使用真實事件與狀態，展示循環/假資料不得照搬。

## 來源
19 UX & Animation Principles（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 frame 160–189（約略視窗）。現行參數為重製教學估計，非原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計
循環 2600ms；代表幀 700ms。模擬資料：t=0 發出請求，150ms After 取得已快取的相同四項，1200ms 雙側完成更新，2081ms 重置。不得當作真實網路速度或實測門檻。

## 對幀
`?embed=1&t=<ms>&pause=1`：0, 150, 400, 700, 1200, 1500, 2081, 2600, 2601, 5200。正式整合前確認 reset、second cycle live、reduced motion。

## 版面
678×226 embed；兩面板各310×190，stage top38/bottom4；244×136近距視窗；窄版直排。

---

## Superseded (Legacy Demo: 儲存按鈕等待)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發
- 事件:點擊 Save(循環 demo)
- 可中斷:否

### 時序表 (Legacy, T=1600ms)
demo 為 1600ms 循環;計時器顯示 0→2,000ms 活跳(CSS @property 整數補間),過 400ms 轉紅。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 計時器(Before) | --n | 0 | 2,000ms | 約 1187ms | linear | 133ms | 示意時間壓縮；不是實際請求耗時 |
| 2 | 進度條(Before) | width | 0 | 55% | 約 1467ms | linear | 133ms | 至循環尾 55%；真實產品需真實進度 |
| 3 | 按鈕(Before) | 內容 | spinner 圈 | 不變 | — | — | — | 一直轉 |
| 4 | 按鈕(After) | 內容 | Save | ✓ Saved | 離散切換 | ease-out | 233.6ms | 即刻完成 |
| 5 | 計時器(After) | --n | 0 | 100ms | 100ms | linear | 133ms | 停在 100ms |
| 6 | 全部 | 循環重置 | — | — | hold ~350ms | — | — | |

### 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒) (Legacy)
- f_0001–f_0004(0–0.13s):點擊,計時開跑
- f_0005–f_0020(0.17–0.67s):After 已「✓ Saved」停在 100ms;Before spinner 繼續轉,計時破 400 轉紅
- f_0021–f_0043(0.7–1.43s):Before 進度條爬到 55%、計時 1,183ms;hold
- f_0044+:重置

### 移植對照 (Legacy)
| 框架 | 關鍵寫法 |
|------|----------|
| CSS | @property --n 整數補間 + `counter(n) "ms"`;>400ms 換 class 變紅 |
| Motion (React) | 計時 rAF 驅動;>400ms 切換狀態樣式 |
| Reanimated | useSharedValue + withTiming(2000) + addListener 判紅 |

### 可複用的部分 (Legacy)
- 儲存、送出、刪除、載入下一頁——一切「等系統」的瞬間
- 公式:樂觀 UI(先說 Done,背後再補)<400ms;真要久等就給進度+預估時間
- 對幀驗證:`index.html?t=700&pause=1` Before 應紅字 500ms+、After 已 Saved

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 6 項。相簿搜尋/結果的快速顯示；400ms 是來源經驗法則，不是延後真實結果的目標。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 6 項（約 23–26s）。影片示範：搜尋結果回應速度。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
