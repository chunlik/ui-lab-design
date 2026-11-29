# Persistent Field Labels — 保留表單欄位標籤

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Placeholder-only fields lose their meaning once filled.
- **Apply / Avoid:** Forms missing persistent labels; avoid duplicating an existing visible associated label.
- **Change:** Provide a persistent visible field label and use placeholder only as an optional hint.
- **Preserve:** Inputs, validation, data, submission and accessible association.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Empty and filled fields retain labels; accessible names, errors and keyboard behavior remain correct. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

輸入欄位使用持續可見的標籤，避免使用者填寫後失去欄位意義。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 11 項。
- 參考區間約 29.75–33.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 1785–1994。
- 原片觀察：輸入後提示消失 → 欄位標籤持續可見。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 輸入後提示消失 | 欄位標籤持續可見 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.form{padding:8px}.form .field{margin:3px 0}.field label{font-size:10px;color:#4e5661;display:block;margin:0 0 2px;visibility:hidden}.after .field label{visibility:visible}.input{border:1px solid #d6d9df;border-radius:4px;padding:4px 8px;font-size:11px}.wide{display:block;text-align:center;margin-top:5px}
```

## 產品移植指引

表單；正式產品用 label/for 或適當的可存取名稱，placeholder 只作提示。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
