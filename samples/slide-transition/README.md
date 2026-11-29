# Slide — 滑動轉場

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** An abrupt hierarchical navigation change can obscure forward/back relationships.
- **Apply / Avoid:** List-to-detail or layered navigation; avoid forcing directional motion on unrelated same-level views.
- **Change:** Use opposite directional movement for forward and back consistent with the platform.
- **Preserve:** Navigation history, real destination, list scroll position and focus.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Forward/back directions match the hierarchy; cancel and back restore actual state and focus. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 設計目的

進入下一層頁面時，內容沿水平方向滑入；返回時沿反方向滑出，讓使用者感覺到導覽的前後關係。

適用情境：適合由清單進入詳情、階層式導覽及返回上一頁；依平台慣例決定方向。

## 產品移植指引（先讀）

- 由實際導覽／開合狀態觸發；不複製固定展示框、固定循環、假資料或 Before/After。
- Detail translateX 100% → 0；Explore 保持原位；返回 Detail 向右滑出。裁切只限介面框內。
- 返回、取消、重複觸發及系統減少動態效果須由目標框架處理。減少動態時可直接切換或採短淡化。
- Demo 的尺寸、色彩及時序為重製設定，不是原作者精確參數。

## 本版展示情境

郵件清單 → 郵件內容（郵件 · 淺藍白）。這是為提高可讀性而設計的原創示範介面，並非來源影片的視覺還原。Before 與 After 使用同一主題、資料及最終狀態，只比較轉場。

## 來源與逐幀觀察

原始檔 `transition-styles-reference（私人參考，未隨附）`。30fps、720×1280、360 decoded video frames。原片標題 Transition Styles。

- 參考區間 n0=30–n1=59（零起算、含兩端，近似聚焦段）。
- 參考幀：34, 39, 45。n34–45：約 367ms，Detail 向右離場，露出 Explore；此重點片段主要展示返回方向。
- 原片 easing、精確尺寸及回彈不可唯一反推；以下為 UI-Lab 重製規格，過衝 0px。

## 觸發與現行 Demo 時序

T=2000ms，Before 在 400ms/1300ms 直接切換，After 平滑進出。

| 區間 | 狀態 | 時長 | easing |
|---|---|---:|---|
| 0–400 | Explore | 400ms | hold |
| 400–720 | 進場 | 320ms | `cubic-bezier(.4,0,.2,1)` |
| 720–1300 | Detail | 580ms | hold |
| 1300–1620 | 返回 | 320ms | `cubic-bezier(.4,0,.2,1)` |
| 1620–2000 | Explore | 380ms | hold |

Detail translateX 100% → 0；Explore 保持原位；返回 Detail 向右滑出。裁切只限介面框內。

## 版面與驗收

依 `本 Demo 版面契約`：embed 678×226；兩 panel 310×190；stage 148px 高；局部介面框 244×136，內容區 242×134。375px 直排，桌面橫排。介面框內揭露、出入畫為有意裁切，面板文字不可裁切。

對幀：0, 399, 400, 480, 560, 720, 900, 1300, 1460, 1620, 1999, 2000, 2001, 4000ms（`?embed=1&t=...&pause=1`）。

本 Demo 的驗收場景；原開發驗收紀錄（未隨附） 驗證進場、回程、循環及第二輪 live 狀態。截圖另須人工檢查。

## 框架移植

CSS 可參考本頁 keyframes；React Motion 可使用現有 animate / transition，React Native 可用現有 Reanimated 或原生導航 API 實作等效狀態及曲線。以上不是跨框架已測試程式碼，勿增加不必要依賴。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
