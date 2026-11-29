---
tags: [snappy-timing, duration, tooltip, 300ms]
source-reference: clip-snappy-timing (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 9(20-principles-ux-animation（私人參考，未隨附）,0:11.6–0:13.0)
frame-fps: 30
---

# Timing — 時長就是手感

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A slowly appearing small hint adds avoidable waiting.
- **Apply / Avoid:** Small tooltips, menus and notification bubbles; avoid applying the same duration to large transitions or mandatory reading time.
- **Change:** Shorten the entry animation while maintaining a clear final state and responsive dismissal.
- **Preserve:** Actual trigger, hint text, focus and existing timeout semantics.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Hint becomes legible promptly; repeated triggers do not stack delays or leave stale hints. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1500. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一個 tooltip:500ms 淡入顯得鈍、黏滯;150ms 快進快出顯得俐落。時長不是細節,是手感本身。

## 產品移植指引（先讀）

- **應移植的行為：**小型提示採快速、可中斷的進出場，保留真實觸發。
- **現行 Demo 時序：**T=1500ms；約 250ms 同時起跑，After 400ms 完成、Before 750ms 完成；1250–1400 收合。
- **產品驗收：**提示可取消，焦點與觸控不受動畫阻礙。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:點擊鈴鐺(循環 demo)
- 可中斷:否

## 時序表

demo 為 1500ms 循環。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | tooltip(Before) | opacity + translateY | 0 / +8px | 1 / 0 | **500ms** | ease-out | 250ms | 鈍 |
| 2 | tooltip(After) | opacity + translateY | 0 / +8px | 1 / 0 | **150ms** | ease-out | 250ms | 俐落 |
| 3 | 計時標籤 | opacity | 0 | 1 | 150ms | CSS 預設 ease | 250ms | 左 500ms / 右 150ms(mono) |
| 4 | tooltip 收合 | opacity + translateY | 1 / 0 | 0 / +8px | 150ms | CSS 預設 ease | 1250ms | 循環尾 |

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0007(0–0.23s):靜止,只有鈴鐺與游標
- f_0008–f_0023(0.27–0.77s):tooltip 進場——After 已全黑,Before 還在半透明灰
- f_0024–f_0040:hold;兩個計時標籤都在
- f_0041+:收合,循環

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `transition: opacity 150ms, transform 150ms`(上限 300ms) |
| Motion (React) | `transition={{ duration: 0.15 }}` |
| Reanimated | `withTiming(1,{duration:150})` |

## 可複用的部分

- tooltip、popover、dropdown、小面積回饋一律 ≤300ms;越大面積可越長(但不能超過 500ms)
- 公式:進場 ease-out 150–200ms、收合 ease-in 100–150ms
- 對幀驗證:`index.html?t=400&pause=1` After 應已完成、Before 應仍在半途

> 補充來源（非本 Demo 參數）：3 Animation Rules（私人參考：three-animation-rules-reference，未隨附） Rule 2 約 7.4–9.7s，示範 400ms vs 180ms，建議小型 UI 動效多數在 300ms 內。The Perfect Dropdown（私人參考：perfect-dropdown-reference，未隨附） Rule 5 約 41.5–53s，比較 50/150/500ms，150ms 為該例的建議值。這些是來源的經驗法則，不是所有轉場的硬性上限。原 #08 的 500/150ms 示範與既有時序不變。

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 14 項。原片比較慢與快的選單轉場，建議小型 UI 動效低於 300ms；並非所有動畫的上限。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 14 項（約 52–55s）。影片示範：篩選介面時長比較。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
