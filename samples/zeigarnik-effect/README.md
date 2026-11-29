---
tags: [zeigarnik, progress, checklist, onboarding, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 04 Zeigarnik effect (4.65–5.35s)
frame-fps: 30
---

# Zeigarnik effect — 蔡格尼克效應

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Incomplete work and remaining steps can be difficult to identify.
- **Apply / Avoid:** Onboarding and real task lists; avoid artificial completion pressure or invented progress.
- **Change:** Show completed and remaining tasks with an accurate count derived from state.
- **Preserve:** Task identities, completion rules, ability to resume and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Changing task state updates the count and indicators consistently; no task is marked complete prematurely. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2200 ms. Observed animation durations (ms): 2200. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

待辦清單逐項打勾：完成項轉灰、勾選圈填藍，計數器在第三項完成後出現「3 of 5」，用未完成感推動使用者把剩下兩項做完。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**由真實完成狀態驅動清單與進度，不為了動畫自動完成任務。
- **現行 Demo 時序：**T=2200ms；400/470/540ms 起，每項 160ms；700–880 計數淡入；1900–2050 同步還原。
- **產品驗收：**計數與真實完成項數一致，未完成項清晰；產品不定時重置任務。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（全部未完成 → 逐項完成 → 停留 → 清除）
- 可中斷：否

## 時序表

demo 為 2200ms 循環。來源影片以 30fps 抽幀（33ms 量化）；逐項完成時間見「逐幀觀察」，實作採參考檔的 160ms / 70ms stagger。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | item 1 `.cb` / `.tick` / 文字 | 背景 + 勾勾 + 文字色 | `#fff` / `#D5D2C8`、opacity 0 scale .4、`#1C1C1C` | `#285AC7`、opacity 1 scale 1、`#8C887B` | 160ms | `cubic-bezier(0, 0, 0.2, 1)` | 400ms | 完成項轉灰、無刪除線 |
| 2 | item 2 | 同上 | 同上 | 同上 | 160ms | 同上 | 470ms | |
| 3 | item 3 | 同上 | 同上 | 同上 | 160ms | 同上 | 540ms | |
| 4 | `.count` | opacity / translateY | 0 / 2px | 1 / 0 | 180ms | `cubic-bezier(0, 0, 0.2, 1)` | 700ms | 第三項完成後出現 |
| 5 | 全部 | hold | — | — | 1200ms | — | 700ms | After 停留（含計數器 700–880ms） |
| 6 | 全部 | reset（反向） | After | Before | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 1900ms | 三項與計數器同一時間軸同步退場 |
| 7 | 全部 | settle | — | — | 150ms | — | 2050ms | 回到 Before，2200ms 循環邊界前完成 |

> 進場 offset（400 / 470 / 540ms）寫在各自的 keyframe 百分比裡，不是用 `animation-delay`。`animation-delay` 會把整個循環（含 reset 與邊界）往後推，三項就不會在同一時間還原。

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）；reset `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示每項 160ms、stagger 70ms（估計值）。逐幀量到完成時間 4.92 / 5.02 / 5.15s，間隔約 100 / 130ms（33ms 量化）；70ms stagger 與觀測差異在 2 幀內，實作保留參考檔數值。
- Reset easing：CSS 的 `animation-timing-function` 只影響從該 keyframe 開始的區段，所以 150ms 還原曲線掛在 86.36%（reset 起點），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 4.65s）

- `原始參考幀 f_0001.png（未隨附）`（4.65s）：5 項全部未完成，計數器未出現。
- `原始參考幀 f_0009.png（未隨附）`（4.92s）：第 1 項完成（藍圈 + 白勾，文字轉灰）。
- `原始參考幀 f_0012.png（未隨附）`（5.02s）：第 2 項完成。
- `原始參考幀 f_0016.png（未隨附）`（5.15s）：第 3 項完成；「3 of 5」同時出現。
- `原始參考幀 f_0017.png（未隨附）`–`f_0022.png`：After 停留，後兩項保持未完成。
- 完成項只轉灰、不加刪除線；勾勾是白色 2px 折線，半秒內從 40% 放大到 100%。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 每列一組 keyframes：進場 18.18/21.36/24.55% 起、各 160ms；reset 全部 86.36% 起、93.18% 完成 |
| Motion (React) | 單次進場可簡化為 `animate={done ? "done" : "todo"}`、`transition={{ duration: 0.16, delay: i * 0.07, ease: cubicBezier(0,0,0.2,1) }}`；**循環重置不能只用 delay**，要用同一條 timeline（`useAnimate` 或 keyframes） |
| Reanimated | 單次進場：`withDelay(i * 70, withTiming(1, { duration: 160, easing: Easing.bezier(0, 0, 0.2, 1) }))`；循環重置用 `withTiming` 序列，三項同時在 1900ms 起跑 |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- onboarding checklist、專案進度、表單完成度：用「已完成 / 未完成」的對比制造推進感
- 公式：每項 160ms、stagger 70ms；完成後文字降一階灰、控制項填主色；計數器只在跨越門檻時出現

對幀驗證：`?t=0` 全未完成、`?t=450` 第一項進行中（第二、三項未動）、`?t=500` 第一項近完成、第二項中段、第三項未動、`?t=560` 第一項完成、`?t=700` 三項完成（計數器起點）、`?t=880` 計數器完成、`?t=900` After 停留、`?t=1900` 三項同步 reset 起點、`?t=1975` reset 中段、`?t=2050` 全部回到 Before、`?t=2200` / `?t=2201` 循環邊界、`?t=4400` 第二輪起點。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
