---
tags: [exaggerated-feedback, shake, error, login]
source-reference: clip-exaggerated-feedback (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 10(20-principles-ux-animation（私人參考，未隨附）,0:13.0–0:14.6)
frame-fps: 30
---

# Exaggeration — 推過頭,才會被看見

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** An important validation failure can be missed if its cue is too subtle.
- **Apply / Avoid:** Correctable form errors; avoid shaking routine status messages or relying on color or motion alone.
- **Change:** Combine a clear field error with a brief, restrained emphasis such as a shake when appropriate.
- **Preserve:** Input value, error text, validation, focus and contrast.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Error remains readable after motion ends; non-motion feedback works with reduced motion; correction clears the error. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

登入失敗:Before 輕微抖一下(±2px),眼睛幾乎錯過;After 邊框轉紅 + 大幅搖晃(±7px、多段衰減),錯誤不用讀文字就成立。誇張=超過「真實比例」,不是超過品味。

## 產品移植指引（先讀）

- **應移植的行為：**用文字及適度視覺回饋表達錯誤，不依賴顏色或搖晃單獨傳達。
- **現行 Demo 時序：**T=1600ms；約 432ms 起搖晃，Before 到 720ms（288ms），After 到 992ms（560ms）；紅框在 26.9–27% 快速切換。
- **產品驗收：**保留輸入與修正提示；減少動態時可取消搖晃。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:點擊 Log in(循環 demo,游標呈現)
- 可中斷:否

## 時序表

demo 為 1600ms 循環。點擊 ~433ms(208/480px... 依 30fps 讀數 f_0007 ≈ 0.2s+游標進場段)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 游標 | translate | (150px, 100px) | 按鈕中心 | 250ms | ease-out | 100ms | 進場 |
| 2 | 密碼欄框(Before) | border-color | 黑 | 黑 | — | — | — | 不變色 |
| 3 | 密碼欄(After) | border-color | 黑 | 紅 #C4453A | 約 1.6ms | CSS 預設 ease | 430.4ms | 立刻變色 |
| 4 | 密碼欄(Before) | translateX | 0 | ±2px ×1.5 週 → 0 | 288ms | CSS 預設 ease | 432ms | subtle |
| 5 | 密碼欄(After) | translateX | 0 | -7,7,-5,5,-2 → 0 | 560ms | CSS 預設 ease | 432ms | exaggerated、衰減搖晃 |
| 6 | 錯誤文字 | opacity + translateY | 0 / 4px | 1 / 0 | 200ms | ease-out | 500ms | 兩面板皆有 |

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0008(0–0.27s):游標進場
- f_0009–f_0012(0.30–0.40s):點擊;After 邊框轉紅並大幅搖晃,Before 只有輕微位移
- f_0013–f_0025(0.43–0.83s):搖晃衰減結束;錯誤文字已浮現
- f_0026+:hold;循環尾重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes shake { 20%{translateX(-7px)} 40%{7px} 60%{-5px} 80%{5px} }` 560ms + border-color 轉紅 |
| Motion (React) | `animate={{ x:[0,-7,7,-5,5,-2,0] }}` `transition={{duration:0.56}}` |
| Reanimated | `withSequence(withTiming(-7), withTiming(7), ... withTiming(0))` |

## 補充來源註記（Transition/Hacks 合輯，2026-11）

- 另一份來源 `niche-animation-hacks-reference（私人參考，未隨附）`（30fps、1080×1920、1453 frames）在 n=216–310 示範錯誤時的搖晃（shake），x 序列約 `[0,-10,10,-6,6,-3,0]`、duration ≈ .36s。此為**來源示例**，不是本 demo 目前的參數（本 demo 為 ±7px、560ms），也不改動上方時序表或 `index.html`。
- 無障礙要求不變：錯誤仍須有可讀文字，且 reduced motion 下取消搖晃；不得只靠顏色或位移傳達錯誤。
- 本 sample 既有 #09 主要來源（`20-principles-ux-animation（私人參考，未隨附）`）與 approved HTML 完全不變。

## 可複用的部分

- 表單錯誤、刪除確認、危險操作被擋下的瞬間
- 公式:色變(120ms)+ 位移衰減搖晃(450ms、幅度 5–8px)+ 錯誤文字延 50ms 浮現;三件事同時發生才有「被擋下」的力道
- 對幀驗證:`index.html?t=560&pause=1` After 應在搖晃中、邊框紅

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 1 項。錯誤密碼時強化整個鎖定畫面的搖晃。保留錯誤文字及可及性，不要求所有錯誤都劇烈搖晃。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 1 項（約 5–9s）。影片示範：Checkout 錯誤回饋。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
