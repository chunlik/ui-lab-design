---
tags: [serial-position-effect, serial-position, memory, list, emphasis, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 07 Serial position effect (8.08–8.56s)
frame-fps: 30
---

# Serial position effect — 序列位置效應

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Ordering and emphasis can make important menu items harder to remember.
- **Apply / Avoid:** Lists where ordering serves a real task; avoid treating primacy or recency as a universal ranking rule.
- **Change:** Position a genuinely important item deliberately, with restrained emphasis where useful.
- **Preserve:** All menu items, legibility, navigation semantics and access.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Important item is discoverable; middle items remain readable and reachable; order is justified by the task. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

選單把 Upgrade 搬到最後、Settings/Help 上移一格，Home 與 Upgrade 兩端變得最突出；中段 Search / Inbox / Settings / Help 降到 0.55 opacity，提示首尾項目更容易被記住。Before 保持六列等權重；After 只重排與淡化，不改變 DOM 順序（真實產品完成後應更新 DOM 順序與焦點）。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**按情境安排清單首尾與視覺重點；實際排序同步資料、DOM 及焦點。
- **現行 Demo 時序：**T=1800ms；400–680ms 重排（+40/-20px），680–860 中段 opacity 1→.55，1400–1600 reset。
- **產品驗收：**最終順序正確、中間項目可讀；不把重排及淡化合併為同一 280ms 動畫。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（等權重 → 重排+淡化 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；位置與淡化時間見「逐幀觀察」，實作採參考檔的 280ms 重排 + 180ms 淡化。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.upgrade` | transform (translateY) | 0 | 40px | 280ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 22.222222 → 37.777778 | 中段項目下移，避免與 Settings/Help 重疊（z-index 3） |
| 2 | `.settings` / `.help` | transform (translateY) | 0 | -20px | 280ms | 同上 | 22.222222 → 37.777778 | 上移一格 |
| 3 | `.search` / `.inbox` / `.settings` / `.help` | opacity | 1 | 0.55 | 180ms | 同上 | 37.777778 → 47.777778 | 中段淡化，Home/Upgrade 保持 1 |
| 4 | 全部 | hold | — | — | 540ms | — | 47.777778 → 77.777778 | After 停留 |
| 5 | transform / opacity | 初始值 | After | Before | 200ms | 同上 | 77.777778 → 88.888889 | 還原 |
| 6 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（重排與淡化皆用同一條 Standard / Ease-in-out）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 280ms 位移 + 180ms 淡化（估計值）；來源 30fps 下只能確認發生在 8.08–8.56s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（77.777778%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 8.00s，n0=238）

- `原始參考幀 f_0001.png（未隨附）`（8.00s）：Before。六列 Home / Search / Inbox / Upgrade / Settings / Help，Upgrade 為淺藍底 `#DFE7FA`、深藍字 `#285AC7`，其餘白底黑字。
- `原始參考幀 f_0004.png（未隨附）`（8.10s）：Upgrade 開始下移，Settings/Help 開始上移。
- `原始參考幀 f_0007.png（未隨附）`（8.23s）：重排接近完成，中段列開始淡化。
- `原始參考幀 f_0012.png（未隨附）`（8.40s）：After 完成，Upgrade 在最後一格、Home 在最前；中段四列 opacity 約 0.55。
- `原始參考幀 f_0013.png（未隨附）`–`原始參考幀 f_0044.png（未隨附）`：After 停留，位置與 opacity 不變。
- 本手冊實作選擇：Before 不淡化（保留可讀性）；原片示意首尾記憶時中段也有淡化，若要完全重現原片需記錄並測試 Before 動效。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes moveDown { 0%,22.222% { transform:translateY(0); tf:S } 37.778% { transform:translateY(40px) } 77.778% { transform:translateY(40px); tf:S } 88.889%,100% { transform:translateY(0) } }`；opacity 用獨立 animation |
| Motion (React) | `animate={{ y: 40 }} transition={{ duration: 0.28, ease: cubicBezier(0.4,0,0.2,1) }}`（Upgrade 不淡化；中段 opacity 另在重排後以 180ms 過渡）（單次進場；循環 reset 另給 0.2s） |
| Reanimated | `withTiming(40, { duration: 280, easing: Easing.bezier(0.4, 0, 0.2, 1) })`；opacity 另一組 `withTiming(0.55, { duration: 180, ... })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 清單、選單、導覽：把重點放到首尾，中段項目視覺降階
- 公式：280ms ease-in-out 重排 + 180ms 淡化；用 transform 而非 top；用 z-index 遮擋短暫交叉
- 實務上完成動畫後要更新真實 DOM 順序與鍵盤/無障礙焦點；本 demo 純視覺，不模擬鍵盤

對幀驗證：`?t=0` Before、`?t=540` 重排中段、`?t=680` 重排完成、`?t=770` 淡化中、`?t=860` After 完成、`?t=1000` After 停留、`?t=1400` 還原中、`?t=1600` 回到 Before、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
