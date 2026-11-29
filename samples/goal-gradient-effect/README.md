---
tags: [goal-gradient-effect, goal-gradient, progress, loyalty, stamp, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 10 Goal-gradient effect (12.24–12.44s)
frame-fps: 30
---

# Goal-gradient effect — 目標梯度效應

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Remaining distance to a real goal may be unclear.
- **Apply / Avoid:** Loyalty cards or measurable milestones; avoid manufactured urgency or invented reward progress.
- **Change:** Show actual accumulated progress and the remaining amount to the stated goal.
- **Preserve:** Real counts, eligibility, reward terms and error states.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Progress and remaining amount derive from the same real data; reward is not shown as earned early. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

Coffee card：Before 只有宣傳文案「Buy 10, get 1 free」；After 初始已顯示 8 / 10 進度，第九格印章由空心彈入藍色咖啡杯，計數切換成 9 / 10，下方出現「1 more for a free coffee」。Before 與 After 初始不同是有意的：抽象宣傳 vs. 可視進度。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**顯示真實目標進度，只有實際取得印章才更新；提示由真實剩餘數量產生。
- **現行 Demo 時序：**T=1800ms；400–580ms scale .8→1.166667，580–640 回到 1、提示淡入；580 計數切換 9；1400–1600 reset。
- **產品驗收：**2px 徑向過衝以 24px 示範直徑為基準；不能預先增加點數。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（8/10 → 印章彈入 → 9/10 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；印章進場與計數切換見「逐幀觀察」，實作採參考檔的 240ms 進場 + 2px 徑向過衝。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.stamp-fill` | transform (scale) / opacity | 0.8 / 0 | 1.166667 / 1 | 180ms | `cubic-bezier(0, 0, 0.2, 1)` | 22.222222 → 32.222222 | 第九格印章彈入（峰值直徑 28px = 24 + 2×2px） |
| 2 | `.stamp-fill` | transform (scale) | 1.166667 | 1 | 60ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 32.222222 → 35.555556 | 回穩到 scale 1 |
| 3 | counter 8 → 9 | opacity（離散） | 0 / 1 | 1 / 0 | 即時 | `steps(1, end)` | 32.222222 | 兩個重疊 span 互切，不改寬 |
| 4 | `.hint` | opacity | 0 | 1 | 60ms | `cubic-bezier(0, 0, 0.2, 1)` | 32.222222 → 35.555556 | 「1 more for a free coffee」淡入 |
| 5 | 全部 | hold | — | — | 760ms | — | 35.555556 → 77.777778 | 9/10 停留 |
| 6 | `.stamp-fill` / `.hint` | scale 1→0.8 / opacity 1→0 | After | Before | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.777778 → 88.888889 | 還原 |
| 7 | counter 9 → 8 | opacity（離散） | 1 / 0 | 0 / 1 | 即時 | `steps(1, end)` | 88.888889 | 計數切回 8/10 |
| 8 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | 8/10 停留 |

> 2px overshoot 指**徑向**（半徑 12px → 14px）,不是 translateY 或 2px 直徑。參考檔稱 Spring；這裡採兩段可確定 keyframe 的 spring-like 近似，保證 240ms 與 2px peak，不冒稱作者 spring damping/stiffness/mass。

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、回穩 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）、reset `cubic-bezier(0.4, 0, 0.2, 1)`
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 240ms stamp + 2px 徑向過衝（估計值）；來源 30fps 下只能確認發生在 12.24–12.44s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（77.777778%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 12.10s，n0=363）

- `原始參考幀 f_0001.png（未隨附）`（12.10s）：Before。Coffee card，「Buy 10, get 1 free / Ask for a stamp at checkout」，無進度圖。
- `原始參考幀 f_0002.png（未隨附）`（12.13s）：After 初始，8 / 10，十格印章（5×2），前八枚藍底白杯，第九、第十淺灰虛線。
- `原始參考幀 f_0004.png（未隨附）`–`原始參考幀 f_0006.png（未隨附）`（12.23–12.30s）：第九格印章由空心彈入藍色咖啡杯，計數切換成 9 / 10。
- `原始參考幀 f_0007.png（未隨附）`–`原始參考幀 f_0042.png（未隨附）`（12.33–13.50s）：9/10 停留，第十格保持未完成。
- 第九格填色可覆蓋虛線；若透出邊框可用同步 opacity。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes stampPop { 0%,22.222% { transform:scale(.8); opacity:0; tf:E } 32.222% { transform:scale(1.166667); opacity:1; tf:S } 35.556% { transform:scale(1); opacity:1 } 77.778% { transform:scale(1); opacity:1; tf:S } 88.889%,100% { transform:scale(.8); opacity:0 } }`；counter 用 `steps(1,end)` 切 opacity |
| Motion (React) | `animate={{ scale: [0.8, 1.166667, 1], opacity: [0,1,1] }} transition={{ duration: 0.24, times: [0,0.75,1], ease: [cubicBezier(0,0,0.2,1), cubicBezier(0.4,0,0.2,1)] }}` |
| Reanimated | `scale.value = withSequence(withTiming(1.166667, { duration: 180, easing: Easing.bezier(0,0,0.2,1) }), withTiming(1, { duration: 60, easing: Easing.bezier(0.4,0,0.2,1) }))` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 忠誠度卡片、進度條、任務清單：把抽象宣傳變成可視進度，利用目標梯度效應
- 公式：240ms 彈入（scale .8 → 1.166667 → 1）+ 2px 徑向過衝；counter 用 `steps(1,end)` 離散切換
- 印章最大 28px，gap 8px，不會撞到其他印章；字串互斥顯示

對幀驗證：`?t=0` 8/10、`?t=490` 彈入中、`?t=579` counter 切換前 8、`?t=581` 切換後 9、`?t=580` 峰值 scale 1.166667（直徑 28px）、`?t=640` 回穩、`?t=1000` 9/10 停留、`?t=1400` 還原中、`?t=1601` 回到 8/10、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
