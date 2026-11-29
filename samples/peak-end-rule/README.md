---
tags: [peak-end-rule, peak, end, success, payment, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 20 Peak-end rule (24.18–24.62s)
frame-fps: 30
---

# Peak-end rule — 峰終定律

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A weak completion screen leaves users uncertain about the result.
- **Apply / Avoid:** Real payment or task completion; avoid using celebratory UI for pending or failed transactions.
- **Change:** Present a clear completion cue with the actual result, key details and next action.
- **Preserve:** Transaction amount, recipient, error/pending states and accessible status.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Completion appears only after confirmation; displayed details match the transaction and next action works. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2200 ms. Observed animation durations (ms): 2200. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

相同付款內容：Before 左上角 Payment complete. / $240.00 to Sam Lee / Done 文字連結；After 綠色成功圓形、白勾、$240 sent、to Sam Lee、黑色 Done 按鈕依次出現。成功提示強化完成感。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**僅在真實付款或任務成功後播放完成提示，保留金額、對象與可操作的結束入口。
- **現行 Demo 時序：**T=2200ms；400–560 圓形 scale .72→1.142857、560–620 回穩；勾 500–600、金額 600–720、收款人 660–760、Done 720–840；1700–1900 reset。
- **產品驗收：**440ms 為整組進場，圓形本身 220ms；3px 徑向過衝以 42px 為基準。減少動態時保留完整資訊。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（空白 → 成功提示進場 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 2200ms 循環。來源影片以 30fps 抽幀（33ms 量化）。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.success-circle` | transform (scale) / opacity | 0.72 / 0 | 1.142857 / 1 | 160ms | `cubic-bezier(0, 0, 0.2, 1)` | 18.181818 → 25.454545 | 圓形彈入（峰值直徑 48px = 42 + 2×3px） |
| 2 | `.success-circle` | transform (scale) | 1.142857 | 1 | 60ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 25.454545 → 28.181818 | 回穩到 scale 1 |
| 3 | `.check` | opacity | 0 | 1 | 100ms | `cubic-bezier(0, 0, 0.2, 1)` | 22.727273 → 27.272727 | 白勾淡入 |
| 4 | `.amount` | opacity / transform (translateY) | 0 / 3px | 1 / 0 | 120ms | 同上 | 27.272727 → 32.727273 | 金額淡入 |
| 5 | `.recipient` | opacity | 0 | 1 | 100ms | 同上 | 30 → 34.545455 | 收款人淡入 |
| 6 | `.done` | opacity / transform (translateY) | 0 / 3px | 1 / 0 | 120ms | 同上 | 32.727273 → 38.181818 | Done 按鈕淡入 |
| 7 | 全部 | hold | — | — | 860ms | — | 38.181818 → 77.272727 | 完成 hold |
| 8 | 全部 | opacity / transform | After | Before | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.272727 → 86.363636 | 同步 reset |
| 9 | 全部 | hold | — | — | 300ms | — | 86.363636 → 100 | 初始 hold |

> 3px overshoot 定義為**半徑** 21→24px，直徑 42→48px，scale 48/42。用兩段 Bézier 做 spring-like 近似。

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、回穩 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）、reset `cubic-bezier(0.4, 0, 0.2, 1)`
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 440ms 進場（估計值）；來源 30fps 下只能確認發生在 24.18–24.62s 之間，無法反推精確曲線，故沿用參考檔曲線。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 24.10s，n0=723）

- `原始參考幀 f_0006.png（未隨附）`（24.30s）：After 進場中，綠色成功圓形彈入。
- `原始參考幀 f_0008.png（未隨附）`（24.37s）：白勾、金額、收款人依次出現。
- `原始參考幀 f_0012.png（未隨附）`（24.50s）：Done 按鈕出現，完成 hold。
- `原始參考幀 f_0013.png（未隨附）`–`原始參考幀 f_0024.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes successPop { 0%,18.182% { opacity:0; transform:scale(.72); tf:E } 25.455% { opacity:1; transform:scale(1.142857); tf:S } 28.182%,77.273% { opacity:1; transform:scale(1) } 77.273% { tf:S } 86.364%,100% { opacity:0; transform:scale(.72) } }` |
| Motion (React) | `animate={{ scale: [0.72, 1.142857, 1], opacity: [0,1,1] }} transition={{ duration: 0.22, times: [0,0.727273,1], ease: [cubicBezier(0,0,0.2,1), cubicBezier(0.4,0,0.2,1)] }}` |
| Reanimated | `scale.value = withSequence(withTiming(1.142857, { duration: 160, easing: Easing.bezier(0,0,0.2,1) }), withTiming(1, { duration: 60, easing: Easing.bezier(0.4,0,0.2,1) }))` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 成功頁、確認頁：用峰終定律強化完成感
- 公式：440ms 進場（scale .72→1.142857→1 + 白勾/金額/收款人/Done 依次淡入）+ 200ms reset
- 所有元素固定位置避免排版跳動

對幀驗證：`?t=0` 空白、`?t=480` 圓形部分可見、`?t=560` 峰值 48px、`?t=620` 回穩 42px、`?t=660` 金額淡入中、`?t=720` 金額完成、`?t=840` 全部完成、`?t=1200` After 停留、`?t=1700` 還原中、`?t=1900` 回到空白、`?t=2199` / `?t=2200` / `?t=2201` / `?t=4400` 循環邊界。

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 19 項。以明確的綠色勾號結束流程；不得偽造成功狀態。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 19 項（約 70–74s）。影片示範：訂單完成畫面。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
