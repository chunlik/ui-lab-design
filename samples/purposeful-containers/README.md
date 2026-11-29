# Purposeful Containers — 避免過度卡片化

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Individual heavy cards can obscure the relationship between simple settings.
- **Apply / Avoid:** Related settings or feature lists; avoid removing containers that express real independent content or interaction.
- **Change:** Use purposeful shared regions, list rows or dividers for related items.
- **Preserve:** All options, independent interactions, grouping semantics and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Boundaries reflect actual groups; separate actionable objects retain appropriate containers. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一組設定可以使用清晰的列表與分隔線，不必讓每一項都成為獨立厚重卡片。

## 產品移植指引
適合設定、功能清單、儀表板；獨立內容、可操作物件仍可使用卡片。

## 設計規格
同一組三個設定項目保留名稱、描述、導覽符號，只減少獨立外框。原片 #14 三張功能卡也屬此議題。

靜態 Before/After；無動畫、無 easing 或假 motion 參數。

## 來源
20 AI Design Slop Indicators（私人參考：ai-design-slop-indicators-reference，未隨附），60fps，零起始 frame 515–575（約略章節窗口，非精確切鏡）。原片提出反例，本 Demo 為獨立重製的改善建議，不是原片逐幀復刻。

## 版面與驗收
678×226 embed；兩面板310×190；近距244×136；窄版直排。固定狀態 t=0/1/1000，無動畫；reduced motion 下內容不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
