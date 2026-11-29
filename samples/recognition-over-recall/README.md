---
tags: [recognition-over-recall, recognition, recall, search, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 12 Recognition over recall (14.77–14.97s)
frame-fps: 30
---

# Recognition over recall — 辨識優於回憶

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Users must recall a prior query rather than recognize it.
- **Apply / Avoid:** Search history and repeatable choices where storing history is appropriate; avoid exposing private records.
- **Change:** Provide selectable recent searches or suggestions from real history.
- **Preserve:** Search behavior, privacy, clearing controls and keyboard access.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Suggestions reflect actual allowed history; selection and clear work; sensitive or unavailable history is not exposed. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1800 ms. Observed animation durations (ms): 1800. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

搜尋框下方空白提示「Type to search」被替換為 Recent 清單（Flights to Tokyo / Blue Bottle Coffee / AirPods Pro），使用者不必從記憶中輸入，直接辨識即可。搜尋框位置不動。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**顯示真實歷史紀錄或建議，允許選取及清除；不複製展示搜尋詞。
- **現行 Demo 時序：**T=1800ms；400/435/470ms 起，每列 200ms；670–1400 停留 730ms；1400–1600 同步還原。
- **產品驗收：**搜尋框不移位，建議完整可讀且可鍵盤選取；空清單提供合理提示。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（空白提示 → Recent 進場 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1800ms 循環。來源影片以 30fps 抽幀（33ms 量化）；進場時間見「逐幀觀察」，實作採參考檔的 200ms / 35ms stagger。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.recent` | opacity | 0 | 1 | 200ms | `cubic-bezier(0, 0, 0.2, 1)` | 22.222222 → 33.333333 | Recent 標題淡入 |
| 2 | `.r1` | opacity / translateY | 0 / 4px | 1 / 0 | 200ms | 同上 | 22.222222 → 33.333333 | 第一列進場 |
| 3 | `.r2` | opacity / translateY | 0 / 4px | 1 / 0 | 200ms | 同上 | 24.166667 → 35.277778 | 第二列進場（stagger 35ms） |
| 4 | `.r3` | opacity / translateY | 0 / 4px | 1 / 0 | 200ms | 同上 | 26.111111 → 37.222222 | 第三列進場（stagger 70ms） |
| 5 | 全部 | hold | — | — | 730ms | — | 37.222222 → 77.777778 | After 停留 |
| 6 | `.recent` / `.r1` / `.r2` / `.r3` | opacity / translateY | After | Before | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 77.777778 → 88.888889 | 還原 |
| 7 | 全部 | hold | — | — | 200ms | — | 88.888889 → 100 | Before 停留 |

> 進場 stagger 寫在 keyframe 百分比，不使用 animation-delay。

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、還原 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 200ms / stagger 35ms（估計值）；來源 30fps 下只能確認發生在 14.77–14.97s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（77.777778%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 14.63s，n0=439）

- `原始參考幀 f_0004.png（未隨附）`（14.73s）：Before。搜尋框 +「Type to search」置中。
- `原始參考幀 f_0009.png（未隨附）`（14.90s）：Recent 清單逐列淡入。
- `原始參考幀 f_0027.png（未隨附）`（15.50s）：After 完成，三列完全可見。
- `原始參考幀 f_0028.png（未隨附）`–`原始參考幀 f_0042.png（未隨附）`：After 停留，搜尋框位置不變。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes recent1 { 0%,22.222% { opacity:0; transform:translateY(4px); tf:E } 33.333% { opacity:1; transform:translateY(0) } 77.778% { opacity:1; transform:translateY(0); tf:S } 88.889%,100% { opacity:0; transform:translateY(4px) } }` |
| Motion (React) | `animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: cubicBezier(0,0,0.2,1) }}`（單次進場；循環 reset 另給 0.2s） |
| Reanimated | `withTiming(1, { duration: 200, easing: Easing.bezier(0, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 搜尋框、表單：用 Recent / 建議清單取代空白提示，降低記憶負擔
- 公式：200ms ease-out 進場 + 35ms stagger；opacity 0→1 + translateY 4px→0

對幀驗證：`?t=0` 空白提示、`?t=420` 第一列進場、`?t=455` 第二列進場、`?t=600` 第一列完成、`?t=670` 三列完成、`?t=1000` After 停留、`?t=1500` 還原中、`?t=1600` 回到空白、`?t=1799` / `?t=1800` / `?t=1801` / `?t=3600` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
