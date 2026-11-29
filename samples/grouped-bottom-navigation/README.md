# Grouped Bottom Navigation — 主導航與全域功能分組

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Global tools and primary destinations can look like equivalent navigation groups.
- **Apply / Avoid:** Apps with genuine main destinations and global functions; avoid arbitrary separation without semantic reason.
- **Change:** Visually group existing primary destinations separately from global utilities.
- **Preserve:** Five reference entries, actual product entries, order, labels and target sizes.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** All entries and their functions remain; group distinction is clear and accessible without changing navigation meaning. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
相同五個入口、順序與文字；After 分開主要目的地和通知、個人資料等全域功能。

## 產品移植指引
適合有明確主導航與全域工具區別的 App；不可把分組當成任意裝飾，保留一致操作區與可及名稱。

## Before / After
- Before：五項功能同一容器。
- After：目的地與全域功能分組。

## Design spec
靜態比較；五個入口順序為 Home、Workout、Food、Alerts、Profile。Before 單一背景容器；After 三個目的地一組、兩個全域功能一組。沒有假動畫。

固定靜態比較，不使用任何動畫。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 1000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`bottom-navigation-designs-reference.mp4`（私人參考：bottom-navigation-designs-reference，未隨附），frame-range 1770–2459（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
