---
tags: [occams-razor, occam, simplification, landing, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 14 Occam's razor (17.20–17.51s)
frame-fps: 30
---

# Occam's razor — 奧卡姆剃刀原則

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Extra claims, badges and actions can obscure the primary task.
- **Apply / Avoid:** Crowded landing or entry pages; avoid removing information needed for informed decisions.
- **Change:** Remove redundant decoration or competing content only where the same purpose can be served more simply.
- **Preserve:** Essential disclosures, meaningful copy, functionality and secondary access.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Primary task is clearer; no necessary information or feature is lost. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

Landing page 先淡出 Badge / Benefits / Secondary CTA / Social proof 四個裝飾元素,再把標題與主 CTA 往中央移動,留下黑色標題、副標與深色 Get started。Before 的紫色漸層以近似紫色重現;真實產品不要移除法律/安全/必要資訊。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**在能完成相同任務的前提下簡化介面；必要資訊、法律條款與安全提示不可任意移除。
- **現行 Demo 時序：**T=1600ms；400–480 裝飾淡出、480–660 核心移動、660–1200 停留 540ms、1200–1320 歸位、1320–1400 裝飾淡入。
- **產品驗收：**核心按鈕置中且文字完整，必要操作及資訊保留。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（完整頁 → 簡化 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化）；簡化時間見「逐幀觀察」，實作採參考檔的 260ms。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.decor` (badge/benefits/secondary/proof) | opacity | 1 | 0 | 80ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 25 → 30 | 裝飾淡出 |
| 2 | `.headline` | transform (translateY) / color | 0 / `#7941B6` | 6px / `#1C1C1C` | 180ms | 同上 | 30 → 41.25 | 標題下移、變黑 |
| 3 | `.subtitle` | transform (translateY) | 0 | 6px | 180ms | 同上 | 30 → 41.25 | 副標下移 |
| 4 | `.primary` | transform (translateX) / background | 0 / `#7941B6` | 67px / `#17151C` | 180ms | 同上 | 30 → 41.25 | CTA 往中央移動、變深 |
| 5 | 全部 | hold | — | — | 540ms | — | 41.25 → 75 | After 停留 |
| 6 | `.headline` / `.subtitle` / `.primary` | transform/color/background | After | Before | 120ms | 同上 | 75 → 82.5 | 核心歸位 |
| 7 | `.decor` | opacity | 0 | 1 | 80ms | 同上 | 82.5 → 87.5 | 裝飾淡入 |
| 8 | 全部 | hold | — | — | 200ms | — | 87.5 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（簡化與還原皆用 Standard / Ease-in-out）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 260ms 簡化（估計值）；來源 30fps 下只能確認發生在 17.20–17.51s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（75%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 17.10s，n0=513）

- `原始參考幀 f_0004.png（未隨附）`（17.20s）：Before。Badge、Benefits、Secondary CTA、Social proof 全部可見。
- `原始參考幀 f_0009.png（未隨附）`（17.37s）：裝飾淡出，核心開始移動。
- `原始參考幀 f_0026.png（未隨附）`（17.93s）：After 完成，僅標題、副標、深色 Get started。
- `原始參考幀 f_0027.png（未隨附）`–`原始參考幀 f_0029.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes removeDecor { 0%,25% { opacity:1; tf:S } 30% { opacity:0 } 82.5% { opacity:0; tf:S } 87.5%,100% { opacity:1 } }` |
| Motion (React) | `animate={{ opacity: 0 }} transition={{ duration: 0.08, ease: cubicBezier(0.4,0,0.2,1) }}`（單次進場；循環 reset 另給 0.2s） |
| Reanimated | `withTiming(0, { duration: 80, easing: Easing.bezier(0.4, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- Landing page、行銷頁：先淡出裝飾再移動核心，避免文字相互遮擋
- 公式：80ms 淡出裝飾 + 180ms 移動核心 + 反向分段 reset
- 真實產品不要移除法律/安全/必要資訊

對幀驗證：`?t=0` 完整頁、`?t=440` 裝飾淡出中、`?t=480` 裝飾完成、`?t=530` 核心移動中、`?t=660` After 完成、`?t=900` After 停留、`?t=1260` 還原中、`?t=1360` 裝飾淡入中、`?t=1400` 回到完整、`?t=1599` / `?t=1600` / `?t=1601` / `?t=3200` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
