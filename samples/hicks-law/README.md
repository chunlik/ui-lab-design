---
tags: [choice-reduction, grouping, prioritization]
source-reference: 19-expensive-app-rules-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 15(20-principles-ux-animation（私人參考，未隨附）,0:19.9–0:21.0)
frame-fps: 30
---

# Hick's Law — 優先顯示常用選項

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A flat list of many equally prominent choices can slow a routine decision.
- **Apply / Avoid:** Recipient pickers with genuine frequent choices; avoid hiding rare choices or inventing usage rankings.
- **Change:** Surface a small set of relevant common choices and retain a clear entry to the full set.
- **Preserve:** All recipients, privacy, search and actual selection state.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Common recipients are quickly reachable; every remaining recipient is still discoverable and selectable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

分享時先展示四位常用聯絡人，其他人仍可由完整聯絡人入口取得；避免把十六個同級選項一次攤開。

## 產品移植指引
分享對象、收件人、常用操作；保留完整選擇，依真實任務驗證，不把示意時序當成反應時間。

## 來源
19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），30fps，零起始 frame 1120–1210（約略章節窗口）。參數是教學重製估計，不是原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計
T=2400ms。Before 顯示 16 位同級聯絡人；After 顯示相同名單中的四位常用聯絡人及 All contacts（16）。兩側在 400–600ms 同步突出 Sam；600–1500ms 保持選中，1500–1800ms 同步重置。不是反應時間實驗，不展示虛構決策時間。完整名單入口是教學用靜態示意，正式產品必須實作點擊、搜尋、焦點與完整名單；建議名單以實際使用情況決定，不強制四位。

## 對幀
`?embed=1&t=<ms>&pause=1`：0, 400, 600, 800, 1000, 1500, 1700, 1800, 2400, 2401, 4800。驗證循環及第二輪 live，reduced motion 定格 1000ms。

## 版面
678×226 embed；兩面板各 310×190，stage top38/bottom4；244×136 視窗；窄版直排。

---

## Superseded (Legacy food choice demo)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發

- 事件:游標選擇(循環 demo,計時器活跳)
- 可中斷:否

### 時序表 (Legacy, T=1800ms)

demo 為 1800ms 循環。計時數字用 CSS @property 整數補間(0→480ms / 0→286ms)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 計時器(Before) | --n 整數 | 0 | 480ms | 540ms | linear | 200ms | 顯示 480ms 是示意計時 |
| 2 | 計時器(After) | --n 整數 | 0 | 286ms | 約 320ms | linear | 200ms | 顯示 286ms 是示意計時 |
| 3 | 游標(Before) | translate | 逐格跳 | 換 4 個按鈕 | ~480ms | steps | 200ms | 徘徊 |
| 4 | 游標(After) | translate | 中心 | Ramen | ~286ms | ease-out | 200ms | 直線命中 |
| 5 | Ramen(After) | 背景 | 白 | 深色選中 | 約 31ms | ease-out | 486ms | 命中態 |
| 6 | 全部 | 循環重置 | — | — | hold ~500ms | — | — | |

### 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒) (Legacy)

- f_0001–f_0006(0–0.2s):兩面板靜止,游標在中央
- f_0007–f_0021(0.23–0.7s):Before 游標逐格徘徊(hover 換位);After 直奔 Ramen;計時器跳動
- f_0022(0.73s):After 選中 Ramen(286ms 停錶);Before 繼續徘徊到 480ms
- f_0023+:hold;循環重置

### 移植對照 (Legacy)

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | @property --n 整數 + `counter(n) "ms"` 補間;游標 steps() 位移 |
| Motion (React) | 計時器用 `animate={{ n: 480 }}` onUpdate 寫入 |
| Reanimated | useSharedValue + withTiming(480) 驅動文字 |

### 可複用的部分 (Legacy)

- 菜單、設定頁、tab 數量決策
- 公式:一次 ≤7 個選項(再往上分組);高頻功能給大按鈕;低頻收進深層
- 對幀驗證:`index.html?t=700&pause=1` After 應已選中 Ramen、計時 286ms

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 10 項。原片列出 Hick's law；依必要選項分組與簡化，不任意移除功能。 原有 Demo 時序及實作僅適用於上述歷史版本；現行 Demo 已由本頁較上方的時序與設計取代。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
