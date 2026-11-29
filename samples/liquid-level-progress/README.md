# Liquid Level Progress — 液位進度回饋

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** An expressive liquid indicator can obscure the exact progress value.
- **Apply / Avoid:** Capacity or hydration tasks with a meaningful physical metaphor; avoid fake completion or treating ripples as data.
- **Change:** Map fill level to real progress and retain readable numeric value; use ripples only as optional feedback.
- **Preserve:** Target, current amount, units, limits and accessible progress.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Fill matches actual ratio; value stays readable and completion follows real state. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
同一補水目標與攝取量；After 以液位高度和短暫波紋表達進度，數字始終可讀。

## 產品移植指引
適合有實體隱喻的進度，如飲水、容量與電量。保留精確數字；非流體模擬，不應以波紋代替真實數值。

## Before / After
- Before：線性進度條。
- After：液位與波紋回饋。

## Motion spec
目標 2000mL，500→750mL（400–750ms），750→1000mL（1000–1350ms），1900–2500ms 教學重置。兩側百分比同步；After 80px 液位範圍，波幅在每次變化期間最多 3px，停留時歸零。

完整循環 3000ms。`?embed=1&t=1400&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 1400ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 400, 575, 750, 1000, 1175, 1350, 1400, 1800, 1900, 2200, 2500, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`creative-app-interactions-reference.mp4`（私人參考：creative-app-interactions-reference，未隨附），frame-range 4350–4949（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
