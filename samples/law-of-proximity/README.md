---
tags: [law-of-proximity, proximity, grouping, form, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 02 Law of proximity (1.80–2.37s)
frame-fps: 30
---

# Law of proximity — 鄰近法則

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** motion.

- **Problem:** Equal spacing can conceal semantic grouping.
- **Apply / Avoid:** Forms, settings and information lists with related fields; avoid grouping unrelated inputs just for symmetry.
- **Change:** Make spacing within a semantic group smaller than spacing between groups.
- **Preserve:** Field labels, data relationships, order and responsive layout.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Group boundaries are apparent at narrow and wide sizes; field relationships and accessible grouping remain correct. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

表單六個欄位從等距改為 3 + 3 兩組：組內靠攏、組間拉開，讓「個人資料 / 地址」的關係一眼可讀。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**用群組間距表達欄位關係；響應式表單保留合理可讀間距。
- **現行 Demo 時序：**T=1600ms；400–600ms 前三欄 translateY 0→-7px、後三欄 0→+7px（組間 gap 19px），600–1360 停留，1360–1560 還原（200ms），1560–1600 初始。表單高度固定 121px。
- **產品驗收：**Before 初始等距，After 只改群組間距；欄位標籤、值與順序不變。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（等距 → 分組 → 停留 → 還原）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化），After 欄位中心的實測值見「逐幀觀察」；實作參數以參考檔的 200ms ease-in-out 為基準。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | `.after .field`（6 個） | transform translateY | 0 | 前 3 −7px / 後 3 +7px | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 400ms | 6 個 field 反向位移形成 3+3；不動 layout |
| 2 | `.form` | 垂直位置 | stage 置中 | 同上 | 200ms | 同上 | 400ms | 上組上移、下組下移，間距對稱分配 |
| 3 | 全部 | hold | — | — | 760ms | — | 600ms | After 停留 |
| 4 | `.after .field`（6 個） | transform translateY | ±7px | 0 | 200ms | `cubic-bezier(0.4, 0, 0.6, 1)` | 1360ms | 對稱還原 |
| 5 | 全部 | hold | — | — | 400ms | — | 0ms | Before 停留 |

## Easing / Spring 參數

- CSS：`cubic-bezier(0.4, 0, 0.2, 1)`（參考檔稱 Standard / Ease-in-out；曲線前段較快、尾段收斂，非對稱）
- Motion：`cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 200ms ease-in-out（估計值），並在第 04 節把 `cubic-bezier(0.4, 0, 0.2, 1)` 定義為 Standard / Ease-in-out。逐幀只能確認動效發生在 2.00–2.17s 之間（5–6 幀），無法從 33ms 取樣反推精確曲線，因此沿用參考檔曲線。
- Reset easing：CSS 的 `animation-timing-function` 只影響「從該 keyframe 開始」的區段，所以 200ms 還原的曲線必須掛在 reset 起點（85%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 1.80s）

- `原始參考幀 f_0001.png（未隨附）`（1.80s）：Before。六欄中心 y = 820 / 850 / 876 / 904 / 932 / 962，間距 30 / 26 / 28 / 28 / 30px，等距。
- `原始參考幀 f_0007.png（未隨附）`（2.00s）：分組開始，組間距開始增加。
- `原始參考幀 f_0012.png（未隨附）`（2.17s）：After 完成。中心 y = 816 / 841 / 867 / 913 / 939 / 964；組內間距 25–26px、組間 46px。
- `原始參考幀 f_0013.png（未隨附）`–`f_0018.png`：After 停留，不再變化。
- 量測座標為影片 720×1280 中的面板區域；demo 以「前三 −7px / 後三 +7px」的 transform 重現同樣的「組內 < 組間」比例。
- 用 transform 位移而非 margin-top：表單高度固定 121px、不觸發 layout reflow；6 個 field 位移大小相等、方向相反。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1)`；循環 keyframes 0→±7px→0，reset 段 200ms |
| Motion (React) | `animate={{ y: i < 3 ? -7 : 7 }} transition={{ duration: 0.2, ease: cubicBezier(0.4, 0, 0.2, 1) }}`（進場；reset 用 `y: 0`、duration 0.2、`cubicBezier(0.4, 0, 0.6, 1)`） |
| Reanimated | `withTiming(i < 3 ? -7 : 7, { duration: 200, easing: Easing.bezier(0.4, 0, 0.2, 1) })`（reset 用 `withTiming(0, { duration: 200, easing: Easing.bezier(0.4, 0, 0.6, 1) })`） |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 任何「把長表單拆成語意群組」的場景：帳單地址 / 收件地址、個人 / 公司資料、必填 / 選填
- 公式：只動群組間距、不動欄位本身；200ms ease-in-out 讓使用者的眼睛重新分組，而不是看到欄位逐個移動

對幀驗證：`?t=0` Before（Before / After 第四欄間距同為 21px）、`?t=500` 分組中段、`?t=600` After 完成（間距 35px = 21 + 14）、`?t=1000` After 停留、`?t=1360` 還原起點、`?t=1460` 還原中（額外間距 7px）、`?t=1560` 還原完成、`?t=1600` 回到 Before、`?t=1601` / `?t=3200` 下一輪邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
