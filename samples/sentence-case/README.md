# Sentence Case — 句首大寫

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Title casing every English label can make controls harder to read naturally.
- **Apply / Avoid:** English interface copy; avoid altering brand/proper-name casing or other languages' rules.
- **Change:** Use sentence case for appropriate ordinary English labels.
- **Preserve:** Meaning, translations, proper names, accessibility and action semantics.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Labels follow locale conventions; proper names retain exact casing; no copy meaning changes. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

英文介面標籤優先採句首大寫，使文案更接近日常閱讀。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 8 項。
- 參考區間約 20.75–24.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 1245–1454。
- 原片觀察：Title Case → Sentence case。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| Title Case | Sentence case |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.row{margin:5px 0;padding:4px 0;border-bottom:1px solid #eee}.save{font-size:10px}
```

## 產品移植指引

適合英文設定、按鈕、表單；專有名詞與品牌名稱保留其正式大小寫。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
