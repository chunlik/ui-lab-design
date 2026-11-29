# Interruptible Motion — 動畫途中可以反向

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Cancelling an opening overlay can make it jump to its end before closing.
- **Apply / Avoid:** Interruptible visual transitions; avoid equating visual cancellation with cancelling a committed transaction.
- **Change:** Reverse from the current visual state so latest user intent wins.
- **Preserve:** Real modal state, content, focus, transaction semantics and animation library.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Cancel at several intermediate positions without jumping; closed state and focus restore; repeated input works. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

兩側在開啟面板途中收到相同的取消操作。Before 先完成開啟再關閉，After 從當下位置立即反向收合。

## Standalone 動效控制

- 一般動態偏好維持自動循環；Reduced Motion 初始停在 1100ms（註冊預覽時間）。
- 獨立頁提供單一「播放動效／暫停動效」按鈕，同步控制兩面板既有動畫，暫停保留當下進度。
- 系統改為 Reduced Motion 時停止；放寬偏好不強制重播。`embed=1`、`t` 或 `pause` 查詢參數走原有路徑，不加入此控制。
- 此為 Demo 的可存取性控制，不是目標產品的固定實作或動畫時序要求。僅此樣本已完成候選驗證，不代表全庫無障礙符合性。

## 產品移植指引（先讀）

- 核心行為：產品應使用真實事件及當前動畫位置反向或 retarget，保留當下進度、焦點與狀態；不用固定 250ms 或鎖住操作。支援 reduced motion。
- 適用情境：Bottom sheet、展開收合與可逆轉場；快速重複操作的介面。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 inclusive frame-range 397–436，約略章節區間。
- 約 13.5–14.4s：原片分享面板途中再次點擊，After 反向收起；來源未揭露實作或精確時序。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 時序表與動畫規格

| 時段 | Before | After |
|---|---|---|
| 0–400ms | 關閉 | 關閉 |
| 400–650ms | 600ms 線性開啟的前 250ms | 相同 |
| 650ms | 模擬取消 | 模擬取消，位置連續，立即反向 |
| 650–900ms | 繼續開啟 | 250ms 線性返回關閉 |
| 1000–1300ms | 完整開啟 | 關閉 |
| 1300–1900ms | 延後關閉 | 關閉 |
| 1900–2400ms | 關閉 | 關閉 |
線性只為清楚比較反向速度，不是所有產品的建議 easing。此 Demo 是時間軸模擬，不接收真實點擊。

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 400, 600, 650, 700, 900, 1000, 1100, 1300, 1900, 2400, 2401, 4800]；preview=1100。
- 本 Demo 的驗收場景。對幀及第二輪 live 狀態必須通過。

## 正式產品的實作邊界

產品應使用真實事件及當前動畫位置反向或 retarget，保留當下進度、焦點與狀態；不用固定 250ms 或鎖住操作。支援 reduced motion。 不複製這個示範的循環、假資料或假按鍵。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 15 項（約 55–59s）。影片示範：Library 側欄中途反向。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
