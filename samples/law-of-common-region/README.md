---
tags: [law-of-common-region, common-region, grouping, toolbar, editor, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 09 Law of common region (10.90–11.09s)
frame-fps: 30
---

# Law of common region — 共同區域法則

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Related toolbar actions can appear unrelated without a shared boundary.
- **Apply / Avoid:** Toolbars or settings where actions have genuine functional groups; avoid decorative boxes around unrelated items.
- **Change:** Use a shared region to express each functional group.
- **Preserve:** Action labels, semantics, ordering, target sizes and keyboard operation.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Visual regions match the actual groups; every action remains accessible and distinguishable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

文書編輯器工具列的七個圖示（B / I / U / S / 三種對齊）在 After 各自被兩塊灰藍圓角區域圈起來：前四個「文字樣式」、後三個「對齊」。圖示與下方 Weekly notes 內容完全不動，只有區域淡入淡出。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**用背景建立群組而不改變功能位置，語義分組也反映在結構上。
- **現行 Demo 時序：**T=1600ms；400–580ms 兩背景同步淡入，1200–1400 淡出。
- **產品驗收：**圖示、文字及操作位置一致，背景不攔截輸入。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（無區域 → 區域淡入 → 停留 → 淡出）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化）；區域透明度見「逐幀觀察」，實作採參考檔的 180ms 淡入。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.region-format` / `.region-align` | opacity | 0 | 1 | 180ms | `cubic-bezier(0, 0, 0.2, 1)` | 25 → 36.25 | 兩區同步淡入 |
| 2 | 全部 | hold | — | — | 620ms | — | 36.25 → 75 | After 停留 |
| 3 | 兩個 region | opacity | 1 | 0 | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 75 → 87.5 | 同步淡出 |
| 4 | 全部 | hold | — | — | 200ms | — | 87.5 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、退場 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 180ms 淡入（估計值）；來源 30fps 下只能確認發生在 10.90–11.09s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（75%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 10.77s，n0=323）

- `原始參考幀 f_0001.png（未隨附）`（10.77s）：Before。工具列 B / I / U / S + 三種對齊圖示，下方 Weekly notes：Ship the onboarding hint / Review the pricing page / Plan the next reel。
- `原始參考幀 f_0002.png（未隨附）`–`原始參考幀 f_0007.png（未隨附）`（10.80–10.97s）：兩塊灰藍圓角區域淡入，前四個與後三個各自成組。
- `原始參考幀 f_0008.png（未隨附）`–`原始參考幀 f_0040.png（未隨附）`（11.00–12.10s）：After 停留，圖示與文字位置不變。
- 區域必須是真實 DOM span（z-index 0），圖示 z-index 1；不能用偽元素，否則 pause hook 控不到。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes showRegion { 0%,25% { opacity:0; tf:E } 36.25% { opacity:1 } 75% { opacity:1; tf:S } 87.5%,100% { opacity:0 } }` |
| Motion (React) | `animate={{ opacity: 1 }} transition={{ duration: 0.18, ease: cubicBezier(0,0,0.2,1) }}`（單次進場；循環 reset 另給 0.2s） |
| Reanimated | `withTiming(1, { duration: 180, easing: Easing.bezier(0, 0, 0.2, 1) })`（reset 用 `withTiming(0, { duration: 200, ... })`） |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 工具列、選單、表單：用背景區域把相關控制項圈成群組，不移動元素
- 公式：180ms ease-out 淡入 + 200ms ease-in-out 淡出；region 是真實 DOM span，pointer-events none
- 區域之間保留 4px 間隙；圖示座標全程不變

對幀驗證：`?t=0` 無區域、`?t=490` 淡入中、`?t=580` 區域完成、`?t=900` After 停留、`?t=1200` 淡出起點、`?t=1300` 淡出中、`?t=1400` 全透明、`?t=1599` / `?t=1600` / `?t=1601` / `?t=3200` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
