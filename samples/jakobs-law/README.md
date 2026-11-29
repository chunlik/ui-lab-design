---
tags: [jakobs-law, familiarity, layout, shop, expectations]
source-reference: clip-jakobs-law (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 19(20-principles-ux-animation（私人參考，未隨附）,0:24.45–0:25.75)
frame-fps: 30
---

# Jakob's Law — 使用者活在別的 app 裡

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Unfamiliar placement of routine controls can make users search unnecessarily.
- **Apply / Avoid:** Common navigation and familiar platform actions; avoid overriding established product conventions without evidence.
- **Change:** Place the relevant action in a recognizable location consistent with the target interface.
- **Preserve:** Actual destination, action semantics, accessibility and other navigation.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Users can locate and invoke the same action; existing platform and product navigation remains coherent. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

找購物車:Before 的購物車藏在左下(創新配置),游標直奔右上角的直覺位置、撲空停頓後才往下掃到車(2026-11-22:移除原本的 ? 說明泡泡——那是憑空發明的元件,且游標已找到車時它還掛著,故事不乾淨;找到的瞬間改為購物車橙色底光回饋);After 用熟悉配置(購物車右上+角標),游標一次命中。省下的是「重新學習」的成本。

## 產品移植指引（先讀）

- **應移植的行為：**沿用目標產品與平台熟悉的操作慣例，除非有經驗證的改善理由。
- **現行 Demo 時序：**T=1600ms；約 150–501ms 尋找右上角，Before 停到 672ms，再移到 832ms；After badge 約 501–640ms 彈入。
- **產品驗收：**保留真實導覽與操作位置；不移植展示游標或假購物數量。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:游標找購物車(循環 demo)
- 可中斷:否

## 時序表

demo 為 1600ms 循環。游標移動 ~350ms 為來源讀數。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 游標(Before)第一段 | translate | (-60px,-10px) | 右上角(直覺位置,撲空) | 350ms | ease-out | 150ms | 直覺位置,卻沒有購物車 |
| 2 | novel 購物車底光(Before) | background | 透明 | 橙 28% | 120ms | ease-out | 832ms | 52% 游標落下後彈出 = 「找到了」的回饋(取代原本的 ? 泡泡) |
| 3 | 游標(Before)第二段 | translate | 右上角 | 左下 novel 購物車 (34,156) | 160ms | ease | 672ms | 停頓 172ms 後才往下找 = 額外 travel,學習成本可視化(2026-11-22 補上,原本故事只有「撲空」沒有「找到」) |
| 4 | 游標(After) | translate | (-60px,-10px) | 右上角購物車 | 350ms | ease-out | 150ms | 一次命中 |
| 5 | 購物車角標(After) | scale+opacity | 0 | 1 | 約 139ms | cubic-bezier(.34,1.56,.64,1) | 約 501ms | 曲線產生過衝，非固定 1.25 keyframe |
| 6 | 全部 | 循環重置 | — | — | hold ~500ms | — | — | |

- 佈局:Before = logo 右上、購物車左下;After = logo 左上、購物車右上(角標)

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0005(0–0.17s):游標在中央
- f_0006–f_0017(0.2–0.57s):兩游標同步奔向右上角
- f_0018–f_0028(0.6–0.93s):After 購物車角標彈出;Before 游標落到左下 novel 購物車,底光彈出
- f_0029+:hold(游標停在各自找到的購物車上);循環重置

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 游標位移動畫;角標 `scale` 過衝彈出 |
| Motion (React) | `animate={{ scale:[0,1.25,1] }}` |
| Reanimated | `withSpring(1,{damping:12})` |

## 可複用的部分

- 一切導航決策:購物車、搜尋、頭像、設定的擺位
- 公式:破例要付學習成本;要創新,創新在產品價值,不在購物車的位置
- 對幀驗證:`index.html?t=900&pause=1` After 購物車應有角標、Before 游標應停在左下 novel 購物車上且底光已亮;`?t=560&pause=1` Before 游標停在右上撲空處(直覺位置上是 logo,不是車)

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
