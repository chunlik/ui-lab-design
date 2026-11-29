---
tags: [law-of-pragnanz, prägnanz, chart, simplification, donut, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 06 Law of Prägnanz (6.80–7.37s)
frame-fps: 30
---

# Law of Prägnanz — 簡潔法則

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Decorative 3D and labels can obscure chart shape and meaning.
- **Apply / Avoid:** Charts with unnecessary ornament; avoid changing data categories or proportions to simplify a visual.
- **Change:** Remove unnecessary depth and decoration while preserving the same data. The demo's five-to-four category change is a teaching adaptation, not a recommended transformation.
- **Preserve:** Source values, categories, labels/accessible data and comparable scale.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Before and after use the identical data; any intentional aggregation is explicit and traceable. E01 demo change remains separate. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it. E01 remains deferred: the source and demo change the dataset from five categories to four. Do not present this as evidence that changing real data improves readability.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

5 段 3D 圓餅在 360ms 內去掉 3D、陰影與百分比標籤，整理成平面環形；輪廓一眼可讀。注意：來源示範同時把資料從 5 段改成 4 段（40 / 30 / 15 / 15），這是示範改編，不是簡潔法則的主張。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**移除不必要立體與裝飾，但保留真實資料、分類及比例；展示有意改變資料，不可照搬。
- **現行 Demo 時序：**T=1800ms；400–760ms pie 與 donut 互補交叉淡化（無獨立白洞層，中心由 donut 的 SVG 環自然透出），480ms 前陰影/標籤已淡出；1600–1800 互補還原。
- **產品驗收：**資料集與數值前後一致，圖表可辨識且可存取。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（3D 圓餅 → 平面環形 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；來源「白洞面積」逐幀實測見「逐幀觀察」（歷史觀察），本版實作以 360ms 互補 crossfade 呈現，不再有獨立白洞層。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | `.pie` | opacity | 1 | 0 | 360ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 400ms | 3D 圓餅退場 |
| 2 | `.donut` | opacity | 0 | 1 | 360ms | 同上 | 400ms | 平面環形進場（與 pie 互補，總和 ≈1） |
| 3 | `.pie-labels` / `.pie-shadow` | opacity | 1 | 0 | 80ms | 同上 | 400ms | 百分比標籤與陰影提早退場（480ms 前歸零） |
| 4 | 全部 | hold | — | — | 840ms | — | 760ms | After 停留 |
| 5 | `.donut` | opacity | 1 | 0 | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 1600ms | 環形退場（與 pie 互補） |
| 6 | `.pie` / `.pie-labels` / `.pie-shadow` | opacity | 0 | 1 | 200ms | 同上 | 1600ms | 3D 圓餅、標籤與陰影淡回（1800ms 完成） |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 360ms ease-in-out（估計值）。來源逐幀量到 morph 發生在 6.97–7.13s；本版實作以 360ms 互補 crossfade 呈現，中心留白由 donut SVG 環自然形成。
- Reset easing：`animation-timing-function` 掛在 88.89%（reset 起點）；pie 與 donut 互補淡回/退場，reset 為 **200ms**（1600→1800ms）。`?t=1650` 實測：pie 0.237、donut 0.763（總和 1）；`?t=1692` donut 仍在淡出（約 0.54），不是已消失。本版**沒有獨立動畫白洞**；中心是 donut SVG 環的透明中心。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 6.80s）

- `原始參考幀 f_0001.png（未隨附）`（6.80s）：3D 圓餅，5 段（35 / 20 / 25 / 15 / 5%），有陰影、厚度與百分比標籤。
- `原始參考幀 f_0006.png（未隨附）`（6.97s）：morph 開始，中心白洞出現，面積 7px²。
- `原始參考幀 f_0007.png（未隨附）`（7.00s）：白洞 35px²。
- `原始參考幀 f_0008.png（未隨附）`（7.03s）：白洞 301px²。
- `原始參考幀 f_0009.png（未隨附）`（7.07s）：白洞 1750px²。
- `原始參考幀 f_0010.png（未隨附）`（7.10s）：白洞 2039px²，接近 full。
- `原始參考幀 f_0011.png（未隨附）`（7.13s）：morph 完成，4 段平面環形圖；藍 40%、淺藍 30%、黑 15%、灰 15%。
- `原始參考幀 f_0012.png（未隨附）`–`f_0018.png`：After 停留；3D 陰影與百分比標籤全部移除。
- 白洞面積量測以白色連通區域計算，受抗鋸齒影響，數值為相對趨勢而非精確幾何。

## 來源資料與改編界線

- Before：5 段 35 / 20 / 25 / 15 / 5%（來源影片）。
- After：4 段 40 / 30 / 15 / 15%（來源影片）。
- 來源示範為了讓輪廓更乾淨，把 5 段資料合併成 4 段；這是示範改編，不是簡潔法則的要求。
- **實務上不可為了視覺簡潔改動真實資料。** 正確做法是保留同一組資料，只移除 3D、陰影、百分比標籤等裝飾；若真的要把長尾合併，需明確標示「其他」並保留可追溯的原始數值。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `transition: opacity 360ms cubic-bezier(0.4,0,0.2,1)`（進場）與 200ms（reset）；環形中心由 SVG stroke 環自然留白，不用獨立白洞元素；reset 曲線掛在 reset 起點 |
| Motion (React) | `animate={{ opacity: 0 }}` / `animate={{ opacity: 1 }}`、`transition={{ duration: 0.36, ease: cubicBezier(0.4,0,0.2,1) }}`（進場 0.36s、reset 0.2s；只換視覺，不改資料） |
| Reanimated | `withTiming(1, { duration: 360, easing: Easing.bezier(0.4, 0, 0.2, 1) })`（reset 用 `withTiming(0, { duration: 200, easing: Easing.bezier(0.4, 0, 0.2, 1) })`；只換視覺，不改資料） |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 報表、儀表板、圖表升級：把裝飾性維度（3D、陰影、標籤）去掉，只留資料本身
- 公式：360ms 互補交叉淡化（pie↔donut）+ 陰影/標籤提早退場；reset 為 200ms 互補還原。保留原始資料與比例，只去掉裝飾。來源示範的「5 段→4 段」是資料合併，不建議照抄

對幀驗證：`?t=0` 3D 圓餅、`?t=580` morph 中段、`?t=760` 環形完成、`?t=1200` After 停留、`?t=1600` 還原起點、`?t=1650` 還原交叉中（pie 0.237 / donut 0.763）、`?t=1692` donut 仍在淡出（約 0.54，未消失）、`?t=1800` 回到 3D 圓餅、`?t=1801` / `?t=3600` 循環邊界、`?t=3601` 第二輪起點。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
