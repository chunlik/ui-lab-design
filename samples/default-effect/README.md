---
tags: [default-effect, default, shipping, form, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 19 Default effect (23.29–23.58s)
frame-fps: 30
---

# Default effect — 預設效應

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A routine reversible choice can require unnecessary explicit selection.
- **Apply / Avoid:** Low-risk defaults with a clear reasonable option; avoid preselecting consent or costly commitments.
- **Change:** Choose a transparent, editable default for a suitable option.
- **Preserve:** Available alternatives, terms, consent and real selected state.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Default is visible and easily changed; explicit consent remains required where applicable. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

Shipping 頁面：Before 三項未選、Continue 灰；After Standard 預設淡藍底、藍色選取圓點及外框，Continue 變黑。示範免費預設選項，不使用真實下單。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**預設值須合理、透明及可改；Continue 的啟用由合法選取狀態驅動。
- **現行 Demo 時序：**T=1600ms；400–520ms 預選樣式，520–580 CTA 背景轉換；580–1200 停留 620ms，1200–1400 reset 200ms。
- **產品驗收：**實際 radio 與 disabled/selected 狀態正確；不可默認付費或同意敏感選項。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（未選 → Standard 選取 → Continue 啟用 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化）。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.standard` | background / border-color | `#fff` / `#E3E1D6` | `#EEF2FC` / `#285AC7` | 120ms | `cubic-bezier(0, 0, 0.2, 1)` | 25 → 32.5 | Standard 選取 |
| 2 | `.dot` | opacity | 0 | 1 | 120ms | 同上 | 25 → 32.5 | 藍色選取圓點 |
| 3 | `.continue` | background | `#B8B9BD` | `#17151C` | 60ms | 同上 | 32.5 → 36.25 | Continue 啟用 |
| 4 | 全部 | hold | — | — | 620ms | — | 36.25 → 75 | After 停留 |
| 5 | `.standard` / `.dot` / `.continue` | 還原 | After | Before | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 75 → 87.5 | 同步還原 |
| 6 | 全部 | hold | — | — | 200ms | — | 87.5 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、還原 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 120ms 選取 + 60ms CTA（估計值）；來源 30fps 下只能確認發生在 23.29–23.58s 之間，無法反推精確曲線，故沿用參考檔曲線。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 23.23s，n0=697）

- `原始參考幀 f_0002.png（未隨附）`（23.27s）：Before。三項未選、Continue 灰。
- `原始參考幀 f_0005.png（未隨附）`（23.37s）：Standard 選取中。
- `原始參考幀 f_0009.png（未隨附）`（23.50s）：After。Standard 淡藍底 + 藍色選取圓點、Continue 黑色。
- `原始參考幀 f_0010.png（未隨附）`–`原始參考幀 f_0026.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes selectStandard { 0%,25% { background:#fff; border-color:#E3E1D6; tf:E } 32.5% { background:#EEF2FC; border-color:#285AC7 } 75% { ...; tf:S } 87.5%,100% { background:#fff; border-color:#E3E1D6 } }` |
| Motion (React) | `animate={{ backgroundColor: "#EEF2FC", borderColor: "#285AC7" }} transition={{ duration: 0.12, ease: cubicBezier(0,0,0.2,1) }}` |
| Reanimated | `withTiming('#EEF2FC', { duration: 120, easing: Easing.bezier(0, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 表單、結帳、設定頁：用預設選項引導使用者，降低決策成本
- 公式：120ms ease-out 選取 + 60ms CTA 啟用；保持三列與價格文字不變

對幀驗證：`?t=0` 未選取、`?t=460` Standard 選取中、`?t=520` Standard 完成、`?t=550` Continue 啟用中、`?t=580` After 完成、`?t=900` After 停留、`?t=1300` 還原中、`?t=1400` 回到未選取、`?t=1599` / `?t=1600` / `?t=1601` / `?t=3200` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
