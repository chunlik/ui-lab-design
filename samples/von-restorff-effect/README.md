---
tags: [von-restorff, isolation, pricing, emphasis, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 03 Von Restorff effect (3.20–3.77s)
frame-fps: 30
---

# Von Restorff effect — 孤立效應

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Important items disappear within a row of visually similar choices.
- **Apply / Avoid:** A legitimately recommended plan or priority item; avoid making every item prominent or using misleading recommendations.
- **Change:** Differentiate the single relevant item through proportion or restrained emphasis.
- **Preserve:** All plan details, prices, alternatives, selection and contrast.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** The intended item stands out; other choices remain readable, comparable and fully selectable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

三張等權重的方案卡中，Pro 卡以整片藍底、白字、放大與陰影被孤立出來，視線第一個落在它身上。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**以有限的視覺強調突出真正重要的選項；不透過外觀誤導價格或推薦。
- **現行 Demo 時序：**T=1600ms；400–620ms 移至 -4px／1.06，620–660 回穩 -2px／1.05；顏色 400–660 獨立 ease-out；1360–1600 reset。
- **產品驗收：**兩段 transform 與顏色各自曲線正確，不遮擋相鄰方案。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（等權重 → 強調 Pro → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化）；顏色與尺寸的實測見「逐幀觀察」，實作參數以參考檔的 260ms ease-out 為基準。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | `.plan.pro` | background / border-color / color | `#fff` / `#E3E1D6` / `#1C1C1C` | `#2E5BE0` / `#2E5BE0` / `#fff` | 260ms | `cubic-bezier(0, 0, 0.2, 1)` | 400ms | 整片藍底、白字 |
| 2 | `.plan.pro` | transform | none | `translateY(-4px) scale(1.06)` | 220ms | `cubic-bezier(0.2, 0.7, 0.3, 1)` | 400ms | 先過衝：translateY 越過終點 2px、scale 多 1% |
| 3 | `.plan.pro` | transform | `translateY(-4px) scale(1.06)` | `translateY(-2px) scale(1.05)` | 40ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 620ms | 回穩到 translateY −2px、scale 1.05 |
| 4 | `.plan.pro .btn` | color / border-color | `#1C1C1C` / `#DDD9CC` | `#2E5BE0` / `#fff` | 260ms | `cubic-bezier(0, 0, 0.2, 1)` | 400ms | 按鈕跟著反白 |
| 5 | 全部 | hold | — | — | 700ms | — | 660ms | After 停留 |
| 6 | 全部 | reset | — | — | 240ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 1360ms | 還原 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0, 0, 0.2, 1)`（ease-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)`
- 進場過衝：translateY 由 0 → −4px → −2px；**2px overshoot 指 translateY 在終點 −2px 前多走的 2px，不是卡片上緣的總位移**。上緣總位移還包含 scale 造成的放大（1.06 → 1.05），量測時不要把兩者相加成「2px」。
- scale 另外由 1.06 回穩到 1.05（多 1%）；不是 spring，而是兩段 keyframe。
- 參數來源：參考檔標示 260ms ease-out + 2px overshoot（估計值）；逐幀確認 3.40–3.57s 之間完成變色（約 170ms、5 幀），實作放慢到 260ms 以保留可讀性。
- Reset easing：260ms 還原的曲線掛在 85% keyframe（reset 起點）；100% 上的 timing function 不會生效。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 3.20s）

- `原始參考幀 f_0001.png（未隨附）`（3.20s）：三張白卡等權重，Pro 與 Basic / Team 同尺寸。
- `原始參考幀 f_0007.png（未隨附）`（3.40s）：Pro 卡呈淡紫藍（顏色過渡中），開始向上放大。
- `原始參考幀 f_0012.png（未隨附）`（3.57s）：實心 `#2E5BE0`、白字；卡片較 Before 約寬 5px、高 12px，底邊對齊（向上長）。
- `原始參考幀 f_0013.png（未隨附）`–`f_0018.png`：After 停留。
- 量測座標為影片 720×1280；放大約 1.05，與實作 `scale(1.05)` 對得上。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes`：0% `none` → 84.6% `translateY(-4px) scale(1.06)` → 100% `translateY(-2px) scale(1.05)`；0% / 84.6% 各自掛 easing |
| Motion (React) | transform 使用 `scale:[1,1.06,1.05]`、`y:[0,-4,-2]`，duration .26s、times [0,.846154,1]，兩段 easing 同時序表；backgroundColor 另用 .26s ease-out。 |
| Reanimated | `scale.value = withSequence(withTiming(1.06, { duration: 220, easing: Easing.bezier(0.2,0.7,0.3,1) }), withTiming(1.05, { duration: 40, easing: Easing.bezier(0.4,0,0.2,1) }))`；`translateY` 用同樣的 −4 → −2 兩段 |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 定價表、方案比較、推薦卡：只強調一個項目，其餘保持中性
- 公式：底色 + 白字 + 5% 放大 + 向上 2px + 陰影；260ms ease-out，尾端 2px 過衝就停，不做彈跳

對幀驗證：`?t=0` 等權重、`?t=500` 變色中、`?t=620` 過衝峰值（translateY −4px、scale 1.06）、`?t=660` 回穩（−2px / 1.05）、`?t=700` 變色完成、`?t=1360` 還原起點、`?t=1480` 還原中、`?t=1600` 回到等權重、`?t=1601` / `?t=3200` 循環邊界。

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 13 項。定價選單中突出一個方案；不得犧牲資訊清楚度或誤導選擇。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 13 項（約 48–52s）。影片示範：突出 Pro 定價方案。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
