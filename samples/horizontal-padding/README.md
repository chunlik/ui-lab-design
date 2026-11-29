# Horizontal Padding — 水平與垂直內距比例

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Insufficient horizontal padding makes short messages feel cramped.
- **Apply / Avoid:** Buttons or message containers with crowded side edges; avoid rigid ratios or wasting narrow-screen width.
- **Change:** Adjust horizontal padding relative to content and vertical rhythm.
- **Preserve:** Text, container purpose, hit target and responsive width.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Text has adequate breathing room at narrow widths and large type; no clipping or overflow. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

橫向訊息容器通常需要比垂直方向更多內距，避免文字緊貼左右邊界。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 13 項。
- 參考區間約 35.75–39.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 2145–2354。
- 原片觀察：四邊同樣內距 → 水平留白更多。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 四邊同樣內距 | 水平留白更多 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.toasts{display:grid;gap:10px}.toast{background:#252830;color:white;border-radius:8px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:12px;font-size:11px}.toast b{color:#b9d2ff;font-size:10px}.after .toast{padding:8px 16px}
```

## 產品移植指引

通知、按鈕與短訊息；依內容與可及性調整，不硬套比例。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
