---
tags: [uniform-connectedness, connectedness, progress, order, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 16 Uniform connectedness (19.07–19.52s)
frame-fps: 30
---

# Uniform connectedness — 一致連結性法則

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Unconnected milestones make a process difficult to follow.
- **Apply / Avoid:** Order tracking or step flows with known state; avoid connecting unrelated items or implying completion.
- **Change:** Connect real stages and distinguish completed from remaining portions.
- **Preserve:** Stage identity, actual progress, accessible text and status errors.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Connections and completion marks match the same real state; no step is falsely marked complete. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

Order #4821 / Arriving Thursday；四節點 Ordered、Packed、Shipped、Delivered。Before 無連線；After 藍線連到第三個節點，第三到第四為灰線，最後一個仍未完成。只新增背景連接線，固定節點位置與狀態。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**用連線表達真實流程狀態，不改變節點意義及順序；線長依實際節點中心計算。
- **現行 Demo 時序：**T=1800ms；400–700ms 藍線 0→116px、灰軌道淡入（174px）；1400–1600 reset。
- **產品驗收：**線條穿過節點中心，已完成與待完成可區辨；不以顏色作唯一提示。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（無連線 → 連線 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；連線時間見「逐幀觀察」，實作採參考檔的 300ms。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.track` | opacity | 0 | 1 | 300ms | `cubic-bezier(0, 0, 0.2, 1)` | 22.222222 → 38.888889 | 灰底軌道淡入 |
| 2 | `.progress` | width | 0 | 116px | 300ms | 同上 | 22.222222 → 38.888889 | 藍線連到第三節點 |
| 3 | 全部 | hold | — | — | 700ms | — | 38.888889 → 77.777778 | After 停留 |
| 4 | `.progress` | width | 116px | 0 | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.777778 → 88.888889 | 藍線收回 |
| 5 | `.track` | opacity | 1 | 0 | 200ms | 同上 | 77.777778 → 88.888889 | 灰軌道淡出 |
| 6 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、還原 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 300ms 連線（估計值）；來源 30fps 下只能確認發生在 19.07–19.52s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（77.777778%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 18.93s，n0=568）

- `原始參考幀 f_0004.png（未隨附）`（19.03s）：Before。Order #4821 / Arriving Thursday，四節點 Ordered/Packed/Shipped/Delivered，無連線。
- `原始參考幀 f_0012.png（未隨附）`（19.30s）：連線進行中，藍線延伸。
- `原始參考幀 f_0034.png（未隨附）`（20.03s）：After 完成，藍線連到第三節點，第三到第四灰線，最後一個未完成。
- `原始參考幀 f_0035.png（未隨附）`–`原始參考幀 f_0042.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes drawLine { 0%,22.222% { width:0; tf:E } 38.889% { width:116px } 77.778% { width:116px; tf:S } 88.889%,100% { width:0 } }` |
| Motion (React) | `animate={{ width: 116 }} transition={{ duration: 0.3, ease: cubicBezier(0,0,0.2,1) }}` |
| Reanimated | `withTiming(116, { duration: 300, easing: Easing.bezier(0, 0, 0.2, 1) })` |

## 版面契約

Legacy 樣本：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放，`pose-to-pose` 保持單 panel 並顯示可讀 legend。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 訂單追蹤、進度條、stepper：用連接線把相關步驟圈成群組
- 公式：300ms ease-out 連線（width 0→116px）+ 灰底軌道淡入；最後一節點保持未完成
- 節點位置固定，線與圓心重合

對幀驗證：`?t=0` 無連線、`?t=550` 連線中、`?t=700` 連線完成、`?t=1000` After 停留、`?t=1500` 還原中、`?t=1600` 回到無連線、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
