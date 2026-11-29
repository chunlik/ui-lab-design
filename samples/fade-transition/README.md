# Fade — 淡化轉場

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Same-level content has no meaningful spatial direction and competing labels can overlap.
- **Apply / Avoid:** Tabs and range switches; avoid using fade to hide real loading or where spatial navigation is essential.
- **Change:** Use opacity for the view transition; hand off outgoing and incoming metric labels without overlap while charts crossfade.
- **Preserve:** Real values, layout, chart geometry, selection and accessible status.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Initial/final values match selected range; number/unit labels never double; rapid switches and reduced motion work. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. V02: v02Daily/v02Weekly use linear local opacity handoffs at 400–550 / 550–700ms and 1300–1450 / 1450–1600ms. The original chart/screen crossfade and 2000ms cycle remain. The midpoint can briefly lack a metric label.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## Standalone 動效控制

- 一般動態偏好維持自動循環；Reduced Motion 初始停在 900ms（註冊預覽時間）。
- 獨立頁提供單一「播放動效／暫停動效」按鈕，同步控制兩面板既有動畫，暫停保留當下進度。
- 系統改為 Reduced Motion 時停止；放寬偏好不強制重播。`embed=1`、`t` 或 `pause` 查詢參數走原有路徑，不加入此控制。
- 此為 Demo 的可存取性控制，不是目標產品的固定實作或動畫時序要求。僅此樣本已完成候選驗證，不代表全庫無障礙符合性。

## 設計目的

新畫面以透明度逐漸出現，而不是突然切換；適合沒有明確空間方向的內容切換。

適用情境：適合分頁、設定頁、同層級內容切換；不要用淡化掩蓋載入延遲。

## 產品移植指引（先讀）

- 由實際導覽／開合狀態觸發；不複製固定展示框、固定循環、假資料或 Before/After。
- Detail opacity 0→1，Explore 在 Detail 下方保持原位；返回 opacity 1→0。兩頁幾何不變。
- 返回、取消、重複觸發及系統減少動態效果須由目標框架處理。減少動態時可直接切換或採短淡化。
- Demo 的尺寸、色彩及時序為重製設定，不是原作者精確參數。

## 本版展示情境

今日步數 → 本週步數（活動儀表板 · 鼠尾草綠）。這是為提高可讀性而設計的原創示範介面，並非來源影片的視覺還原。Before 與 After 使用同一主題、資料及最終狀態，只比較轉場。

## 來源與逐幀觀察

原始檔 `transition-styles-reference（私人參考，未隨附）`。30fps、720×1280、360 decoded video frames。原片標題 Transition Styles。

- 參考區間 n0=60–n1=89（零起算、含兩端，近似聚焦段）。
- 參考幀：65, 71, 76。n65–76：約 367ms，Explore 逐漸被 Detail 取代；沒有明顯的大幅位移。
- 原片 easing、精確尺寸及回彈不可唯一反推；以下為 UI-Lab 重製規格，過衝 0px。

## 觸發與現行 Demo 時序

T=2000ms，Before 在 400ms/1300ms 直接切換，After 平滑進出。

| 區間 | 狀態 | 時長 | easing |
|---|---|---:|---|
| 0–400 | Explore | 400ms | hold |
| 400–700 | 進場 | 300ms | `cubic-bezier(.4,0,.2,1)` |
| 700–1300 | Detail | 600ms | hold |
| 1300–1600 | 返回 | 300ms | `cubic-bezier(.4,0,.2,1)` |
| 1600–2000 | Explore | 400ms | hold |

Detail opacity 0→1，Explore 在 Detail 下方保持原位；返回 opacity 1→0。兩頁幾何不變。

## 版面與驗收

依 `本 Demo 版面契約`：embed 678×226；兩 panel 310×190；stage 148px 高；局部介面框 244×136，內容區 242×134。375px 直排，桌面橫排。介面框內揭露、出入畫為有意裁切，面板文字不可裁切。

對幀：0, 399, 400, 475, 550, 700, 900, 1300, 1450, 1600, 1999, 2000, 2001, 4000ms（`?embed=1&t=...&pause=1`）。

本 Demo 的驗收場景；原開發驗收紀錄（未隨附） 驗證進場、回程、循環及第二輪 live 狀態。截圖另須人工檢查。

## 框架移植

CSS 可參考本頁 keyframes；React Motion 可使用現有 animate / transition，React Native 可用現有 Reanimated 或原生導航 API 實作等效狀態及曲線。以上不是跨框架已測試程式碼，勿增加不必要依賴。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
