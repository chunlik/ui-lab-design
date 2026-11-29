# Dropdown Entry Easing — 進場緩動比較

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A slow-starting menu entry can delay perceived feedback.
- **Apply / Avoid:** Small dropdowns or popovers; avoid imposing the same curve on exits or physical gestures.
- **Change:** Use a faster initial response with a suitable ease-out entry while keeping a comparable total duration.
- **Preserve:** Menu contents, trigger, focus, dismissal and target geometry.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Early movement/visibility responds promptly; final position is correct; exit behavior remains appropriate. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一個下拉選單以相同 240ms 進場，比較 ease-in 與 ease-out；後者在最初一段更快提供視覺回饋。

## 產品移植指引（先讀）

- 核心行為：以真實 open 狀態驅動；兩邊相同時長，進場以 ease-out 為起點，支援中斷及 reduced motion。
- 適用情境：小型浮層、選單與提示進場；退場、物理手勢及長轉場不套用絕對規則。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：three-animation-rules-reference，未隨附），30fps，零起始 inclusive frame-range 78–221，約略章節區間。
- 原片 Rule 1 展示 ease-in vs ease-out 並稱後者感覺更快；曲線控制點未明示。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 時序表與動畫規格

| 時段 | 動作 |
|---|---|
| 0–400ms | 關閉 |
| 400–640ms | opacity 0→1、Y -6→0；Before CSS ease-in、After CSS ease-out |
| 640–1300ms | 開啟停留 |
| 1300–1500ms | 同樣 ease-in 退場 |
| 1500–2000ms | 關閉 |

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 400, 520, 640, 900, 1300, 1500, 2000, 2001, 4000]；preview=900。
- 本 Demo 的驗收場景。對幀及第二輪 live 狀態必須通過。

## 正式產品的實作邊界

以真實 open 狀態驅動；兩邊相同時長，進場以 ease-out 為起點，支援中斷及 reduced motion。 不複製這個示範的循環、假資料或假按鍵。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
