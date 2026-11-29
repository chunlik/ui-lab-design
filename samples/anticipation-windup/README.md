---
tags: [card, gallery, anticipation, motion-path]
source-reference: 19-ux-animation-principles-reference (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 2(20-principles-ux-animation（私人參考，未隨附）,0:02–0:03.2)
frame-fps: 15
---

# Anticipation — 卡片切換前的預備動作

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A directional card exit can feel abrupt without a preparatory cue.
- **Apply / Avoid:** Occasional directional card transitions; avoid added wind-up for frequent actions or reduced motion.
- **Change:** Briefly move opposite the exit direction before departure; separate overlapping caption handoff during a reset if the product has one.
- **Preserve:** Photo content, actual selection, direction and existing layout.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Wind-up opposes exit; repeated input resolves correctly; outgoing and incoming captions never form a double image. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. V01: during the 1680–2000ms reset, the back caption fades from about 1680.48 to 1840.08ms, and the front caption returns from about 1840.08 to 2000ms. These are caption-local opacity keyframes, not composite pixel opacity. Original slide and photo crossfade remain unchanged. Do not import the superseded paper-plane example. Historical/Superseded sections below are archival only, not current parameters.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

比較相片卡片直接離場，或先短暫向反方向移動再離場。

## 產品移植指引
低頻、具方向感的卡片轉換；頻繁操作不必刻意延遲。 使用真實事件與狀態，展示循環/假資料不得照搬。

## 來源
19 UX & Animation Principles（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 frame 190–214（約略視窗）。現行參數為重製教學估計，非原片量測。**保留原 README 的歷史來源及其舊版參數，標示為 superseded；舊版內容由 Git 歷史追溯。**

## 時序與設計
循環 2400ms；代表幀 1100ms。400–500ms After 左移8px、旋轉−3°；500–900ms 雙側向右離場至145px，下一張相片可見；1680–2000ms 展示重置。離場卡片故意在 deck 內遮罩。

## 對幀
`?embed=1&t=<ms>&pause=1`：0, 400, 500, 700, 900, 1100, 1680, 2000, 2400, 2401, 4800。正式整合前確認 reset、second cycle live、reduced motion。

## 版面
678×226 embed；兩面板各310×190，stage top38/bottom4；244×136近距視窗；窄版直排。

---

## Superseded (Legacy Demo: 紙飛機蓄力)

> 以下為原版內容，已被上述新版取代。保留供歷史追溯與來源比對。

### 觸發
- 事件:自動循環(1500ms;出畫後空檔 ~200ms(off-screen 行程計入),循環無死區;主角 64px)
- 可中斷:否

### 時序表 (Legacy, T=1500ms)
來源片段在 0:03.18 處剪進下一原則,飛行只拍到一半;飛行全程時長為估計,其餘為實測。demo 為 1500ms 循環,兩面板同一時刻起飛;出畫後 120ms 空檔即歸位重進,循環無死區。2026-11-22 主角尺度修正:plane 46→64px。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | plane(兩面板) | opacity | 1→0→1 | 1 | — | linear | 73–78% | 75% 淡出完成，76% 歸位，78% 淡入完成 |
| 2 | plane(After) | translate(-24px, 7px) + rotate -16° | 靜止 | 後拉姿態 | 200ms | ease-out `cubic-bezier(.33,1,.68,1)` | 400ms | 機頭上抬蓄力;基礎機頭朝向另計(圖標本身轉 -34°,wind-up 後總朝向約 -50°) |
| 3 | plane(After) | 後拉姿態保持 | — | — | ~0ms | — | 600ms | 拉滿即射 |
| 4 | plane(兩面板) | translate(x,y) | (0,0) | (+380px, -150px)(出右上角) | 420ms | 強 ease-in(加速) | 600ms | 同時起飛,**斜向右上約 -20°**,不是水平 |
| 5 | speed lines | opacity | 0 | 1 | 60ms | linear | 600ms | 3 條斜線出現在機尾左下 |
| 6 | 全面板 | 出畫後空檔 | — | — | ~200ms | — | 966ms | 可視離場(64%)起算:75% 淡出、76% 隱形歸位、78% 淡入完成;off-screen 行程也算空窗 |

- Before:無 #2/#3,直接從靜止起飛
- 加速 easing:實測起飛首 100ms 位移小、尾段大;CSS 對照 `cubic-bezier(0.5, 0, 0.85, 0.4)`
- 後拉方向 = 面向的反向(往左下),旋轉為機頭再抬高 ~12°

### 逐幀觀察(原始參考幀（未隨附） @15fps,幀 n = 1.95 + (n-1)/15 秒) (Legacy)
- f_0006–f_0007(0:02.30–2.37):淡入,灰色漸深,位置不動
- f_0013(0:02.77):兩面板同姿靜止,機頭朝右上 ~40°
- f_0015–f_0016(0:02.89–2.96):After 已後拉+機頭上抬;Before 原地不動
- f_0018(0:03.09):兩面板同時在飛行中、速度線出現;After 仍帶少量上抬角
- f_0019(0:03.16):來源剪點,飛行未拍完

### 移植對照 (Legacy)
| 框架 | 關鍵寫法 |
|------|----------|
| CSS | wind-up: `transform: translate(-24px,7px) rotate(-16deg)` 約 200ms ease-out;起飛: translateX 大位移 + `cubic-bezier(0.5,0,0.85,0.4)` |
| Motion (React) | sequence: `animate={{ x:[0,-24,380], rotate:[0,-16,0] }}` `times:[0,0.45,1]` |
| Reanimated | `withDelay(220, withSequence(withTiming(-24,{duration:200,easing:Easing.bezier(.33,1,.68,1)}), withTiming(380,{duration:420,easing:Easing.bezier(.5,0,.85,.4)})))` |

### 可複用的部分 (Legacy)
- 任何「朝某方向發射」的瞬間:傳送訊息(紙飛機/送出鍵)、分享面板彈出、返回頂部
- 公式:沿運動反方向後拉 5–8% 距離 + 反向旋轉 10–15°,蓄力 ~200ms,停頓 ≤100ms 後加速射出
- 軌跡不必水平:來源是斜向右上出畫(約 -20°),後拉方向取運動的反向(左下)
- 速度線是廉價但有效的加成:起飛瞬間才出現,跟著主體一起飛
- 對幀驗證:`index.html?t=850&pause=1` 應呈現 After 後拉、Before 靜止;`?t=1060&pause=1` 兩邊都在斜向飛行

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 7 項。原片卡片進一步操作前先短暫預備，強調動作方向。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 7 項（約 26–30s）。影片示範：訊息送出前預備動作。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
