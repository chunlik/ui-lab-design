---
tags: [law-of-similarity, similarity, grouping, actions, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 11 Law of similarity (13.61–13.98s)
frame-fps: 30
---

# Law of similarity — 相似性法則

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Different styles for equivalent actions imply differences that do not exist.
- **Apply / Avoid:** Sets of functionally similar controls; avoid removing necessary warning or priority distinctions.
- **Change:** Normalize visual treatment for controls with comparable roles.
- **Preserve:** Labels, behavior, accessibility and distinct destructive or primary roles.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Equivalent actions share a consistent style; special roles remain clearly distinguishable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

四個樣式各異的動作（Edit 藍底白字、Share 白底黑色膠囊框、Copy 藍字底線 link、Archive 灰色方形）在 After 統一為白底、淺灰 1px 邊框、相同圓角 6px、黑色文字。操作標籤與格子位置全程不變；相似性不等於所有功能都要同樣強調，primary / destructive 動作仍應保留語義層級。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**同類型操作共用設計 token；保留主要、危險及禁用狀態的必要差異。
- **現行 Demo 時序：**T=1600ms；400–640ms 樣式同步統一，1200–1400 reset；操作文字與位置不動。
- **產品驗收：**統一後仍能辨識功能及狀態，所有操作保持可用。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（四種樣式 → 統一 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化）；樣式變化見「逐幀觀察」，實作採參考檔的 240ms 統一。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | Edit / Share / Copy / Archive | background / border-color / border-radius / color | 各自初始 | 共用終值（`#fff` / `#D9D5C9` / 6px / `#1C1C1C`） | 240ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 25 → 40 | 四個按鈕同步統一 |
| 2 | Copy `.underline` | opacity | 1 | 0 | 240ms | 同上 | 25 → 40 | 底線淡出 |
| 3 | 全部 | hold | — | — | 560ms | — | 40 → 75 | After 停留 |
| 4 | 全部 | 恢復各自初始 | After | Before | 200ms | 同上 | 75 → 87.5 | 還原 |
| 5 | 全部 | hold | — | — | 200ms | — | 87.5 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（統一與還原皆用 Standard / Ease-in-out）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 240ms 樣式統一（估計值）；來源 30fps 下只能確認發生在 13.61–13.98s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（75%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 13.50s，n0=405）

- `原始參考幀 f_0001.png（未隨附）`（13.50s）：Before。Edit（藍底白字、radius 6）、Share（淺灰底、黑色膠囊框、radius 20）、Copy（透明底、藍字、radius 0、底線）、Archive（灰底、radius 0）。
- `原始參考幀 f_0002.png（未隨附）`–`原始參考幀 f_0007.png（未隨附）`（13.53–13.73s）：四個按鈕同步統一為白底、淺灰邊框、radius 6、黑字；Copy 底線淡出。
- `原始參考幀 f_0008.png（未隨附）`–`原始參考幀 f_0034.png（未隨附）`（13.77–14.63s）：After 停留，格子位置與 label 不變。
- Before 的四個樣式使用相同尺寸（110×40px）；透明邊框保留幾何，避免重排。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes unify { 0%,25% { background:var(--bg0); border-color:var(--border0); border-radius:var(--r0); color:var(--text0); tf:S } 40% { background:#fff; border-color:#D9D5C9; border-radius:6px; color:#1C1C1C } 75% { ...; tf:S } 87.5%,100% { background:var(--bg0); ... } }`；underline 用同一組 offsets 切 opacity |
| Motion (React) | `animate={{ backgroundColor: "#fff", borderColor: "#D9D5C9", borderRadius: 6, color: "#1C1C1C" }} transition={{ duration: 0.24, ease: cubicBezier(0.4,0,0.2,1) }}` |
| Reanimated | `backgroundColor.value = withTiming('#fff', { duration: 240, easing: Easing.bezier(0.4, 0, 0.2, 1) })`（border / radius / color 同步） |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 操作列、工具列：把視覺權重統一，讓功能差異靠標籤與位置，不靠樣式
- 公式：240ms ease-in-out 統一 background / border / radius / color；用 CSS custom properties 保存初始值，一組 keyframe 共用
- 不要把 primary / destructive 動作的語義層級也拿掉；這只是視覺示範

對幀驗證：`?t=0` 四種初始樣式、`?t=520` 統一中、`?t=640` 四按鈕 computed 完全一致、`?t=900` After 停留、`?t=1200` 還原起點、`?t=1300` 還原中、`?t=1400` 四者各自恢復、`?t=1599` / `?t=1600` / `?t=1601` / `?t=3200` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
