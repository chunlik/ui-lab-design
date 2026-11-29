# Action-specific Labels — 明確的按鈕文案

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Generic action labels do not explain the actual consequence.
- **Apply / Avoid:** Payment, save or confirmation controls; avoid inventing amounts or overlong labels.
- **Change:** Name the real action and include relevant real amount only when useful.
- **Preserve:** Operation, data, localization, accessibility and existing validation.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Label correctly describes the operation; dynamic amount matches actual state; action behavior unchanged. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

按鈕直接描述執行結果，避免含糊的 Submit 或 OK。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 14 項。
- 參考區間約 38.75–42.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 2325–2534。
- 原片觀察：泛用 Submit → 說明實際操作。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 泛用 Submit | 說明實際操作 |

兩個面板固定展示，使用相同遮蔽卡號與虛構到期日 MM/YY；保留 Submit 與 Pay $48.00 的對照。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.input{border:1px solid #d6d9df;border-radius:4px;padding:8px 6px;margin:7px 0;font-size:10px}.wide{display:block;text-align:center}
```

## 產品移植指引

付款、儲存、刪除、確認操作；金額須由真實資料取得。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
