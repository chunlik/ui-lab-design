---
tags: [paradox-of-active-user, active-user, onboarding, tooltip, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 17 Paradox of the active user (20.52–20.77s)
frame-fps: 30
---

# Paradox of the active user — 主動使用者悖論

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A blocking tutorial can prevent a user from beginning their task.
- **Apply / Avoid:** Onboarding where learning can occur in context; avoid hiding mandatory safety or setup instructions.
- **Change:** Replace unnecessary blocking guidance with a contextual hint near the relevant action.
- **Preserve:** Main task, necessary instructions, skip/reopen behavior and focus.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** User can perform the task immediately and retrieve guidance; required steps are still explained. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

Before 用灰色遮罩阻擋操作，顯示 Quick tour / Step 1 of 5 / Next；After 不阻塞操作，在 + 左側顯示黑色提示「Tap + to add a task」。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**讓使用者先操作，於控制項附近提供可略過的簡短提示；保留必要安全確認。
- **現行 Demo 時序：**T=1800ms；400–620ms 提示 opacity 0→1／x -4→0，620–1400 停留，1400–1600 reset。
- **產品驗收：**提示不遮住新增按鈕，能關閉且不搶焦點；不複製假遮罩或展示循環。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（無提示 → 提示進場 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.tip` | opacity / transform (translateX) | 0 / -4px | 1 / 0 | 220ms | `cubic-bezier(0, 0, 0.2, 1)` | 22.222222 → 34.444444 | 提示進場 |
| 2 | 全部 | hold | — | — | 780ms | — | 34.444444 → 77.777778 | After 停留 |
| 3 | `.tip` | opacity / transform (translateX) | 1 / 0 | 0 / -4px | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.777778 → 88.888889 | 還原 |
| 4 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、還原 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 220ms（估計值）；來源 30fps 下只能確認發生在 20.52–20.77s 之間，無法反推精確曲線，故沿用參考檔曲線。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 20.33s，n0=610）

- `原始參考幀 f_0006.png（未隨附）`（20.50s）：Before。Today / Sunday, Nov 16 / No tasks yet，灰色遮罩上有 Quick tour、Step 1 of 5、Next。
- `原始參考幀 f_0009.png（未隨附）`（20.60s）：After 無提示，+ 靜止。
- `原始參考幀 f_0015.png（未隨附）`（20.80s）：提示進場中。
- `原始參考幀 f_0016.png（未隨附）`–`原始參考幀 f_0055.png（未隨附）`：After 停留，提示完整。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes tipIn { 0%,22.222% { opacity:0; transform:translateX(-4px); tf:E } 34.444% { opacity:1; transform:translateX(0) } 77.778% { opacity:1; transform:translateX(0); tf:S } 88.889%,100% { opacity:0; transform:translateX(-4px) } }` |
| Motion (React) | `animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22, ease: cubicBezier(0,0,0.2,1) }}` |
| Reanimated | `withTiming(1, { duration: 220, easing: Easing.bezier(0, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- Onboarding、提示、空狀態：不阻塞操作，用非侵入式提示引導
- 公式：220ms ease-out 進場（opacity 0→1 + translateX -4→0px）+ 200ms ease-in-out 還原

對幀驗證：`?t=0` 無提示、`?t=510` 提示進場中、`?t=620` 提示完成、`?t=1000` After 停留、`?t=1500` 還原中、`?t=1600` 回到無提示、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
