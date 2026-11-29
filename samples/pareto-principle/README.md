---
tags: [pareto-principle, pareto, 80-20, toolbar, tools, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 13 Pareto principle (16.14–16.48s)
frame-fps: 30
---

# Pareto principle — 帕累托法則

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Rare and frequent tools compete for the same space.
- **Apply / Avoid:** Workspaces with actual usage evidence; avoid treating the 80/20 split as a measured fact.
- **Change:** Prioritize genuinely common tools while preserving access to less common tools.
- **Preserve:** All tool functions, ordering logic, user customization and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Prominence follows evidence or explicit task priorities; every tool remains reachable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

十個工具中 Crop 44%、Filter 36%；其餘八項各 1–4%。After 把 Crop/Filter 放大為兩張淺藍大卡，其餘八項縮成底部小圖示，比例與工具本身保留。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**依真實使用資料安排高頻功能，保留其他功能的入口與語義，不硬套 80/20。
- **現行 Demo 時序：**T=1800ms；400–480 小項淡出、480–640 重排、640–720 小項淡入、720–1400 停留、1400–1450 淡出、1450–1550 還原、1550–1600 淡入。
- **產品驗收：**兩主要及八次要工具位置正確，無非預期重疊；小圖示保留可存取名稱。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（均等 → 淡出小項 → 重排 → 小項回來 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；重排時間見「逐幀觀察」，實作採參考檔的 320ms 重排。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | minor tiles | opacity | 1 | 0 | 80ms | `cubic-bezier(0, 0, 0.2, 1)` | 22.222222 → 26.666667 | 小項淡出 |
| 2 | major/minor tiles | left/top/width/height/background | 起點 | 終點 | 160ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 26.666667 → 35.555556 | 重排（major 放大、minor 縮小） |
| 3 | minor `.detail` | height/opacity | 24px/1 | 0/0 | 160ms | `steps(1, end)` | 26.666667 → 35.555556 | 640ms 離散隱藏文字 |
| 3a | minor tiles | opacity | 0 | 1 | 80ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 35.555556 → 40 | 小項淡入 |
| 4 | 全部 | hold | — | — | 680ms | — | 40 → 77.777778 | After 停留 |
| 5 | minor tiles | opacity | 1 | 0 | 50ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.777778 → 80.555556 | 小項淡出（還原前） |
| 6 | major/minor tiles | 位置/尺寸 | After | Before | 100ms | 同上 | 80.555556 → 86.111111 | 幾何還原 |
| 7 | minor `.detail` | height/opacity | 0/0 | 24px/1 | 100ms | `steps(1, end)` | 80.555556 → 86.111111 | 1550ms 離散恢復文字，隨後小項淡入 |
| 7a | minor tiles | opacity | 0 | 1 | 50ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 86.111111 → 88.888889 | 小項淡入（還原後） |
| 8 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0, 0, 0.2, 1)`（進場）/ `cubic-bezier(0.4, 0, 0.2, 1)`（重排與還原）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 320ms 重排（估計值）；來源 30fps 下只能確認發生在 16.14–16.48s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（77.777778%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 16.03s，n0=481）

- `原始參考幀 f_0004.png（未隨附）`（16.13s）：Before。十個工具均等大小（42×50），全部可見。
- `原始參考幀 f_0009.png（未隨附）`（16.30s）：小項淡出，Crop/Filter 開始放大。
- `原始參考幀 f_0023.png（未隨附）`（16.77s）：After 完成，Crop/Filter 兩張淺藍大卡，其餘八項底部小圖示。
- `原始參考幀 f_0024.png（未隨附）`–`原始參考幀 f_0032.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes majorTile { 0%,26.667% { left:var(--x0);...; tf:S } 35.556% { left:var(--x1);...; background:#DFE7FA } 80.556% { ...; tf:S } 86.111%,100% { left:var(--x0);... } }` |
| Motion (React) | `animate={{ left: 0, top: 0, width: 110, height: 76 }} transition={{ duration: 0.16, ease: cubicBezier(0.4,0,0.2,1) }}` |
| Reanimated | `left.value = withTiming(0, { duration: 160, easing: Easing.bezier(0.4, 0, 0.2, 1) })`（left/top/width/height 同步） |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 工具列、儀表板：把 80% 的使用集中在 20% 的功能上，視覺權重跟著分配
- 公式：320ms 重排（先淡出小項 → 放大移位 → 小項回來）；用 CSS custom properties 保存初始/終點座標
- 小項隱藏期間文字剪裁是有意的；完全可見時不得裁切

對幀驗證：`?t=0` 十項均等、`?t=480` 小項淡出、`?t=560` 重排中、`?t=680` 小項淡入、`?t=720` After 完成、`?t=1000` After 停留、`?t=1450` 還原中、`?t=1600` 回到均等、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
