---
tags: [frequency-of-use, animation-frequency, palette, habituation]
source-reference: clip-frequency-of-use (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 20(20-principles-ux-animation（私人參考，未隨附）,0:25.75–0:26.95)
frame-fps: 30
---

# Frequency of Use — 動畫是稅

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Repeated menu animations accumulate avoidable waiting.
- **Apply / Avoid:** Frequently opened palettes and shortcuts; avoid removing feedback that communicates essential state.
- **Change:** Make all options available as the container becomes usable rather than staging each row on every opening.
- **Preserve:** Five options in the demo, real product options, shortcuts, focus and open/close state.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Repeated openings expose all options promptly; nothing is clipped, skipped or blocked by staggered animation. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. V07: palette top 48px, padding 4px 8px; search height 20px, margin-bottom 3px, font-size 11px; item height/line-height 16px, font-size 11px. Original 1600ms cycle and five options remain. A 60ms target is advice, not a universal requirement.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一個指令面板每次打開:Before 每次都播一輪清單動畫(新鮮感變成拖延);After 直接出現。高頻操作的使用者要的是速度,不是表演。2026-11-22 重構:一個循環演出「開啟 1 → 收合 → 開啟 2」,兩次開啟都對比(原本只演一次開,「反覆」不可見);移除游標與 ↑↓ 巡覽按鈕(稀釋主題),新增 open 1 / open 2 計數章。

## 產品移植指引（先讀）

- **應移植的行為：**頻繁開啟的面板應直接可操作；保留必要定位與焦點提示，避免每次都逐項等待。
- **現行 Demo 時序：**T=1600ms；Before 0–128／800–928ms 容器淡入；After 0–48／768–816ms；Before 項目首次 112ms 進場，第二次為兩段 opacity 動畫（各項延遲相差 70ms）。
- **產品驗收：**重複開啟、關閉、快速再次開啟不閃爍、不漏項目；不移植 open 1/2 計數。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:面板開啟(循環 demo,1600ms = 兩次開啟)
- 可中斷:否

## 時序表

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 面板容器(Before) | opacity | 0→1(開啟1,5%)→0(收合 45%)→1(開啟2,50%)→0(94%) | 0→1(8%)→0(50%)→1(58%)→0(96%) | 快淡入 | linear | 0ms | 兩次開啟共用一個容器 |
| 2 | 面板容器(After) | opacity | 同上,開啟更快(3% / 48%) | 0→1(3%)→0(48%)→1(51%)→0(96%) | 48ms | linear | 0ms | 瞬間出現 |
| 3 | 清單項 ×5(Before) | opacity | 1→0→1 | — | 開啟 1:112ms；開啟 2:48ms hold、48ms 淡出、96ms 淡入 | ease | 0/70/140/210/280ms 與 800ms+同階梯 | 兩段動畫及各項 delay，見現行 CSS |
| 4 | 清單項(After) | — | 無動畫 | — | — | — | — | 隨容器同刻出現 |
| 5 | 計數章 open 1 ↔ open 2 | opacity 互換 | steps(1) | — | — | linear | 45% 交換 | 50% 交換 |

- 項目:New file / Open recent / Search docs / Settings / Toggle theme,左側彩色點
- 已移除:游標、↑↓ 巡覽按鈕、高亮下移——與「開啟頻率」主題無關,只製造噪音

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0009(0–0.3s):開啟 1——Before 項目依 70ms 階梯浮現;After 同刻全數在位
- f_0010–f_0018(0.3–0.6s):hold(用)
- f_0019–f_0021(0.63–0.7s):收合;計數章換成 open 2
- f_0022–f_0027(0.7–0.85s):開啟 2——Before 重播同一輪階梯(稅又繳一次);After 再次瞬間
- f_0028+:hold;94% 收合,循環重跑

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | Before:項目 `animation: itemIn 1600ms var(--ph) infinite, itemIn2 1600ms calc(800ms + var(--ph)) infinite`;?t 凍結 hook 需補第二個 delay 值(inline 以逗號清單覆寫) |
| Motion (React) | 開啟次數 >N 後把 `initial`/`animate` 條件關掉 |
| Reanimated | `openCount > N ? undefined : withDelay(i*70, ...)`;高頻時退場 |

## 可複用的部分

- 指令面板、下拉選單、側邊欄、每天開 N 次的任何表面
- 公式:開啟頻率 × 動畫時長 = 每天浪費的秒數;高頻表面動畫可考慮 ≤60ms 或直接拿掉（參考建議，非硬性規則；依實際操作及可用性驗證）
- 對幀驗證:`index.html?t=200&pause=1` 開啟 1——Before 階梯中段(前 4 項可見)、After 全數在位;`?t=1080&pause=1` 開啟 2——Before 的 Settings 淡出中、Toggle theme 仍在(個別錯開);`?t=832&pause=1` 對比幀——Before 還在淡入、After 已全數在位

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 18 項。頻繁使用的選單應減少等待，不需要每次逐項進場。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 18 項（約 67–70s）。影片示範：Editor 高頻選單。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
