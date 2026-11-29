---
tags: [progressive-disclosure, progressive, disclosure, form, event, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 08 Progressive disclosure (9.57–9.99s)
frame-fps: 30
---

# Progressive disclosure — 漸進式揭露

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Displaying every advanced field initially can overwhelm a simple task.
- **Apply / Avoid:** Forms with optional advanced settings; avoid concealing required information or destructive consequences.
- **Change:** Expose essential fields first and provide a discoverable way to expand advanced options.
- **Preserve:** Entered values, validation, submission and accessible expanded state.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Expanding and collapsing preserves data; required fields and errors remain discoverable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

New event 表單初始只露出 Date、Time 與藍色 More options ⌄；其餘五列 Location / Guests / Alert / Notes / Repeat 收合。整張卡片從 137px 縮到 93px，沒有資料被刪除，只是隱藏。Before 顯示完整表單，After 初始幾何相同。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**預設呈現必要欄位，進階區域由使用者開合並保留資料。
- **現行 Demo 時序：**T=1800ms；400–680ms extra 60→0px、more 0→16px（卡片 137→93px），1400–1600 反向還原。
- **產品驗收：**More options 可用鍵盤/觸控展開，隱藏控制項不搶焦點；高度依實際內容。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（完整表單 → 收合 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；卡片高度與列數見「逐幀觀察」，實作採參考檔的 280ms 收合。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.extra` | height / opacity | 60px / 1 | 0px / 0 | 280ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 22.222222 → 37.777778 | 五列進階選項收合 |
| 2 | `.more` | height / opacity | 0px / 0 | 16px / 1 | 280ms | 同上 | 22.222222 → 37.777778 | More options 列展開 |
| 3 | 全部 | hold | — | — | 720ms | — | 37.777778 → 77.777778 | After 停留 |
| 4 | `.extra` / `.more` | 恢復各自初始 | After | Before | 200ms | 同上 | 77.777778 → 88.888889 | 還原 |
| 5 | 全部 | 初始 | — | — | 200ms | — | 88.888889 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（收合與還原皆用 Standard / Ease-in-out）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 280ms 收合（估計值）；來源 30fps 下只能確認發生在 9.57–9.99s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（77.777778%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 9.47s，n0=283）

- `原始參考幀 f_0001.png（未隨附）`（9.47s）：Before。New event 卡片列出 Date / Time / Repeat / Location / Guests / Alert / Notes 共七列。
- `原始參考幀 f_0002.png（未隨附）`–`原始參考幀 f_0012.png（未隨附）`（9.50–9.87s）：收合進行中，進階五列高度遞減，卡片跟著縮短。
- `原始參考幀 f_0013.png（未隨附）`（9.90s）：After 完成，僅 Date / Time + 藍色 More options ⌄，卡片高度約 89px。
- `原始參考幀 f_0014.png（未隨附）`–`原始參考幀 f_0040.png（未隨附）`：After 停留，More options 可重新展開（產品實際互動）。
- `.extra` 收合時 `overflow: hidden`，height 歸零後不得額外佔 padding / gap。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes collapseExtra { 0%,22.222% { height:60px; opacity:1; tf:S } 37.778% { height:0; opacity:0 } 77.778% { height:0; opacity:0; tf:S } 88.889%,100% { height:60px; opacity:1 } }` |
| Motion (React) | `animate={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: cubicBezier(0.4,0,0.2,1) }}`（單次進場；循環 reset 另給 0.2s） |
| Reanimated | `withTiming(0, { duration: 280, easing: Easing.bezier(0.4, 0, 0.2, 1) })`（height / opacity 同步） |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 表單、設定頁：預設只顯示必要欄位，進階選項收合，保留可重新展開的入口
- 公式：280ms ease-in-out 收合 height + opacity；用 overflow hidden；卡片 height:auto 讓內容自然推動
- 產品實際互動必須提供可重新展開的 More options 並保留欄位值；本 demo 純視覺

對幀驗證：`?t=0` 完整表單、`?t=540` 收合中、`?t=680` 收合完成、`?t=1000` After 停留、`?t=1400` 還原中、`?t=1600` 回到完整、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。


> 補充來源：bottom-navigation-designs-reference.mp4，約 110–132s，底部 More 按鈕展開次要工具；保留常用入口，不覆寫現有表單範例。
> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
