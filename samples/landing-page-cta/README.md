# Landing-page CTA — 首頁主要行動按鈕

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** A landing page's primary action may compete with navigation.
- **Apply / Avoid:** A page with one clear main goal; avoid enlarging every button or obscuring secondary access.
- **Change:** Give the primary CTA suitable visual prominence relative to secondary navigation.
- **Preserve:** Actual CTA destination, essential information, secondary links and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Primary action is clear and usable; secondary destinations and required content remain available. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

在首頁明確放大主要行動入口，讓其與次要導航區分。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 20 項。
- 參考區間約 56.75–59.83s（含相鄰幀供核對，非精確切鏡）；60fps，frame 3405–3590。
- 原片觀察：主要 CTA 不突出 → 主要 CTA 更明確。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 主要 CTA 不突出 | 主要 CTA 更明確 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.head small{font-size:9px}.hero{text-align:center;margin-top:13px}.paper .hero h4{font-size:17px}.hero p{font-size:10px;color:#62666c;margin:4px 0 7px}.cta{font-size:10px;padding:4px 8px}.after .cta{font-size:14px;padding:8px 19px}
```

## 產品移植指引

Landing page；不應把所有按鈕放大，也不以尺寸取代清楚文案與可及性。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
