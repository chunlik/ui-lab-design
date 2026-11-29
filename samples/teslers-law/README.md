---
tags: [teslers-law, smart-defaults, settings, form, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 05 Tesler's law (5.80–6.57s)
frame-fps: 30
---

# Tesler's law — 泰斯勒定律

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Users may perform configuration that the system can safely suggest.
- **Apply / Avoid:** Setup, registration and checkout with reliable defaults; avoid silently guessing sensitive preferences.
- **Change:** Prepopulate reviewable suggestions and allow correction before confirmation.
- **Preserve:** User choices, actual locale/settings, validation and consent.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Suggested values are visible, editable and never overwrite explicit choices unexpectedly. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

三個設定欄位由「Select...」自動預填成 New York (UTC−5)、English (US)、US dollar ($)，把不可避免的複雜度收進系統，使用者只看到結果。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**只自動預填可可靠推斷且可修改的設定，不覆寫使用者已選值。
- **現行 Demo 時序：**T=2000ms；400/480/560ms 起，每欄 150ms，1750–1950 同步 reset；舊值 standard、新值 ease-out。
- **產品驗收：**欄位可編輯、標籤可讀；不寫死展示時區、語言或貨幣。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（空白 → 逐欄預填 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 2000ms 循環。來源影片以 30fps 抽幀（33ms 量化）；逐欄完成時間見「逐幀觀察」，實作採參考檔的 150ms / 80ms stagger。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | setting 1 `.old` / `.chev` | opacity | 1 | 0 | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 400ms | 舊值退場 |
| 2 | setting 1 `.new` | opacity | 0 | 1 | 150ms | `cubic-bezier(0, 0, 0.2, 1)` | 400ms | 新值淡入，交叉處可見 ghosting |
| 3 | setting 1 `.check` | opacity / scale | 0 / .8 | 1 / 1 | 150ms | `cubic-bezier(0, 0, 0.2, 1)` | 400ms | 綠勾取代 chevron |
| 4 | setting 2 | 同上 | 同上 | 同上 | 150ms | 同上 | 480ms | |
| 5 | setting 3 | 同上 | 同上 | 同上 | 150ms | 同上 | 560ms | |
| 6 | 全部 | hold | — | — | 1040ms | — | 710ms | After 停留 |
| 7 | 全部 | reset | After | Before | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 1750ms | 三欄同一時間軸同步還原，1950ms 完成 |

> 進場 offset（400 / 480 / 560ms）寫在各自的 keyframe 百分比裡，不是用 `animation-delay`。`animation-delay` 會把整個循環（含 reset 與邊界）往後推，三欄就不會在同一時間還原。

## Easing / Spring 參數

- CSS：`cubic-bezier(0, 0, 0.2, 1)`（新值進場）、`cubic-bezier(0.4, 0, 0.2, 1)`（舊值退場 / 重置）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示每欄 150ms、stagger 80ms（估計值）。逐幀量到完成時間 6.13 / 6.20 / 6.33s，間隔約 70 / 130ms（33ms 量化），與 80ms stagger 的差異在 2 幀內。
- Reset easing：CSS 的 `animation-timing-function` 只影響從該 keyframe 開始的區段，所以 200ms 還原曲線掛在 87.5%（reset 起點），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 5.80s）

- `原始參考幀 f_0001.png（未隨附）`（5.80s）：三欄都是「Select...」，右側 chevron，無勾勾。
- `原始參考幀 f_0011.png（未隨附）`（6.13s）：第 1 欄完成，New York (UTC−5) + 綠勾。
- `原始參考幀 f_0013.png（未隨附）`（6.20s）：第 2 欄完成，English (US)。
- `原始參考幀 f_0017.png（未隨附）`（6.33s）：第 3 欄完成，US dollar ($)。
- `原始參考幀 f_0018.png（未隨附）`–`f_0024.png`：After 停留。
- 交叉淡化時可同時看到舊值與新值（ghosting）；完成後 chevron 完全被綠勾取代，不是兩者並存。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 每欄一組 keyframes：進場 20 / 24 / 28% 起、各 150ms；reset 全部 87.5% 起、97.5% 完成 |
| Motion (React) | 單次進場可簡化為 `animate={{ opacity: 1 }}`、`transition={{ duration: 0.15, delay: i * 0.08, ease: cubicBezier(0,0,0.2,1) }}`；**循環重置不能只用 delay**，要用同一條 timeline |
| Reanimated | 單次進場：`withDelay(i * 80, withTiming(1, { duration: 150, easing: Easing.bezier(0, 0, 0.2, 1) }))`；循環重置三欄同時在 1750ms 起跑 |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 設定頁、註冊表單、結帳流程：能推測的就先填好，讓使用者只確認或修改
- 公式：每欄 150ms、stagger 80ms；舊值淡出與新值淡入同時進行，完成時用綠勾給「已處理」的確定感

對幀驗證：`?t=0` 空白、`?t=475` 第 1 欄交叉中（第 2、3 欄未動）、`?t=550` 第 1 欄完成、第 2 欄中段、第 3 欄未動、`?t=630` 第 2 欄完成、`?t=710` 三欄完成、`?t=1000` 三欄完成、`?t=1750` 三欄同步 reset 起點、`?t=1850` reset 中段、`?t=1950` 回到 Before、`?t=2000` / `?t=2001` 循環邊界、`?t=4000` 第二輪起點。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
