# Headline Line Height — 標題行高

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** Loose line spacing can make a multiline heading feel disconnected.
- **Apply / Avoid:** Large multiline headlines; avoid copying Latin typography to all languages or body text.
- **Change:** Use a restrained tighter heading line height only where glyphs remain clear.
- **Preserve:** Text, font, semantics, locale and enlarged type behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** No glyph collision or clipping across wraps, languages and text scaling; body line height stays unchanged. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

多行大標題可使用較緊的行高，維持標題整體感；內文行高不必跟著縮小。

## 來源與界線

- 原片：`practical-design-tips-reference（私人參考，未隨附）`；20 Practical Design Tips，第 6 項。
- 參考區間約 14.75–18.23s（含相鄰幀供核對，非精確切鏡）；60fps，frame 885–1094。
- 原片觀察：標題行距過鬆 → 標題行距緊湊。尺寸與顏色為 UI-Lab 教學重製值，而非原作者完整參數。

## 比較規格

| Before | After |
|---|---|
| 標題行距過鬆 | 標題行距緊湊 |

兩個面板固定展示。**沒有動畫、easing、過衝、循環或重設。** `?embed=1` 為 678×226，面板 310×190；`?t=0&pause=1` 和任意 t 的結果完全相同。375px 獨立頁面直排。

實作 CSS（重製值）：
```css
.paper .headline{font-size:18px;line-height:1.55;letter-spacing:-.35px}.after .paper .headline{line-height:1.12}.copy{font-size:11px;line-height:1.5;margin:8px 0 0}
```

## 產品移植指引

適合大字級標題；中文、多語系與可及性放大時需避免文字碰撞。

只移植 After 所示的設計修正，沿用目標產品內容、配色、平台規範、可及性與真實互動。不要複製教學假資料、Before/After 外框或新增動畫。

## 驗收

- 原開發驗收紀錄（未隨附） 驗證本項 Before/After 差異、固定狀態與零動畫。
- 320/375/768/1280/1920 檢查閱讀、裁切、尺寸及換行。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
