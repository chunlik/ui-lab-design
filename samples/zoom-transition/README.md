# Zoom — 縮放轉場

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Opening detail abruptly can obscure its relationship to the selected item.
- **Apply / Avoid:** Grid-to-detail or photo detail transitions; avoid large decorative scaling without spatial meaning.
- **Change:** Expand the detail with meaningful origin/scale; hand off header text independently of image zoom.
- **Preserve:** Actual image identity, page count, grid state, focus and return destination.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Headers never overlap; detail corresponds to selected item; reverse/cancel restores the correct position. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. V03: v03Overview/v03Detail use linear local header opacity handoffs at 400–550 / 550–700ms and 1300–1450 / 1450–1600ms. The original image zoom and 2000ms cycle remain. The midpoint can briefly lack a header.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 設計目的

從選取項目的位置展開新畫面，利用縮放及透明度建立由小到大的連續感。

適用情境：適合從相簿或卡片格狀清單打開內容；避免無意義的大幅縮放，尊重減少動態設定。

## 產品移植指引（先讀）

- 由實際導覽／開合狀態觸發；不複製固定展示框、固定循環、假資料或 Before/After。
- 整個 Detail 畫面以 50% 28% 為 transform-origin，scale .72→1、opacity 0→1；不是單一共享圖片。
- 返回、取消、重複觸發及系統減少動態效果須由目標框架處理。減少動態時可直接切換或採短淡化。
- Demo 的尺寸、色彩及時序為重製設定，不是原作者精確參數。

## 本版展示情境

相片網格 → 單張預覽（相簿 · 深灰）。這是為提高可讀性而設計的原創示範介面，並非來源影片的視覺還原。Before 與 After 使用同一主題、資料及最終狀態，只比較轉場。

## 來源與逐幀觀察

原始檔 `transition-styles-reference（私人參考，未隨附）`。30fps、720×1280、360 decoded video frames。原片標題 Transition Styles。

- 參考區間 n0=90–n1=119（零起算、含兩端，近似聚焦段）。
- 參考幀：106, 111, 116。n106–116：約 333ms，Detail 逐漸放大並變清楚；原片小視窗與聚焦動畫使精確 scale 難以量測。
- 原片 easing、精確尺寸及回彈不可唯一反推；以下為 UI-Lab 重製規格，過衝 0px。

## 觸發與現行 Demo 時序

T=2000ms，Before 在 400ms/1300ms 直接切換，After 平滑進出。

| 區間 | 狀態 | 時長 | easing |
|---|---|---:|---|
| 0–400 | Explore | 400ms | hold |
| 400–700 | 進場 | 300ms | `cubic-bezier(0,0,.2,1)` |
| 700–1300 | Detail | 600ms | hold |
| 1300–1600 | 返回 | 300ms | `cubic-bezier(.4,0,1,1)` |
| 1600–2000 | Explore | 400ms | hold |

整個 Detail 畫面以 50% 28% 為 transform-origin，scale .72→1、opacity 0→1；不是單一共享圖片。

## 版面與驗收

依 `本 Demo 版面契約`：embed 678×226；兩 panel 310×190；stage 148px 高；局部介面框 244×136，內容區 242×134。375px 直排，桌面橫排。介面框內揭露、出入畫為有意裁切，面板文字不可裁切。

對幀：0, 399, 400, 475, 550, 700, 900, 1300, 1450, 1600, 1999, 2000, 2001, 4000ms（`?embed=1&t=...&pause=1`）。

本 Demo 的驗收場景；原開發驗收紀錄（未隨附） 驗證進場、回程、循環及第二輪 live 狀態。截圖另須人工檢查。

## 框架移植

CSS 可參考本頁 keyframes；React Motion 可使用現有 animate / transition，React Native 可用現有 Reanimated 或原生導航 API 實作等效狀態及曲線。以上不是跨框架已測試程式碼，勿增加不必要依賴。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
