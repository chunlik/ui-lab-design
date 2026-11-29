---
tags: [cognitive-load, cognitive, load, chart, labels, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 18 Cognitive load (22.27–22.60s)
frame-fps: 30
---

# Cognitive load — 認知負荷

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** A separate legend requires repeated matching to chart lines.
- **Apply / Avoid:** Charts with enough room for direct labels; avoid overlapping endpoints or removing necessary legend information.
- **Change:** Label curves near their actual endpoints when it improves identification.
- **Preserve:** Data, series identity, units, accessibility and scale.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Labels match the correct series, remain readable and do not overlap; underlying data is unchanged. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

相同三條折線（Web 藍、iOS 黑、Android 灰）；Before 圖例在底部，After 標籤直接標在曲線末端。保持所有資料、線段、顏色、端點不動。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**將圖例移近資料本身，保留真實資料、顏色映射及可存取標籤。
- **現行 Demo 時序：**T=1800ms；400–550 圖例淡出、550–700 端點標籤淡入、700–1400 停留 700ms；1400–1500 端點淡出、1500–1600 圖例淡入。
- **產品驗收：**折線 path 前後不變；標籤不重疊且可讀，必要時保留圖例。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（底部圖例 → 圖例淡出 → 端點標籤淡入 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.legend` | opacity | 1 | 0 | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 22.222222 → 30.555556 | 底部圖例淡出 |
| 2 | `.direct` | opacity | 0 | 1 | 150ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 30.555556 → 38.888889 | 端點標籤淡入 |
| 3 | 全部 | hold | — | — | 700ms | — | 38.888889 → 77.777778 | 直接標示完整 |
| 4 | `.direct` | opacity | 1 | 0 | 100ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.777778 → 83.333333 | 端點淡出 |
| 5 | `.legend` | opacity | 0 | 1 | 100ms | 同上 | 83.333333 → 88.888889 | 圖例淡入 |
| 6 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | 初始 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 300ms（估計值）；來源 30fps 下只能確認發生在 22.27–22.60s 之間，無法反推精確曲線，故沿用參考檔曲線。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 22.17s，n0=665）

- `原始參考幀 f_0004.png（未隨附）`（22.27s）：Before。底部圖例 Web/iOS/Android。
- `原始參考幀 f_0009.png（未隨附）`（22.47s）：圖例淡出中。
- `原始參考幀 f_0013.png（未隨附）`（22.60s）：After。端點標籤 Web/iOS/Android 直接標在曲線末端。
- `原始參考幀 f_0014.png（未隨附）`–`原始參考幀 f_0032.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes legendOut { 0%,22.222% { opacity:1; tf:S } 30.556% { opacity:0 } 83.333% { opacity:0; tf:S } 88.889%,100% { opacity:1 } }` |
| Motion (React) | `animate={{ opacity: 0 }} transition={{ duration: 0.15, ease: cubicBezier(0.4,0,0.2,1) }}` |
| Reanimated | `withTiming(0, { duration: 150, easing: Easing.bezier(0.4, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 圖表、儀表板：把底部圖例改為直接標示，減少視覺負擔
- 公式：150ms ease-in-out 淡出圖例 + 150ms 淡入端點標籤；SVG 路徑保持不變

對幀驗證：`?t=0` 底部圖例、`?t=475` 圖例淡出中、`?t=550` 兩者透明、`?t=625` 端點淡入中、`?t=700` 直接標示、`?t=1000` After 停留、`?t=1450` 還原中、`?t=1550` 圖例淡入中、`?t=1600` 回到底部圖例、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
