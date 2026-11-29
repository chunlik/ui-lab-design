# Separate Delete from Save — 分隔破壞性操作

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Adjacent delete and save actions increase accidental activation risk.
- **Apply / Avoid:** Edit dialogs with destructive and constructive actions; avoid relying on spacing alone for irreversible deletion.
- **Change:** Separate the destructive action from save and clarify its role.
- **Preserve:** Actual actions, permissions, confirmation/undo and keyboard order.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Delete and save are distinct; irreversible action has appropriate safeguard; save remains easy to find. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

將刪除與儲存分開，降低誤點相鄰操作的機率。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 5 項。
- 參考區間約 11.75–15.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 705–914。
- 原片觀察：刪除靠近儲存 → 破壞性操作分離。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 刪除靠近儲存 | 破壞性操作分離 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.actions{display:flex;gap:5px;justify-content:flex-end;margin-top:15px}.after .delete{margin-right:auto;color:#923c3c}
```

## 產品移植指引

適合編輯視窗；不可逆操作仍需確認或可復原機制。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
