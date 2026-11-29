---
tags: [staging, focus, hierarchy, cards, emphasis]
source-reference: clip-staging-focus (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 3(20-principles-ux-animation（私人參考，未隨附）,0:03.2–0:04.75)
frame-fps: 15
---

# Staging — 一次只給眼睛一件事

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Multiple elements competing for attention can obscure the selected object.
- **Apply / Avoid:** Card selection and expansion; avoid dimming necessary information or hiding actionable alternatives.
- **Change:** Emphasize the selected card while de-emphasizing surrounding cards instead of animating every object equally.
- **Preserve:** Actual selected item, card contents, focus and cancellation behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Selected card is distinguishable, surrounding content remains interpretable, and cancellation restores the correct state. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 2600. These are demonstration observations, not product requirements. V09: .grid top 118px, scale(.82); cursor and ripple use scale .82 at left 106.7px/top 87.6px. The (59,14)px transform in the detailed table is local to the card, not its post-scale screen displacement. Original 2600ms timing remains.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

四張卡片中,只有目標卡放大浮起(1.6x + 大陰影),其餘同步淡出後退——視線被直接引導到主角。Before 是反面教材:全部卡片同時彈起,眼睛不知道看哪裡。

## 產品移植指引（先讀）

- **應移植的行為：**只讓選中的內容成為焦點，其他元素仍需可辨識；依目標佈局計算中心。
- **現行 Demo 時序：**T=2600ms；約 900–1274ms 選中卡移 (59,14)px、scale 1.6，其他 opacity .3／scale .9；92.3–92.4% 近乎瞬間重置，僅供展示。
- **產品驗收：**選取、取消、焦點回復及層級正確；產品不照搬瞬間重置。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:**點擊**(demo 用常駐游標呈現:游標停在目標卡上,900ms 處下壓 = 點擊,同刻觸發動畫)
- 可中斷:否

## 時序表

demo 為 2600ms 循環。動畫段實測,循環頭尾 hold 為重構值。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 目標卡(After) | translate + scale | (0,0) 1 | **(59px, 14px) + 1.6**(移到面板中央) | 380ms | ease-out(cubic-bezier(0.22,1,0.36,1)) | 900ms | z-index 頂層;位移 = 從格位中心到面板中心 |
| 2 | 目標卡(After) | box-shadow | 0 1px 2px rgba(0,0,0,.06) | 0 18px 40px rgba(0,0,0,.2) | 380ms | 同上 | 900ms | 浮起感 |
| 3 | 其餘三卡(After) | opacity + scale | 1 / 1 | 0.3 / 0.9 | 380ms | 同上 | 900ms | 同步後退 |
| 4 | 全部四卡(Before) | scale + rotate | 1 / 0° | 1.08 / ±2–3°(各卡不同)→ 回落 | 380ms | ease-out | 900ms | 同時彈起又同時落回,微旋轉製造混亂感 |
| 5 | 目標卡(Before) | 高亮外框 | 透明 | 實線 2px(暖橘) | 200ms | linear | 1000ms | 落回後仍保留 |
| 6 | 游標(Before) | 尖端停在目標卡中心,點擊下壓 1px | — | — | ~100ms | linear | 900ms | 點擊後不移動(來源 Before 面板全程停在卡上) |
| 7 | 游標(After) | translate | (0,0) | (+168px, +84px)(滑到面板右下) | ~330ms | ease-in-out | 1274ms | 點擊後、長大完成時滑開停住(來源 f_0008→f_0012);循環尾淡出 |
| 8 | 點擊暈圈 | scale + opacity | 0.4 / 0 | 0.7 / 0.35 → 1.3 / 0 | ~220ms | ease-out | 900ms | 灰色柔圓,點擊瞬間出現(來源 f_0005) |
| 9 | 全元素 | 循環重置 | 焦點態 | 靜止 | 約 2.6ms | ease | 2399.8ms | 展示用近乎瞬間歸位，非產品退出規格 |

- 動畫段實測:靜止 0:03.2 → 中段 0:03.43 → 定格 0:03.6,故取 380ms
- After 定格:目標卡中心 ≈ 面板中心,約原尺寸 1.55–1.65 倍;鄰卡 opacity 讀數 ~0.25–0.35

## 逐幀觀察(原始參考幀（未隨附） @15fps,幀 n = 3.15 + (n-1)/15 秒)

- f_0001–f_0003(0:03.22–3.28):兩面板皆靜止 2×2 網格,游標已停在目標卡上
- f_0005(0:03.42):點擊暈圈可見;Before 四卡全部浮起帶陰影、各帶微旋轉;After 目標卡已放大且正移向面板中央、鄰卡變淡
- f_0008(0:03.62):定格。Before 目標卡帶高亮框、其餘落回,游標留在卡上;After 主角卡中心 ≈ 面板中心、~1.6x + 大陰影、鄰卡 ~0.3,游標開始滑離
- f_0012(0:03.87):After 游標已滑到面板右下角停住
- f_0009–f_0023:hold 狀態不變
- 0:04.73 剪進原則 4

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 目標卡 `transform: translate(59px,14px) scale(1.6)` + `box-shadow` 同步過渡 380ms;鄰卡 `opacity:.3; transform:scale(.9)` |
| Motion (React) | 目標卡 `animate={{ x:59, y:14, scale:1.6 }}`,鄰卡 `animate={{ opacity:0.3, scale:0.9 }}`,同一 trigger |
| Reanimated | 目標 `withSpring({x:59,y:14,scale:1.6},{damping:20,stiffness:260})`;鄰卡同參數同步驅動 opacity/scale |

## 可複用的部分

- 任何「多選一」的瞬間:hover 卡片列、選擇頭像/主題、onboarding 高亮唯一 CTA
- 公式:主角**移向面板視覺中心** + 放大 1.3–1.6x + 陰影加深 + z 頂層;其餘全部 opacity → 0.3 且 scale → 0.9,同一時間線同步進行
- 對比關鍵:不是「主角動」,而是「主角動 + 其他全部退位」——兩者一起做才有 staging
- 點擊感 = 100ms 游標下壓 + 灰色暈圈,成本極低;點擊後游標滑開停住,讓畫面焦點完全交給長大的卡
- 對幀驗證:`index.html?t=1300&pause=1` 應呈現定格焦點態(卡在中央);`?t=1750&pause=1` After 游標應在右下角、Before 游標仍在卡上

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
