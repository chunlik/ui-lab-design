# Dropdown Edge Flip — 選單邊界自動翻轉

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** A menu opening toward a nearby boundary can hide choices.
- **Apply / Avoid:** Dropdowns near viewport or container edges; avoid always flipping regardless of available space.
- **Change:** Choose opening direction from available space and constrain height with internal scrolling if needed.
- **Preserve:** Option order, selection, focus, trigger relation and scroll behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** All options remain reachable above or below; resize and scroll recompute placement; no inaccessible clipping. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

下拉選單靠近可視區域底端時，應根據可用空間改變展開方向，避免最後幾個選項被裁切。

## 產品移植指引（先讀）

- 核心行為：測量 anchor 與可視邊界；優先選擇能容納內容的方向，空間仍不足時設 max-height、scroll，必要時使用現有定位庫的 flip/shift/size。不要硬編固定 top/bottom。
- 適用情境：靠近 viewport、捲動容器或彈窗邊界的選單；上下皆不足時限制高度並允許選單內捲動。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：perfect-dropdown-reference，未隨附），30fps，零起始 inclusive frame-range 385–645，約略章節區間。
- 原片 Rule 2 先顯示向下開啟遭邊界裁切，再向上開啟。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 比較規格

Before 選單往下超出 124px 模擬 viewport，故選項有意被遮罩；After 保留 anchor 同一座標，向上展開且 4 項完整。底部說明在 viewport 外但 panel 內。

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 1, 1000]；preview=0。
- 本 Demo 的驗收場景。零動畫、固定 DOM 與樣式必須通過。

## 正式產品的實作邊界

測量 anchor 與可視邊界；優先選擇能容納內容的方向，空間仍不足時設 max-height、scroll，必要時使用現有定位庫的 flip/shift/size。不要硬編固定 top/bottom。 不複製這個示範的循環、假資料或假按鍵。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
