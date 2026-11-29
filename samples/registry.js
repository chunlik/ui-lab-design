// Single metadata source. Classic script for file://; CommonJS for development tools.
(function(root){
  const registry = [
  {
    "id": "squash-stretch-impact",
    "nm": "Squash & Stretch — 分段選擇器的彈性形變",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "squash-stretch",
      "tabs",
      "scale"
    ],
    "ds": "比較固定寬度移動與拉伸、抵達時壓縮、反向過衝及回穩；文字維持原尺寸。",
    "use": "分段選擇器、滑動選中指示器；不要延遲真實選取。",
    "number": 1,
    "keywords": [
      "squash-stretch",
      "dock",
      "impact",
      "drop",
      "weight",
      "tabs",
      "scale"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1100,
    "checkTimes": [
      0,
      400,
      550,
      730,
      850,
      940,
      1000,
      1100,
      1680,
      1830,
      2010,
      2130,
      2220,
      2280,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 94,
        "n1": 129
      }
    }
  },
  {
    "id": "anticipation-windup",
    "nm": "Anticipation — 卡片切換前的預備動作",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "card",
      "gallery",
      "anticipation",
      "motion-path"
    ],
    "ds": "比較相片卡片直接離場，或先短暫向反方向移動再離場。",
    "use": "低頻、具方向感的卡片轉換；頻繁操作不必刻意延遲。",
    "number": 2,
    "keywords": [
      "wind-up",
      "paper-plane",
      "send",
      "anticipation",
      "launch",
      "windup",
      "card",
      "gallery"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1100,
    "checkTimes": [
      0,
      400,
      500,
      700,
      900,
      1100,
      1680,
      2000,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 190,
        "n1": 214
      }
    }
  },
  {
    "id": "pose-to-pose",
    "nm": "Pose to Pose — 先定姿態,再補中間",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "keyframes",
      "motion-path"
    ],
    "ds": "先決定動畫的起點、關鍵姿態與終點，再補上中間的動作，能讓軌跡與節奏更容易控制。示範用方塊的弧形移動、殘影和時間軸呈現這個過程。",
    "use": "適合拖曳重排、跨區域移動及需要精心安排的轉場。",
    "number": 3,
    "keywords": [
      "pose-to-pose",
      "key-poses",
      "arc",
      "path",
      "timeline"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-pose-to-pose",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "follow-through",
    "nm": "Follow Through — 不同時停",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "notification",
      "overshoot",
      "secondary-motion"
    ],
    "ds": "主體停下時，內部元素可以再延續一小段動作，讓整體停得更自然。示範中，通知卡滑入後，頭像與文字略微向前移動，再回到定位。",
    "use": "適合通知卡片、彈出視窗或具有多層內容的進場動畫。",
    "number": 4,
    "keywords": [
      "follow-through",
      "notification",
      "toast",
      "settle",
      "stagger",
      "follow"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-follow-through",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "slow-in-slow-out",
    "nm": "Slow In & Slow Out — 開關的加減速",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "easing",
      "duration",
      "settings"
    ],
    "ds": "相同152px位移與700ms時長，對照等速與較明顯的加減速曲線；下方標記使用相同曲線的等時間取樣。",
    "use": "Toggle、滑塊及位移；等速進度不必使用緩動。",
    "number": 5,
    "keywords": [
      "slow-in-out",
      "ghosts",
      "easing",
      "timing",
      "linear",
      "settings"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1200,
    "checkTimes": [
      0,
      400,
      487,
      575,
      750,
      925,
      1013,
      1100,
      1200,
      1600,
      1775,
      1950,
      2125,
      2300,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 238,
        "n1": 274
      }
    }
  },
  {
    "id": "moving-in-arcs",
    "nm": "Moving in Arcs — 快捷選單沿弧線展開",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "menu",
      "motion-path",
      "positioning"
    ],
    "ds": "同樣的快捷操作從加號展開至相同終點；比較直線與彎曲路徑。",
    "use": "快捷選單、浮動操作；路徑應服務辨識，避免遮擋或過度移動。",
    "number": 6,
    "keywords": [
      "arcs",
      "path",
      "offset-path",
      "add-to-cart",
      "arc",
      "cart",
      "throw",
      "menu",
      "positioning"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1100,
    "checkTimes": [
      0,
      400,
      600,
      800,
      1100,
      1680,
      2080,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 324,
        "n1": 352
      }
    }
  },
  {
    "id": "secondary-action",
    "nm": "Secondary Action — 主角的支援演出",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "button",
      "success",
      "secondary-motion"
    ],
    "ds": "適度的輔助動畫能強化主要動作，而不搶走焦點。示範中，儲存成功除了顯示勾號，還有短暫的橙色光圈與散開的小火花，讓完成回饋更鮮明。",
    "use": "適合儲存成功、任務完成等重要回饋；輔助效果應保持節制。",
    "number": 7,
    "keywords": [
      "secondary-action",
      "button",
      "feedback",
      "sparkle",
      "flourish",
      "secondary"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-secondary-action",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "snappy-timing",
    "nm": "Timing — 時長就是手感",
    "cat": "feedback",
    "topic": "interaction",
    "tags": [
      "tooltip",
      "duration",
      "response-time"
    ],
    "ds": "相同的動畫，播放時間不同，操作感受也會不同。示範中，點擊鈴鐺後，提示以較短的時間出現，比慢慢淡入更俐落。",
    "use": "適合提示泡泡、下拉選單等小型介面；大型轉場可依內容調整時長。",
    "number": 8,
    "keywords": [
      "snappy-timing",
      "300ms",
      "duration",
      "tooltip",
      "snappy"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-snappy-timing",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "exaggerated-feedback",
    "nm": "Exaggeration — 推過頭,才會被看見",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "form",
      "error",
      "shake"
    ],
    "ds": "重要的錯誤回饋需要足夠明顯。示範中，登入失敗時密碼欄除了顯示錯誤訊息，也透過紅色邊框與短暫搖晃提醒使用者注意。",
    "use": "適合表單驗證失敗等需要立即修正的狀況；保留清楚的文字提示。",
    "number": 9,
    "keywords": [
      "exaggerated-feedback",
      "login",
      "shake",
      "error",
      "exaggeration"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-exaggerated-feedback",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "staging-focus",
    "nm": "Staging — 一次只給眼睛一件事",
    "cat": "feedback",
    "topic": "visual-clarity",
    "tags": [
      "card",
      "emphasis",
      "visual-hierarchy"
    ],
    "ds": "當畫面有多個元素時，應讓主要操作成為視覺焦點。示範中，只有被選中的卡片放大並移到中央，其餘卡片降低存在感，讓注意力集中。",
    "use": "適合卡片選取、內容展開或需要強調單一物件的情境。",
    "number": 10,
    "keywords": [
      "cards",
      "emphasis",
      "click",
      "staging",
      "focus",
      "hierarchy"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-staging-focus",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "bigger-hit-areas",
    "nm": "Hit Areas — 視覺小,熱區大",
    "cat": "feedback",
    "topic": "interaction",
    "tags": [
      "button",
      "touch-target",
      "a11y"
    ],
    "ds": "圖示的外觀可以很小，但可點擊的範圍不應跟著縮小。示範中，同樣偏離愛心中心的點擊，在擴大感應範圍後仍能成功觸發。",
    "use": "適合手機上的愛心、關閉、收藏等小圖示按鈕，並避免相鄰熱區重疊。",
    "number": 11,
    "keywords": [
      "touch-target",
      "heart",
      "accessibility",
      "hit-area",
      "touch",
      "a11y"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-bigger-hit-areas",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "fitts-law",
    "nm": "Fitts's Law — 播放按鈕的距離與尺寸",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "button",
      "touch-target",
      "positioning"
    ],
    "ds": "比較音樂播放器較遠的小播放目標與較近的大目標，游標從同一位置出發。",
    "use": "高頻操作；考量尺寸、距離及可及性。示範時間不代表實測命中時間。",
    "number": 12,
    "keywords": [
      "fitts-law",
      "target-size",
      "distance",
      "hit",
      "fitts",
      "target",
      "cursor",
      "positioning"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1200,
    "checkTimes": [
      0,
      400,
      700,
      900,
      1100,
      1200,
      1680,
      2040,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 216,
        "n1": 237
      }
    }
  },
  {
    "id": "hicks-law",
    "nm": "Hick's Law — 優先顯示常用選項",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "choice-reduction",
      "grouping",
      "prioritization"
    ],
    "ds": "分享時先展示四位常用聯絡人，其他人仍可由完整聯絡人入口取得；避免把十六個同級選項一次攤開。",
    "use": "分享對象、收件人、常用操作；保留完整選擇，依真實任務驗證，不把示意時序當成反應時間。",
    "number": 13,
    "keywords": [
      "hicks-law",
      "decision-time",
      "menu",
      "hick",
      "choices",
      "decision",
      "contacts",
      "share",
      "suggested"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      400,
      600,
      800,
      1000,
      1500,
      1700,
      1800,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-expensive-app-rules-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1120,
        "n1": 1210
      }
    }
  },
  {
    "id": "doherty-threshold",
    "nm": "Doherty Threshold — 搜尋時快速提供真實回饋",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "search",
      "loading",
      "response-time",
      "gallery"
    ],
    "ds": "同一個搜尋請求在1200ms完成；After 先顯示確實存在的快取結果，並標示更新中。",
    "use": "搜尋、列表載入；沒有快取時使用真實進度或 skeleton，不提前宣告成功。",
    "number": 14,
    "keywords": [
      "doherty-threshold",
      "response-time",
      "progress",
      "instant",
      "doherty",
      "response",
      "flow",
      "search",
      "loading",
      "gallery"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2600,
    "previewTimeMs": 700,
    "checkTimes": [
      0,
      150,
      400,
      700,
      1200,
      1500,
      2081,
      2600,
      2601,
      5200
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 160,
        "n1": 189
      }
    }
  },
  {
    "id": "frequency-of-use",
    "nm": "Frequency of Use — 動畫是稅",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "command-palette",
      "frequent-actions",
      "duration"
    ],
    "ds": "每天反覆使用的介面，過長的動畫容易累積成等待時間。示範中，指令面板每次開啟都逐項播放動畫，改版則讓所有選項迅速出現。",
    "use": "適合常用選單、搜尋面板及快捷指令；保留有助理解的動效即可。",
    "number": 15,
    "keywords": [
      "frequency-of-use",
      "animation-frequency",
      "frequency",
      "habituation",
      "palette"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-frequency-of-use",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "solid-drawing-3d",
    "nm": "Solid Drawing — 給平面體積",
    "cat": "detail",
    "topic": "motion-basics",
    "tags": [
      "card",
      "perspective",
      "flip"
    ],
    "ds": "加入透視效果，可以讓平面的翻轉更有空間感。示範比較同一張卡片在有無透視時的翻面效果，讓前後面的轉換看起來更接近立體旋轉。",
    "use": "適合卡片翻面及需要呈現空間關係的轉場，不必用於普通淡入淡出。",
    "number": 16,
    "keywords": [
      "card",
      "depth",
      "3d",
      "perspective",
      "flip"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-solid-drawing-3d",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "overall-appeal",
    "nm": "Appeal — 細節的總和",
    "cat": "detail",
    "topic": "feedback-progress",
    "tags": [
      "button",
      "loading",
      "progress-indicator",
      "success"
    ],
    "ds": "完整而一致的狀態變化，可以讓操作更清楚、更有質感。示範中，下載按鈕縮成圓形進度環，完成後再展開成帶有勾號的完成按鈕，而不只是換文字。",
    "use": "適合下載、上傳等具有開始、進度與完成狀態的操作。",
    "number": 17,
    "keywords": [
      "overall-appeal",
      "download",
      "progress",
      "detail",
      "appeal",
      "polish",
      "states"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-overall-appeal",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "millers-law",
    "nm": "Miller's Law — 工作記憶只有幾格",
    "cat": "detail",
    "topic": "interaction",
    "tags": [
      "input",
      "formatting",
      "grouping"
    ],
    "ds": "把長資訊拆成容易辨識的小組，可以降低短期記憶的負擔。示範將連續的信用卡號與電話號碼加上空格分組，讓相同資訊更容易閱讀與核對。",
    "use": "適合卡號、電話、序號等長數字；不要把固定組數當成所有介面的硬性規則。",
    "number": 18,
    "keywords": [
      "millers-law",
      "form",
      "input",
      "miller",
      "chunking",
      "memory"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-millers-law",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "postels-law",
    "nm": "Postel's Law — 對輸入寬容",
    "cat": "detail",
    "topic": "interaction",
    "tags": [
      "input",
      "validation",
      "formatting"
    ],
    "ds": "在不改變原意的前提下，介面可以接受多種合理的輸入格式。示範中，同一個日期原本會被判為格式錯誤，改版則能辨識並轉成標準日期格式。",
    "use": "適合日期、電話等格式化欄位；遇到不明確或無效的資料仍應請使用者確認。",
    "number": 19,
    "keywords": [
      "postels-law",
      "date",
      "form",
      "postel",
      "forgiving",
      "input"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-postels-law",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "jakobs-law",
    "nm": "Jakob's Law — 使用者活在別的 app 裡",
    "cat": "detail",
    "topic": "interaction",
    "tags": [
      "cart",
      "navigation",
      "familiar-patterns"
    ],
    "ds": "使用者會把其他產品的操作經驗帶進新介面。示範中，購物車放在不熟悉的左下角時需要額外尋找，放回常見的右上角後便能更直接找到。",
    "use": "適合導覽、常用圖示及操作位置；改變既有慣例前應確認其好處。",
    "number": 20,
    "keywords": [
      "jakobs-law",
      "shop",
      "expectations",
      "jakob",
      "familiarity",
      "layout"
    ],
    "profile": "legacy",
    "cycleMs": null,
    "previewTimeMs": null,
    "checkTimes": [
      0
    ],
    "source": {
      "referenceId": "clip-jakobs-law",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "aesthetic-usability-effect",
    "nm": "Aesthetic-Usability Effect — 美感易用性效應",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "card",
      "button",
      "visual-hierarchy"
    ],
    "ds": "美觀且有清楚層次的介面，往往讓人感覺更容易使用。示範將普通訂單卡片改成圓角卡片，強化標題與藍色追蹤按鈕，讓主要資訊更容易辨識。",
    "use": "適合改善卡片、表單與操作按鈕的視覺品質；美觀不能取代實際易用性。",
    "number": 21,
    "keywords": [
      "aesthetic-usability",
      "visual-polish",
      "card",
      "button",
      "design-law",
      "aesthetic",
      "polish",
      "hierarchy"
    ],
    "profile": "standard",
    "cycleMs": 1200,
    "previewTimeMs": 480,
    "checkTimes": [
      0,
      200,
      340,
      480,
      900,
      1100,
      1200,
      1201,
      2400
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "full-fps",
        "fps": 30
      }
    }
  },
  {
    "id": "law-of-proximity",
    "nm": "Law of Proximity — 鄰近法則",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "form",
      "grouping",
      "spacing"
    ],
    "ds": "彼此靠近的元素容易被視為同一組。示範將原本等距的六個表單欄位分成個人資料與地址兩組，利用組間留白讓欄位關係更清楚。",
    "use": "適合長表單、設定頁與資訊清單；利用間距表達群組關係。",
    "number": 22,
    "keywords": [
      "law-of-proximity",
      "design-law",
      "proximity",
      "grouping",
      "form"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      500,
      600,
      1000,
      1360,
      1480,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "time-window",
        "startSec": 1.8,
        "durationSec": 0.6,
        "fps": 30
      }
    }
  },
  {
    "id": "von-restorff-effect",
    "nm": "Von Restorff Effect — 孤立效應",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "pricing",
      "emphasis"
    ],
    "ds": "在一組相似的元素中，外觀不同的一項通常更容易被注意到。示範把三個定價方案中的 Pro 方案改為較大的藍色卡片，讓推薦方案更醒目。",
    "use": "適合方案比較、推薦項目或重要提示；避免同時強調過多元素。",
    "number": 23,
    "keywords": [
      "emphasis",
      "design-law",
      "von-restorff",
      "isolation",
      "pricing"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 700,
    "checkTimes": [
      0,
      500,
      620,
      660,
      700,
      1360,
      1480,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "time-window",
        "startSec": 3.2,
        "durationSec": 0.6,
        "fps": 30
      }
    }
  },
  {
    "id": "zeigarnik-effect",
    "nm": "Zeigarnik Effect — 蔡格尼克效應",
    "cat": "law",
    "topic": "feedback-progress",
    "tags": [
      "checklist",
      "progress-indicator",
      "completion"
    ],
    "ds": "尚未完成的任務容易留在使用者的注意力中。示範將待辦事項逐一打勾，並顯示五項中已完成三項，讓剩下的工作與進度一目了然。",
    "use": "適合新手引導、待辦清單及多步驟流程；清楚呈現剩餘工作。",
    "number": 24,
    "keywords": [
      "onboarding",
      "design-law",
      "zeigarnik",
      "checklist",
      "progress"
    ],
    "profile": "standard",
    "cycleMs": 2200,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      450,
      500,
      560,
      700,
      880,
      900,
      1900,
      1920,
      1975,
      2050,
      2200,
      2201,
      4400
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "time-window",
        "startSec": 4.65,
        "durationSec": 0.733,
        "fps": 30
      }
    }
  },
  {
    "id": "teslers-law",
    "nm": "Tesler's Law — 泰斯勒定律",
    "cat": "law",
    "topic": "interaction",
    "tags": [
      "settings",
      "form",
      "autofill"
    ],
    "ds": "有些工作本身的複雜度無法消除，但可以由系統代為處理。示範自動填入時區、語言與貨幣，減少使用者需要逐項設定的操作。",
    "use": "適合初始設定、註冊與結帳；提供可檢查、可修改的建議值。",
    "number": 25,
    "keywords": [
      "teslers-law",
      "smart-defaults",
      "form",
      "design-law",
      "tesler",
      "defaults",
      "settings"
    ],
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      475,
      550,
      630,
      710,
      1000,
      1750,
      1850,
      1950,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "time-window",
        "startSec": 5.8,
        "durationSec": 0.8,
        "fps": 30
      }
    }
  },
  {
    "id": "law-of-pragnanz",
    "nm": "Law of Prägnanz — 簡潔法則",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "chart",
      "simplification"
    ],
    "ds": "人們通常更容易辨識簡單、清楚的視覺形狀。示範將有立體效果與多餘裝飾的圓餅圖改成平面環形圖，讓整體輪廓更容易閱讀。",
    "use": "適合報表與圖表簡化；示範另外改變了資料分組，實務中不可為了美觀改動真實資料。",
    "number": 26,
    "keywords": [
      "law-of-pragnanz",
      "simplification",
      "design-law",
      "prägnanz",
      "simplify",
      "chart"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 1200,
    "checkTimes": [
      0,
      580,
      760,
      1200,
      1600,
      1650,
      1692,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "time-window",
        "startSec": 6.8,
        "durationSec": 0.6,
        "fps": 30
      }
    }
  },
  {
    "id": "serial-position-effect",
    "nm": "Serial Position Effect — 序列位置效應",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "menu",
      "ordering",
      "emphasis"
    ],
    "ds": "清單開頭和結尾的項目通常較容易被記住。示範將 Upgrade 移到選單最後，並降低中間項目的視覺強度，讓首尾的項目更突出。",
    "use": "適合導覽與清單的排序；重要項目應依使用情境安排，並維持其他項目的可讀性。",
    "number": 27,
    "keywords": [
      "design-law",
      "serial-position",
      "memory",
      "list",
      "emphasis"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      399,
      540,
      680,
      770,
      860,
      1000,
      1400,
      1500,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 238,
        "n1": 281
      }
    }
  },
  {
    "id": "progressive-disclosure",
    "nm": "Progressive Disclosure — 漸進式揭露",
    "cat": "law",
    "topic": "interaction",
    "tags": [
      "form",
      "progressive-disclosure",
      "expand-collapse"
    ],
    "ds": "先顯示完成主要任務所需的資訊，再讓使用者按需要查看進階選項，可以減少一開始的負擔。示範將活動表單收合，只保留日期、時間與更多選項的入口。",
    "use": "適合表單與設定頁；進階內容應能重新展開，且保留已輸入的資料。",
    "number": 28,
    "keywords": [
      "design-law",
      "progressive",
      "disclosure",
      "form",
      "event"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      399,
      540,
      680,
      1000,
      1400,
      1500,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 283,
        "n1": 322
      }
    }
  },
  {
    "id": "law-of-common-region",
    "nm": "Law of Common Region — 共同區域法則",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "toolbar",
      "grouping"
    ],
    "ds": "位於同一個背景區域的元素，容易被理解為彼此相關。示範利用兩塊背景將文書編輯工具分成文字格式與對齊兩組，讓功能分類更明確。",
    "use": "適合工具列、設定群組及儀表板；用清楚的區域界線呈現關係。",
    "number": 29,
    "keywords": [
      "design-law",
      "common-region",
      "grouping",
      "toolbar",
      "editor"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      490,
      580,
      900,
      1200,
      1300,
      1400,
      1599,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 323,
        "n1": 362
      }
    }
  },
  {
    "id": "goal-gradient-effect",
    "nm": "Goal-Gradient Effect — 目標梯度效應",
    "cat": "law",
    "topic": "feedback-progress",
    "tags": [
      "loyalty",
      "progress-indicator",
      "completion"
    ],
    "ds": "越接近目標，人們通常越有動力完成最後幾步。示範將咖啡集點優惠改為可見的集點卡，從八格增加到九格，並提醒只差一杯就能獲得獎勵。",
    "use": "適合集點卡、任務進度及階段性目標；進度應真實且容易理解。",
    "number": 30,
    "keywords": [
      "design-law",
      "goal-gradient",
      "progress",
      "loyalty",
      "stamp"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      399,
      490,
      579,
      580,
      581,
      640,
      1000,
      1400,
      1500,
      1601,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 363,
        "n1": 404
      }
    }
  },
  {
    "id": "law-of-similarity",
    "nm": "Law of Similarity — 相似性法則",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "toolbar",
      "button",
      "consistency"
    ],
    "ds": "外觀相似的元素，容易被理解為具有相近的用途或操作方式。示範將編輯、分享、複製與封存四個風格不同的按鈕統一樣式，使操作列更一致。",
    "use": "適合同類型的操作按鈕；重要或具風險的操作仍應保留必要的區別。",
    "number": 31,
    "keywords": [
      "design-law",
      "similarity",
      "grouping",
      "actions",
      "toolbar"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      520,
      640,
      900,
      1200,
      1300,
      1400,
      1599,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 405,
        "n1": 438
      }
    }
  },
  {
    "id": "recognition-over-recall",
    "nm": "Recognition over Recall — 辨識優於回憶",
    "cat": "law",
    "topic": "interaction",
    "tags": [
      "search",
      "history"
    ],
    "ds": "從看得到的選項中辨識答案，通常比自行回想更省力。示範在搜尋框下方顯示最近搜尋紀錄，讓使用者可以直接找到之前查過的內容。",
    "use": "適合搜尋建議、歷史紀錄及常用選項，減少重新輸入的負擔。",
    "number": 32,
    "keywords": [
      "design-law",
      "recognition",
      "recall",
      "search",
      "suggestion"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 670,
    "checkTimes": [
      0,
      399,
      420,
      455,
      600,
      670,
      1000,
      1500,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 439,
        "n1": 480
      }
    }
  },
  {
    "id": "pareto-principle",
    "nm": "Pareto Principle — 帕累托法則",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "toolbar",
      "prioritization",
      "visual-hierarchy"
    ],
    "ds": "少數功能往往承擔大部分使用需求。示範以兩個合計占八成使用量的修圖工具為例，將裁切與濾鏡放大，其餘工具保留在下方，讓常用功能更容易取得。",
    "use": "適合工具列與工作台；依實際使用資料分配介面空間，而非強制套用八二比例。",
    "number": 33,
    "keywords": [
      "design-law",
      "pareto",
      "80-20",
      "toolbar",
      "tools"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 720,
    "checkTimes": [
      0,
      400,
      480,
      560,
      680,
      720,
      1000,
      1450,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 481,
        "n1": 512
      }
    }
  },
  {
    "id": "occams-razor",
    "nm": "Occam's Razor — 奧卡姆剃刀原則",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "landing-page",
      "simplification",
      "visual-hierarchy"
    ],
    "ds": "能達成相同目的時，較簡單的設計通常更容易理解。示範移除首頁的額外標章、賣點、次要按鈕與社群證明，只留下標題、說明及主要行動按鈕。",
    "use": "適合首頁與操作流程的簡化；保留完成任務及知情決策所需的資訊。",
    "number": 34,
    "keywords": [
      "design-law",
      "occam",
      "simplification",
      "landing",
      "minimal"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 660,
    "checkTimes": [
      0,
      399,
      440,
      480,
      530,
      660,
      900,
      1260,
      1360,
      1400,
      1599,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 513,
        "n1": 541
      }
    }
  },
  {
    "id": "parkinsons-law",
    "nm": "Parkinson's Law — 帕金森定律",
    "cat": "law",
    "topic": "interaction",
    "tags": [
      "input",
      "autofill"
    ],
    "ds": "工作往往會填滿分配給它的時間。這個示範以驗證碼輸入為例，將逐格手動輸入改為一次自動填入六位數字，減少重複操作所需的時間。",
    "use": "適合驗證碼、表單預填與其他可安全自動化的重複工作。",
    "number": 35,
    "keywords": [
      "design-law",
      "parkinson",
      "otp",
      "code",
      "automation"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 520,
    "checkTimes": [
      0,
      399,
      460,
      520,
      900,
      1300,
      1400,
      1599,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 542,
        "n1": 567
      }
    }
  },
  {
    "id": "uniform-connectedness",
    "nm": "Uniform Connectedness — 一致連結性法則",
    "cat": "law",
    "topic": "feedback-progress",
    "tags": [
      "order-tracking",
      "progress-indicator",
      "connectedness"
    ],
    "ds": "用線條連接的元素，容易被理解為同一組或同一個流程。示範將原本分散的訂單配送階段串起來，以藍線表示已完成的路徑、灰線表示尚未完成的部分，讓目前進度更容易看懂。",
    "use": "適合訂單追蹤、多步驟流程與任務進度；連線應反映真實狀態。",
    "number": 36,
    "keywords": [
      "design-law",
      "uniform-connectedness",
      "connectedness",
      "progress",
      "order"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 700,
    "checkTimes": [
      0,
      399,
      550,
      700,
      1000,
      1500,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 568,
        "n1": 609
      }
    }
  },
  {
    "id": "paradox-of-active-user",
    "nm": "Paradox of the Active User — 主動使用者悖論",
    "cat": "law",
    "topic": "interaction",
    "tags": [
      "onboarding",
      "tooltip",
      "contextual-help"
    ],
    "ds": "使用者往往想先開始操作，而不是先讀完整教學。示範將遮住待辦頁面的新手導覽，改為新增按鈕旁的小提示，讓使用者能在操作時獲得指引。",
    "use": "適合新手引導與空白狀態；在需要時提供簡短提示，避免不必要地阻擋操作。",
    "number": 37,
    "keywords": [
      "design-law",
      "paradox",
      "active-user",
      "onboarding",
      "tooltip"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 620,
    "checkTimes": [
      0,
      399,
      510,
      620,
      1000,
      1400,
      1500,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 610,
        "n1": 664
      }
    }
  },
  {
    "id": "cognitive-load",
    "nm": "Cognitive Load — 認知負荷",
    "cat": "law",
    "topic": "visual-clarity",
    "tags": [
      "chart",
      "direct-labels",
      "simplification"
    ],
    "ds": "減少使用者需要來回比對的資訊，可以降低理解負擔。示範將折線圖底部的圖例移至各條曲線的末端，讓人直接看出每條線代表什麼，圖表資料保持不變。",
    "use": "適合報表與多條折線圖；優先在資訊所在的位置提供清楚的標示。",
    "number": 38,
    "keywords": [
      "design-law",
      "cognitive-load",
      "chart",
      "labels",
      "legend"
    ],
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 700,
    "checkTimes": [
      0,
      399,
      475,
      550,
      625,
      700,
      1000,
      1400,
      1450,
      1550,
      1600,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 665,
        "n1": 696
      }
    }
  },
  {
    "id": "default-effect",
    "nm": "Default Effect — 預設效應",
    "cat": "law",
    "topic": "interaction",
    "tags": [
      "checkout",
      "form",
      "default-selection"
    ],
    "ds": "使用者經常會沿用已選好的預設選項。示範在配送方式中預選免費的標準配送，並啟用繼續按鈕，減少一次不必要的選擇。",
    "use": "適合表單、結帳與設定；預設值應合理、透明，並允許使用者修改。",
    "number": 39,
    "keywords": [
      "design-law",
      "default",
      "shipping",
      "form",
      "selection"
    ],
    "profile": "standard",
    "cycleMs": 1600,
    "previewTimeMs": 580,
    "checkTimes": [
      0,
      399,
      460,
      520,
      550,
      580,
      900,
      1200,
      1300,
      1400,
      1599,
      1600,
      1601,
      3200
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 697,
        "n1": 722
      }
    }
  },
  {
    "id": "peak-end-rule",
    "nm": "Peak-End Rule — 峰終定律",
    "cat": "law",
    "topic": "feedback-progress",
    "tags": [
      "payment",
      "success",
      "completion"
    ],
    "ds": "人們回想一段體驗時，往往特別記得最強烈的時刻與結尾。示範將普通的付款完成文字改為清楚的成功勾號、金額、收款人及完成按鈕，讓交易結果更容易確認。",
    "use": "適合付款成功、任務完成與流程結尾；用真實清楚的回饋建立完成感。",
    "number": 40,
    "keywords": [
      "design-law",
      "peak-end",
      "success",
      "payment",
      "completion"
    ],
    "profile": "standard",
    "cycleMs": 2200,
    "previewTimeMs": 840,
    "checkTimes": [
      0,
      399,
      480,
      560,
      620,
      660,
      720,
      840,
      1200,
      1700,
      1800,
      1900,
      2199,
      2200,
      2201,
      4400
    ],
    "source": {
      "referenceId": "20-design-laws-motion-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 723,
        "n1": 746
      }
    }
  },
  {
    "id": "slide-transition",
    "number": 41,
    "nm": "Slide — 滑動轉場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "navigation",
      "list",
      "slide",
      "page-transition"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "slide",
      "push",
      "page-transition"
    ],
    "ds": "進入下一層頁面時，內容沿水平方向滑入；返回時沿反方向滑出，讓使用者感覺到導覽的前後關係。示範：郵件清單切到信件內容，沿水平方向進出。",
    "use": "適合由清單進入詳情、階層式導覽及返回上一頁；依平台慣例決定方向。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      480,
      560,
      720,
      900,
      1300,
      1460,
      1620,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 30,
        "n1": 59
      }
    }
  },
  {
    "id": "fade-transition",
    "number": 42,
    "nm": "Fade — 淡化轉場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "tabs",
      "fade",
      "page-transition"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "fade",
      "opacity",
      "tab",
      "page-transition"
    ],
    "ds": "新畫面以透明度逐漸出現，而不是突然切換；適合沒有明確空間方向的內容切換。示範：今日步數切到本週步數，位置完全不動。",
    "use": "適合分頁、設定頁、同層級內容切換；不要用淡化掩蓋載入延遲。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      475,
      550,
      700,
      900,
      1300,
      1450,
      1600,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 60,
        "n1": 89
      }
    }
  },
  {
    "id": "zoom-transition",
    "number": 43,
    "nm": "Zoom — 縮放轉場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "gallery",
      "scale",
      "page-transition"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "zoom",
      "scale",
      "grid",
      "page-transition"
    ],
    "ds": "從選取項目的位置展開新畫面，利用縮放及透明度建立由小到大的連續感。示範：相簿網格切到單張相片，整個詳情由小放大。",
    "use": "適合從相簿或卡片格狀清單打開內容；避免無意義的大幅縮放，尊重減少動態設定。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      475,
      550,
      700,
      900,
      1300,
      1450,
      1600,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 90,
        "n1": 119
      }
    }
  },
  {
    "id": "shared-element-transition",
    "number": 44,
    "nm": "Shared Element — 共享元素轉場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "card",
      "shared-element",
      "page-transition"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "shared-element",
      "hero",
      "matched-geometry",
      "page-transition"
    ],
    "ds": "讓兩個畫面中的同一個元素保持視覺連續，例如清單圖片自然展開成詳情頁主圖，幫助使用者理解目前所在的位置。示範：住宿清單的同一張海岸圖片展開成詳情主圖。",
    "use": "適合商品、文章、相簿及卡片詳情；確保是同一筆資料、同一個視覺元素。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      480,
      560,
      720,
      900,
      1300,
      1460,
      1620,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 120,
        "n1": 149
      }
    }
  },
  {
    "id": "modal-sheet-transition",
    "number": 45,
    "nm": "Modal Sheet — 底部彈出面板",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "bottom-sheet",
      "slide"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "modal",
      "bottom-sheet",
      "dismiss",
      "page-transition"
    ],
    "ds": "讓短暫任務從螢幕底部滑入，關閉後回到原本的畫面，讓使用者知道自己並未離開目前流程。示範：商品清單保持原位，篩選面板從底部滑入。",
    "use": "適合快速設定、篩選、選取及暫時性任務；實際產品需支援關閉、焦點管理和適當的手勢。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      475,
      550,
      700,
      900,
      1300,
      1450,
      1600,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 150,
        "n1": 179
      }
    }
  },
  {
    "id": "circle-reveal-transition",
    "number": 46,
    "nm": "Circle Reveal — 圓形揭露",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "theme",
      "reveal",
      "page-transition"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "circle-reveal",
      "clip-path",
      "radial",
      "page-transition"
    ],
    "ds": "新畫面從操作附近以圓形逐步揭露，讓畫面的變化與使用者剛才的動作建立連結。示範：從右上角主題按鈕揭露深色模式。",
    "use": "適合少量具有明確觸發位置的轉場或主題切換；不建議套用到每次普通導覽。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      455,
      510,
      620,
      900,
      1300,
      1410,
      1520,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 210,
        "n1": 239
      }
    }
  },
  {
    "id": "card-stack-transition",
    "number": 47,
    "nm": "Card Stack — 卡片堆疊轉場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "card",
      "depth",
      "slide",
      "page-transition"
    ],
    "keywords": [
      "transition",
      "轉場",
      "頁面",
      "navigation",
      "card-stack",
      "depth",
      "sheet",
      "page-transition"
    ],
    "ds": "新畫面以卡片形式堆疊在原畫面上，背景稍微退後，讓使用者感覺到畫面之間的深度與層級。示範：錢包退到後層，交易詳情卡片堆疊上來。",
    "use": "適合具有堆疊層級的詳情或 iOS 風格面板；避免過度縮小背景或製造假的導覽歷史。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      485,
      570,
      740,
      900,
      1300,
      1470,
      1640,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "transition-styles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 240,
        "n1": 272
      }
    }
  },
  {
    "id": "subtle-dialog-scale",
    "number": 48,
    "nm": "Scale from 0.97 — 微幅縮放進場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "modal",
      "scale",
      "fade"
    ],
    "keywords": [
      "dialog",
      "scale",
      "opacity",
      "entrance",
      "微幅縮放進場",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "對話框進場時，從接近原尺寸的狀態微幅放大，比從零放大更穩定。示範：文件發布確認視窗。",
    "use": "適合確認視窗及小型浮層；保留焦點與取消操作，減少動態時直接切換。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      525,
      650,
      900,
      1300,
      1400,
      1500,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 0,
        "n1": 80
      }
    }
  },
  {
    "id": "press-feedback",
    "number": 49,
    "nm": "Press Feedback — 按壓回饋",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "button",
      "press",
      "scale"
    ],
    "keywords": [
      "button",
      "press",
      "scale",
      "active",
      "按壓回饋",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "按住按鈕時微幅縮小，放開後立即回正，讓操作有直接的觸覺般回饋。示範：加入購物袋。",
    "use": "適合頻繁操作的按鈕；不改變命中範圍，支援鍵盤與取消。",
    "profile": "standard",
    "cycleMs": 1800,
    "previewTimeMs": 600,
    "checkTimes": [
      0,
      400,
      475,
      550,
      600,
      700,
      800,
      875,
      950,
      1799,
      1800,
      1801,
      3600
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 82,
        "n1": 216
      }
    }
  },
  {
    "id": "directional-stepper",
    "number": 50,
    "nm": "Directional Slides — 方向性步驟轉場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "stepper",
      "navigation",
      "slide",
      "page-transition"
    ],
    "keywords": [
      "stepper",
      "navigation",
      "direction",
      "slide",
      "方向性步驟轉場",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "多步驟流程的前進與返回採相反的滑動方向，使用者更容易理解所在步驟。示範：從聯絡資料到方案選擇，再返回。",
    "use": "適合 onboarding、表單精靈及結帳步驟；保持表單資料與焦點。",
    "profile": "standard",
    "cycleMs": 2400,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      400,
      575,
      750,
      900,
      1200,
      1375,
      1550,
      2399,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 310,
        "n1": 455
      }
    }
  },
  {
    "id": "smooth-auto-height",
    "number": 51,
    "nm": "Smooth Auto Height — 自適應高度動畫",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "accordion",
      "expand-collapse"
    ],
    "keywords": [
      "accordion",
      "height",
      "intrinsic",
      "expand",
      "自適應高度動畫",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "展開高度取決於實際內容時，讓內容自然展開，而非突然跳開。示範：常見問題的答案與下方項目一起移動。",
    "use": "適合 FAQ、可展開清單；用原生 intrinsic-size 支援或可測量的 fallback，不固定內容高度。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      525,
      650,
      900,
      1200,
      1325,
      1450,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 460,
        "n1": 630
      }
    }
  },
  {
    "id": "instant-theme-switch",
    "number": 52,
    "nm": "Instant Theme Switch — 即時主題切換",
    "cat": "detail",
    "topic": "transitions",
    "tags": [
      "theme",
      "consistency"
    ],
    "keywords": [
      "theme",
      "dark-mode",
      "transition",
      "color",
      "即時主題切換",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "全局主題切換時暫時停用不必要的局部顏色動畫，避免文字與背景在不同速度下變色。示範：營收卡片切換深淺色。",
    "use": "適合全局深淺模式切換；不取消其他正常互動動畫，注意對比及恢復 transition。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      399,
      400,
      475,
      550,
      700,
      900,
      1199,
      1200,
      1350,
      1500,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 815,
        "n1": 1010
      }
    }
  },
  {
    "id": "tooltip-skip-delay",
    "number": 53,
    "nm": "Tooltip Skip Delay — 智慧提示延遲",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "tooltip",
      "toolbar",
      "hover",
      "skip-delay"
    ],
    "keywords": [
      "tooltip",
      "hover",
      "delay",
      "toolbar",
      "智慧提示延遲",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "第一次停留在工具上時等待片刻才顯示提示；短時間內移至另一工具時立即顯示，避免重複等待。示範：文字編輯工具列。",
    "use": "適合滑鼠與鍵盤的工具提示；觸控不依賴 hover，維持可存取名稱。",
    "profile": "standard",
    "cycleMs": 3000,
    "previewTimeMs": 1500,
    "checkTimes": [
      0,
      400,
      999,
      1001,
      1249,
      1251,
      1351,
      1500,
      1949,
      1951,
      2101,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1015,
        "n1": 1150
      }
    }
  },
  {
    "id": "velocity-spring",
    "number": 54,
    "nm": "Velocity Springs — 保留手勢速度",
    "cat": "motion",
    "topic": "gestures",
    "tags": [
      "bottom-sheet",
      "drag",
      "spring",
      "velocity"
    ],
    "keywords": [
      "spring",
      "gesture",
      "velocity",
      "sheet",
      "保留手勢速度",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "手勢放開時將當下速度交給彈簧，讓回彈延續原本的移動，而非像重新啟動一段固定動畫。示範：音樂播放面板下拉後回到原位。",
    "use": "適合可拖曳面板、卡片及手勢結束；真實產品讀取手勢速度，依方向及狀態選擇目標。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 525,
    "checkTimes": [
      0,
      200,
      300,
      400,
      425,
      450,
      525,
      650,
      700,
      900,
      1999,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1155,
        "n1": 1306
      }
    }
  },
  {
    "id": "rubber-band-resistance",
    "number": 55,
    "nm": "Rubber Banding — 橡皮筋阻尼回饋",
    "cat": "motion",
    "topic": "gestures",
    "tags": [
      "carousel",
      "drag",
      "overscroll",
      "resistance"
    ],
    "keywords": [
      "gesture",
      "overscroll",
      "carousel",
      "resistance",
      "橡皮筋阻尼回饋",
      "動畫",
      "動效",
      "animation"
    ],
    "ds": "滑到清單邊界後，拖得越遠、畫面移動越少，放手時回到邊界。示範：商品輪播滑到最前端後繼續向右拖曳。",
    "use": "適合自訂 carousel 或手勢邊界；優先使用平台既有 overscroll，不阻擋正常捲動。",
    "profile": "standard",
    "cycleMs": 2000,
    "previewTimeMs": 750,
    "checkTimes": [
      0,
      400,
      450,
      500,
      550,
      600,
      650,
      700,
      750,
      800,
      900,
      1075,
      1250,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "niche-animation-hacks-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1310,
        "n1": 1420
      }
    }
  },
  {
    "id": "left-align-long-text",
    "number": 56,
    "nm": "Left-align long text — 長文靠左對齊",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "typography",
      "text-alignment"
    ],
    "keywords": [
      "Left-align long text",
      "長文靠左對齊",
      "UI design",
      "static comparison"
    ],
    "ds": "長段落靠左可讓每一行有一致的閱讀起點，避免置中造成來回尋找行首。",
    "use": "適合說明文字、文章、較長的 onboarding 文案；短標題仍可置中。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 0,
        "n1": 194
      }
    }
  },
  {
    "id": "button-text-ratio",
    "number": 57,
    "nm": "Button Text Ratio — 按鈕文字與留白比例",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "button",
      "typography",
      "spacing"
    ],
    "keywords": [
      "Button Text Ratio",
      "按鈕文字與留白比例",
      "UI design",
      "static comparison"
    ],
    "ds": "按鈕文字和垂直留白取得平衡，避免文字顯得過小。",
    "use": "約一半是影片示意比例，不是硬性標準；正式介面仍須符合觸控熱區與字級要求。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 165,
        "n1": 374
      }
    }
  },
  {
    "id": "regular-body-text",
    "number": 58,
    "nm": "Regular Body Text — 內文字重控制",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "settings",
      "typography",
      "visual-hierarchy"
    ],
    "keywords": [
      "Regular Body Text",
      "內文字重控制",
      "UI design",
      "static comparison"
    ],
    "ds": "僅保留必要的標題或重點粗體，讓內文維持易讀的正常字重。",
    "use": "設定頁、通知說明、表單提示。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 345,
        "n1": 554
      }
    }
  },
  {
    "id": "tinted-neutrals",
    "number": 59,
    "nm": "Tinted Neutrals — 帶色調的中性色",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "navigation",
      "color",
      "consistency"
    ],
    "keywords": [
      "Tinted Neutrals",
      "帶色調的中性色",
      "UI design",
      "static comparison"
    ],
    "ds": "中性色可帶極淡品牌色調，讓背景與文字更一致。",
    "use": "適合工作台與導航；藍灰不是通則，依產品調性與對比選擇。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 525,
        "n1": 734
      }
    }
  },
  {
    "id": "separate-delete-save",
    "number": 60,
    "nm": "Separate Delete from Save — 分隔破壞性操作",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "modal",
      "button",
      "destructive-action"
    ],
    "keywords": [
      "Separate Delete from Save",
      "分隔破壞性操作",
      "UI design",
      "static comparison"
    ],
    "ds": "將刪除與儲存分開，降低誤點相鄰操作的機率。",
    "use": "適合編輯視窗；不可逆操作仍需確認或可復原機制。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 705,
        "n1": 914
      }
    }
  },
  {
    "id": "headline-line-height",
    "number": 61,
    "nm": "Headline Line Height — 標題行高",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "landing-page",
      "typography",
      "spacing"
    ],
    "keywords": [
      "Headline Line Height",
      "標題行高",
      "UI design",
      "static comparison"
    ],
    "ds": "多行大標題可使用較緊的行高，維持標題整體感；內文行高不必跟著縮小。",
    "use": "適合大字級標題；中文、多語系與可及性放大時需避免文字碰撞。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 885,
        "n1": 1094
      }
    }
  },
  {
    "id": "layered-shadows",
    "number": 62,
    "nm": "Layered Shadows — 多層次陰影",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "card",
      "shadow",
      "depth"
    ],
    "keywords": [
      "Layered Shadows",
      "多層次陰影",
      "UI design",
      "static comparison"
    ],
    "ds": "多個淡陰影可分別表現接觸與環境光，避免單一濃重陰影。",
    "use": "只在需要深度的浮層使用；平面 Gallery 不必因此加陰影。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1065,
        "n1": 1274
      }
    }
  },
  {
    "id": "sentence-case",
    "number": 63,
    "nm": "Sentence Case — 句首大寫",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "settings",
      "copywriting",
      "consistency"
    ],
    "keywords": [
      "Sentence Case",
      "句首大寫",
      "UI design",
      "static comparison"
    ],
    "ds": "英文介面標籤優先採句首大寫，使文案更接近日常閱讀。",
    "use": "適合英文設定、按鈕、表單；專有名詞與品牌名稱保留其正式大小寫。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1245,
        "n1": 1454
      }
    }
  },
  {
    "id": "tinted-text-on-color",
    "number": 64,
    "nm": "Tinted Text on Color — 有色背景上的文字配色",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "notification",
      "color",
      "contrast"
    ],
    "keywords": [
      "Tinted Text on Color",
      "有色背景上的文字配色",
      "UI design",
      "static comparison"
    ],
    "ds": "有色背景可搭配同色系的深色文字，使資訊更協調。",
    "use": "通知、警示、提示卡片；先滿足文字對比與語意，不依賴顏色傳達狀態。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1425,
        "n1": 1634
      }
    }
  },
  {
    "id": "baseline-alignment",
    "number": 65,
    "nm": "Baseline Alignment — 文字基線對齊",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "pricing",
      "typography",
      "text-alignment"
    ],
    "keywords": [
      "Baseline Alignment",
      "文字基線對齊",
      "UI design",
      "static comparison"
    ],
    "ds": "不同字級放在同一行時，基線對齊通常比垂直置中更有閱讀秩序。",
    "use": "定價、統計數字與單位；圖示等非文字元素可另行置中。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1605,
        "n1": 1814
      }
    }
  },
  {
    "id": "persistent-field-labels",
    "number": 66,
    "nm": "Persistent Field Labels — 保留表單欄位標籤",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "form",
      "input",
      "direct-labels",
      "a11y"
    ],
    "keywords": [
      "Persistent Field Labels",
      "保留表單欄位標籤",
      "UI design",
      "static comparison"
    ],
    "ds": "輸入欄位使用持續可見的標籤，避免使用者填寫後失去欄位意義。",
    "use": "表單；正式產品用 label/for 或適當的可存取名稱，placeholder 只作提示。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1785,
        "n1": 1994
      }
    }
  },
  {
    "id": "consistent-hue-scale",
    "number": 67,
    "nm": "Consistent Hue Scale — 統一色相的色階",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "chart",
      "color",
      "consistency"
    ],
    "keywords": [
      "Consistent Hue Scale",
      "統一色相的色階",
      "UI design",
      "static comparison"
    ],
    "ds": "有序的同系列數據使用同一色相的明暗變化，讓層級關係更一致。",
    "use": "只適用有序或相關數據；不同類別可能需要不同色相。原片 device 類別圖改為有序示例，避免誤導。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1965,
        "n1": 2174
      }
    }
  },
  {
    "id": "horizontal-padding",
    "number": 68,
    "nm": "Horizontal Padding — 水平與垂直內距比例",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "notification",
      "spacing"
    ],
    "keywords": [
      "Horizontal Padding",
      "水平與垂直內距比例",
      "UI design",
      "static comparison"
    ],
    "ds": "橫向訊息容器通常需要比垂直方向更多內距，避免文字緊貼左右邊界。",
    "use": "通知、按鈕與短訊息；依內容與可及性調整，不硬套比例。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2145,
        "n1": 2354
      }
    }
  },
  {
    "id": "action-specific-labels",
    "number": 69,
    "nm": "Action-specific Labels — 明確的按鈕文案",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "button",
      "checkout",
      "copywriting"
    ],
    "keywords": [
      "Action-specific Labels",
      "明確的按鈕文案",
      "UI design",
      "static comparison"
    ],
    "ds": "按鈕直接描述執行結果，避免含糊的 Submit 或 OK。",
    "use": "付款、儲存、刪除、確認操作；金額須由真實資料取得。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2325,
        "n1": 2534
      }
    }
  },
  {
    "id": "heading-spacing",
    "number": 70,
    "nm": "Heading Spacing — 標題上下間距",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "typography",
      "spacing",
      "grouping"
    ],
    "keywords": [
      "Heading Spacing",
      "標題上下間距",
      "UI design",
      "static comparison"
    ],
    "ds": "標題上方留更多空間、下方靠近所屬段落，強化分組關係。",
    "use": "文章、設定頁、表單段落；與 #22 鄰近法則相關，但展示明確的排版規則。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2505,
        "n1": 2714
      }
    }
  },
  {
    "id": "muted-dark-colors",
    "number": 71,
    "nm": "Muted Dark-mode Colors — 深色模式色彩調整",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "theme",
      "color",
      "contrast"
    ],
    "keywords": [
      "Muted Dark-mode Colors",
      "深色模式色彩調整",
      "UI design",
      "static comparison"
    ],
    "ds": "深色介面的高飽和色塊容易過度突出，可調整明度與飽和度來維持視覺舒適與對比。",
    "use": "日曆、狀態圖表、深色主題；仍須檢查對比與狀態辨識。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2685,
        "n1": 2894
      }
    }
  },
  {
    "id": "right-align-numbers",
    "number": 72,
    "nm": "Right-align Numbers — 數字欄位靠右",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "table",
      "text-alignment",
      "formatting"
    ],
    "keywords": [
      "Right-align Numbers",
      "數字欄位靠右",
      "UI design",
      "static comparison"
    ],
    "ds": "同欄金額採右對齊與等寬數字，方便比較數值及小數位。",
    "use": "表格、帳單與財務資料；不同單位或小數精度需先標準化。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2865,
        "n1": 3074
      }
    }
  },
  {
    "id": "type-stack-gap",
    "number": 73,
    "nm": "Type Stack Gap — 大小文字間距",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "card",
      "typography",
      "spacing"
    ],
    "keywords": [
      "Type Stack Gap",
      "大小文字間距",
      "UI design",
      "static comparison"
    ],
    "ds": "堆疊大小不同的文字時，可從小字行高估算間距，再依視覺分組微調。",
    "use": "KPI、卡片標題與描述；原片示例不是固定比例規則。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 3045,
        "n1": 3254
      }
    }
  },
  {
    "id": "empty-state-cta",
    "number": 74,
    "nm": "Empty-state CTA — 空狀態加入行動入口",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "empty-state",
      "button",
      "contextual-help"
    ],
    "keywords": [
      "Empty-state CTA",
      "空狀態加入行動入口",
      "UI design",
      "static comparison"
    ],
    "ds": "空狀態除了說明目前沒有資料，也提供能開始下一步的明確入口。",
    "use": "可建立內容的清單或工作區；無權限、搜尋無結果與錯誤狀態需不同處理。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 3225,
        "n1": 3434
      }
    }
  },
  {
    "id": "landing-page-cta",
    "number": 75,
    "nm": "Landing-page CTA — 首頁主要行動按鈕",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "landing-page",
      "button",
      "emphasis",
      "visual-hierarchy"
    ],
    "keywords": [
      "Landing-page CTA",
      "首頁主要行動按鈕",
      "UI design",
      "static comparison"
    ],
    "ds": "在首頁明確放大主要行動入口，讓其與次要導航區分。",
    "use": "Landing page；不應把所有按鈕放大，也不以尺寸取代清楚文案與可及性。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "practical-design-tips-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 3405,
        "n1": 3590
      }
    }
  },
  {
    "id": "dropdown-entry-easing",
    "number": 76,
    "nm": "Dropdown Entry Easing — 進場緩動比較",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "menu",
      "easing",
      "fade",
      "duration"
    ],
    "keywords": [
      "Dropdown Entry Easing",
      "進場緩動比較",
      "dropdown",
      "select",
      "menu",
      "UI design"
    ],
    "ds": "同一個下拉選單以相同 240ms 進場，比較 ease-in 與 ease-out；後者在最初一段更快提供視覺回饋。",
    "use": "小型浮層、選單與提示進場；退場、物理手勢及長轉場不套用絕對規則。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      400,
      520,
      640,
      900,
      1300,
      1500,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "three-animation-rules-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 78,
        "n1": 221
      }
    }
  },
  {
    "id": "dropdown-affordance",
    "number": 77,
    "nm": "Dropdown Affordance — 下拉選單操作辨識度",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "menu",
      "touch-target",
      "hover",
      "a11y"
    ],
    "keywords": [
      "Dropdown Affordance",
      "下拉選單操作辨識度",
      "dropdown",
      "select",
      "menu",
      "UI design"
    ],
    "ds": "用清楚的選單箭頭、邊界及可辨識的 hover 狀態，搭配較大的操作範圍，讓下拉選單更容易辨識與操作。",
    "use": "設定、表單及桌面選單；觸控不可依賴 hover，應有可見焦點及平台適用熱區。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "perfect-dropdown-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 95,
        "n1": 380
      }
    }
  },
  {
    "id": "dropdown-edge-flip",
    "number": 78,
    "nm": "Dropdown Edge Flip — 選單邊界自動翻轉",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "menu",
      "positioning",
      "a11y"
    ],
    "keywords": [
      "Dropdown Edge Flip",
      "選單邊界自動翻轉",
      "dropdown",
      "select",
      "menu",
      "UI design"
    ],
    "ds": "下拉選單靠近可視區域底端時，應根據可用空間改變展開方向，避免最後幾個選項被裁切。",
    "use": "靠近 viewport、捲動容器或彈窗邊界的選單；上下皆不足時限制高度並允許選單內捲動。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "perfect-dropdown-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 385,
        "n1": 645
      }
    }
  },
  {
    "id": "dropdown-keyboard-navigation",
    "number": 79,
    "nm": "Dropdown Keyboard Navigation — 下拉選單鍵盤導覽",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "menu",
      "keyboard-navigation",
      "a11y"
    ],
    "keywords": [
      "Dropdown Keyboard Navigation",
      "下拉選單鍵盤導覽",
      "dropdown",
      "select",
      "menu",
      "UI design"
    ],
    "ds": "用方向鍵在下拉選單移動焦點，Enter 確認選項；提供 Esc 關閉及返回觸發元件的行為。",
    "use": "桌面下拉選單、表單選擇、鍵盤操作；使用平台原生控制或依對應 ARIA pattern。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3600,
    "previewTimeMs": 1900,
    "checkTimes": [
      0,
      500,
      800,
      1150,
      1400,
      1600,
      1900,
      2500,
      3000,
      3400,
      3600,
      3601,
      7200
    ],
    "source": {
      "referenceId": "perfect-dropdown-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 655,
        "n1": 950
      }
    }
  },
  {
    "id": "searchable-dropdown",
    "number": 80,
    "nm": "Searchable Dropdown — 可搜尋下拉選單",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "menu",
      "search",
      "filtering",
      "input"
    ],
    "keywords": [
      "Searchable Dropdown",
      "可搜尋下拉選單",
      "dropdown",
      "select",
      "menu",
      "UI design"
    ],
    "ds": "較長的選項清單提供搜尋欄，輸入後縮小結果，避免只能不斷捲動。",
    "use": "國家、地區、專案、成員等較長清單；項目少且易辨識時不用硬加搜尋。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2600,
    "previewTimeMs": 1100,
    "checkTimes": [
      0,
      700,
      800,
      1100,
      1500,
      1700,
      2400,
      2600,
      2601,
      5200
    ],
    "source": {
      "referenceId": "perfect-dropdown-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 955,
        "n1": 1230
      }
    }
  },
  {
    "id": "origin-aware-expansion",
    "number": 81,
    "nm": "Origin Awareness — 從觸發位置展開",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "menu",
      "scale",
      "positioning",
      "transform-origin"
    ],
    "keywords": [
      "Origin Awareness",
      "從觸發位置展開",
      "animation",
      "UI motion",
      "interaction"
    ],
    "ds": "同一個選單從中央放大，或從加號觸發點附近向上展開；後者讓操作與內容有更清楚的空間關聯。",
    "use": "選單、浮層、工具按鈕。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      400,
      480,
      680,
      900,
      1400,
      1600,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 40,
        "n1": 70
      }
    }
  },
  {
    "id": "staggered-notification-entry",
    "number": 82,
    "nm": "Staggered Entry — 通知列錯峰進場",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "notification",
      "stagger",
      "duration"
    ],
    "keywords": [
      "Staggered Entry",
      "通知列錯峰進場",
      "notification",
      "animation",
      "UI motion"
    ],
    "ds": "四條通知同時進場 vs 依序錯峰 70ms；錯峰在前兩條完成時已進入視線，整體完工只需 810ms。",
    "use": "Toast、推播、下拉通知、即時回饋列表。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2000,
    "previewTimeMs": 900,
    "checkTimes": [
      0,
      400,
      540,
      680,
      810,
      900,
      1400,
      1600,
      2000,
      2001,
      4000
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 71,
        "n1": 94
      }
    }
  },
  {
    "id": "interruptible-motion",
    "number": 83,
    "nm": "Interruptible Motion — 可中斷動效",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "menu",
      "interruptible",
      "duration"
    ],
    "keywords": [
      "Interruptible Motion",
      "可中斷動效",
      "animation",
      "UI motion",
      "interaction"
    ],
    "ds": "兩側同樣開啟分享表；右側在 650ms 中途取消，動畫從當前位置連續反向關閉。左側完成開啟再等待關閉。",
    "use": "任何可中途取消的動效：抽屜、分享表、模態、捲動過衝。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1100,
    "checkTimes": [
      0,
      400,
      650,
      900,
      1000,
      1100,
      1400,
      1900,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-ux-animation-principles-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 397,
        "n1": 436
      }
    }
  },
  {
    "id": "perspective-card-lift",
    "nm": "Perspective Card Lift — 卡片抬升與立體光影",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "card",
      "perspective",
      "depth",
      "shadow"
    ],
    "ds": "兩張會員卡同步抬升；右側加入透視傾斜、光澤及分離陰影，讓卡片像是從平面浮起，而非單純向上位移。",
    "use": "會員卡、票券、卡片預覽的短暫強調；一般列表不需要立體特效，減少動態時維持可讀平面。",
    "number": 84,
    "keywords": [
      "solid drawing",
      "card lift",
      "perspective",
      "3D",
      "depth",
      "lighting",
      "wallet"
    ],
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      400,
      600,
      800,
      1000,
      1400,
      1600,
      1800,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "19-expensive-app-rules-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1900,
        "n1": 1990
      }
    }
  },
  {
    "id": "meaningful-button-icons",
    "number": 85,
    "nm": "Meaningful Button Icons — 按鈕圖示應有語意",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "button",
      "icon",
      "copywriting"
    ],
    "keywords": [
      "Meaningful Button Icons",
      "按鈕圖示應有語意",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "不要在每個按鈕都加向右箭頭；下載、取消與前往下一頁應使用符合動作的圖示或純文字。",
    "use": "適合表單、工具列、流程 CTA；導覽箭頭仍可保留。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 30,
        "n1": 90
      }
    }
  },
  {
    "id": "redundant-headline-labels",
    "number": 86,
    "nm": "Redundant Headline Labels — 移除冗餘標題標籤",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "typography",
      "visual-hierarchy",
      "simplification"
    ],
    "keywords": [
      "Redundant Headline Labels",
      "移除冗餘標題標籤",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "標題已清楚交代主題時，不需要再加重複眉標與膠囊標籤。",
    "use": "適合首頁、設定入口、功能介紹；真正有用的版本或狀態標記應保留。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 174,
        "n1": 235
      }
    }
  },
  {
    "id": "semantic-action-icons",
    "number": 87,
    "nm": "Semantic Action Icons — 圖示應傳達操作功能",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "icon",
      "consistency",
      "a11y"
    ],
    "keywords": [
      "Semantic Action Icons",
      "圖示應傳達操作功能",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "相同星光圖示會模糊搜尋、下載與 AI 功能的區別；依功能選擇圖示，保留文字標籤。",
    "use": "適合工具列、功能選單及 AI 入口；星光可用於確實與 AI 或魔法功能相關的情境。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 414,
        "n1": 510
      }
    }
  },
  {
    "id": "purposeful-containers",
    "number": 88,
    "nm": "Purposeful Containers — 避免過度卡片化",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "card",
      "grouping",
      "visual-hierarchy",
      "simplification"
    ],
    "keywords": [
      "Purposeful Containers",
      "避免過度卡片化",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "同一組設定可以使用清晰的列表與分隔線，不必讓每一項都成為獨立厚重卡片。",
    "use": "適合設定、功能清單、儀表板；獨立內容、可操作物件仍可使用卡片。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 515,
        "n1": 575
      }
    }
  },
  {
    "id": "stable-status-indicators",
    "number": 89,
    "nm": "Stable Status Indicators — 穩定狀態不必持續脈動",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "status-indicator",
      "duration",
      "a11y"
    ],
    "keywords": [
      "Stable Status Indicators",
      "穩定狀態不必持續脈動",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "已確認穩定的服務狀態不必一直脈動；用穩定圓點與明確文字傳達狀態。",
    "use": "適合服務狀態、同步完成、連線狀態；進行中或需立即注意的事件仍可使用有意義且可停止的動效。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 600,
    "checkTimes": [
      0,
      300,
      600,
      960,
      1200,
      1500,
      1800,
      2160,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 700,
        "n1": 780
      }
    }
  },
  {
    "id": "evidence-based-metrics",
    "number": 90,
    "nm": "Evidence-based Metrics — 數據宣稱必須有依據",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "copywriting",
      "evidence",
      "visual-hierarchy"
    ],
    "keywords": [
      "Evidence-based Metrics",
      "數據宣稱必須有依據",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "沒有量測或可信來源時，不要捏造成效百分比或倍數；改用可證實的產品能力，或補齊資料來源與量測條件。",
    "use": "適合行銷頁、定價頁、儀表板；已有可靠數據時需明確說明來源、樣本、時間及定義。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1220,
        "n1": 1280
      }
    }
  },
  {
    "id": "immediate-scroll-content",
    "number": 91,
    "nm": "Immediate Scroll Content — 捲動內容應即時可見",
    "cat": "motion",
    "topic": "motion-basics",
    "tags": [
      "scroll-reveal",
      "fade",
      "a11y",
      "response-time"
    ],
    "keywords": [
      "Immediate Scroll Content",
      "捲動內容應即時可見",
      "AI design slop",
      "anti-pattern"
    ],
    "ds": "同樣捲動距離下，避免每個內容區塊進入視窗時再延遲淡入；重要文字與操作應在可見時立即可讀。",
    "use": "適合文件、表單、設定及內容清單；品牌敘事中的節制揭露可保留，並支援 reduced motion。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 2400,
    "previewTimeMs": 1100,
    "checkTimes": [
      0,
      400,
      600,
      900,
      1100,
      1300,
      1500,
      1800,
      2000,
      2400,
      2401,
      4800
    ],
    "source": {
      "referenceId": "ai-design-slop-indicators-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1380,
        "n1": 1469
      }
    }
  },
  {
    "id": "glass-refraction-lens",
    "number": 92,
    "nm": "Glass Refraction Lens — 玻璃透鏡折射",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "refraction",
      "depth",
      "color"
    ],
    "keywords": [
      "Glass Refraction Lens",
      "玻璃透鏡折射",
      "liquid glass",
      "material",
      "glass"
    ],
    "ds": "兩側玻璃沿同一軌跡移動，After 透鏡內的圖案放大 1.24 倍並保持與背景位置相關。",
    "use": "適合有材質表現需求的局部控制項；文字、操作標籤應置於獨立清晰圖層。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3200,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      400,
      700,
      1000,
      1200,
      1500,
      1800,
      2100,
      2400,
      2600,
      2800,
      3200,
      3201,
      6400
    ],
    "source": {
      "referenceId": "liquid-glass-interaction-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 0,
        "n1": 139
      }
    }
  },
  {
    "id": "continuous-light-temperature",
    "number": 93,
    "nm": "Continuous Light Temperature — 冷暖色溫連續回饋",
    "cat": "motion",
    "topic": "gestures",
    "tags": [
      "continuous-control",
      "drag",
      "color",
      "theme"
    ],
    "keywords": [
      "Continuous Light Temperature",
      "冷暖色溫連續回饋",
      "liquid glass",
      "material",
      "glass"
    ],
    "ds": "兩側滑塊同步移動 112px，After 光色和背景隨位置連續改變，Before 只在端點跳變。",
    "use": "適合色溫、亮度、混色等連續控制；正式產品應即時更新值並提供鍵盤與可讀數值。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3200,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      400,
      700,
      1000,
      1200,
      1500,
      1800,
      2100,
      2400,
      2600,
      2800,
      3200,
      3201,
      6400
    ],
    "source": {
      "referenceId": "liquid-glass-interaction-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 140,
        "n1": 350
      }
    }
  },
  {
    "id": "pointer-responsive-rim-light",
    "number": 94,
    "nm": "Pointer-responsive Rim Light — 游標跟隨玻璃高光",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "responsive-lighting",
      "hover",
      "shadow",
      "depth"
    ],
    "keywords": [
      "Pointer-responsive Rim Light",
      "游標跟隨玻璃高光",
      "liquid glass",
      "material",
      "glass"
    ],
    "ds": "兩側游標同步移動，After 的邊緣高光與游標沿同一水平路徑移動，Before 高光固定。",
    "use": "適合少量具材質特色的桌面控制項；觸控或 reduced motion 應使用穩定高光，不能只靠光影傳達狀態。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3200,
    "previewTimeMs": 1000,
    "checkTimes": [
      0,
      400,
      700,
      1000,
      1200,
      1500,
      1800,
      2100,
      2400,
      2600,
      2800,
      3200,
      3201,
      6400
    ],
    "source": {
      "referenceId": "liquid-glass-interaction-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 351,
        "n1": 773
      }
    }
  },
  {
    "id": "selected-bar-highlight",
    "number": 95,
    "nm": "Selected Bar Highlight — 選中資料柱高亮",
    "cat": "detail",
    "topic": "visual-clarity",
    "tags": [
      "chart",
      "emphasis",
      "data-selection",
      "contrast"
    ],
    "keywords": [
      "Selected Bar Highlight",
      "選中資料柱高亮",
      "creative interaction",
      "widget"
    ],
    "ds": "兩側顯示同一組資料與選中讀值；After 以亮柱、輪廓與淡化其他柱建立焦點。",
    "use": "適合可探查的能耗、營收與活動圖表。保留原始數據與可讀標籤，不能只依顏色表達選取。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 1400,
    "checkTimes": [
      0,
      1,
      400,
      650,
      900,
      1100,
      1400,
      1800,
      2100,
      2500,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "creative-app-interactions-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 660,
        "n1": 1259
      }
    }
  },
  {
    "id": "radial-value-control",
    "number": 96,
    "nm": "Radial Value Control — 環形數值控制",
    "cat": "motion",
    "topic": "gestures",
    "tags": [
      "continuous-control",
      "radial-control",
      "settings",
      "direct-labels"
    ],
    "keywords": [
      "Radial Value Control",
      "環形數值控制",
      "creative interaction",
      "widget"
    ],
    "ds": "相同溫度範圍與數值，After 用 270° 弧線顯示目前位置，數字與進度同步更新。",
    "use": "適合溫度、音量等具有刻度或儀表意象的控制。線性控制仍可能更精確、可及；正式元件提供鍵盤與數值輸入。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 1400,
    "checkTimes": [
      0,
      1,
      400,
      650,
      900,
      1100,
      1400,
      1800,
      2100,
      2500,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "creative-app-interactions-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1320,
        "n1": 2009
      }
    }
  },
  {
    "id": "curve-scrubbing",
    "number": 97,
    "nm": "Curve Scrubbing — 曲線資料點探查",
    "cat": "motion",
    "topic": "gestures",
    "tags": [
      "chart",
      "drag",
      "chart-scrubbing",
      "direct-labels"
    ],
    "keywords": [
      "Curve Scrubbing",
      "曲線資料點探查",
      "creative interaction",
      "widget"
    ],
    "ds": "兩側以相同位置探查同一曲線；After 顯示貼在曲線上的資料點與垂直導引線。",
    "use": "適合走勢、活動及時間序列圖表；真實數據使用時間索引與插值規則，支援鍵盤、觸控與可讀資料表。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 1400,
    "checkTimes": [
      0,
      1,
      400,
      650,
      900,
      1100,
      1400,
      1800,
      2100,
      2500,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "creative-app-interactions-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2070,
        "n1": 2729
      }
    }
  },
  {
    "id": "synchronized-media-feedback",
    "number": 98,
    "nm": "Synchronized Media Feedback — 播放狀態多元素聯動",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "progress-indicator",
      "secondary-motion",
      "state-sync",
      "button"
    ],
    "keywords": [
      "Synchronized Media Feedback",
      "播放狀態多元素聯動",
      "creative interaction",
      "widget"
    ],
    "ds": "兩側播放狀態與進度一致；After 的唱片及示意音量條跟隨播放狀態動作，暫停後停止。",
    "use": "適合音樂與媒體播放器。裝飾音量條不代表真實音訊分析；實際播放事件與進度才是單一真相。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 1400,
    "checkTimes": [
      0,
      1,
      399,
      400,
      700,
      1100,
      1400,
      1799,
      1800,
      2200,
      2599,
      2600,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "creative-app-interactions-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2820,
        "n1": 3509
      }
    }
  },
  {
    "id": "liquid-level-progress",
    "number": 99,
    "nm": "Liquid Level Progress — 液位進度回饋",
    "cat": "feedback",
    "topic": "feedback-progress",
    "tags": [
      "progress-indicator",
      "liquid-level",
      "completion",
      "secondary-motion"
    ],
    "keywords": [
      "Liquid Level Progress",
      "液位進度回饋",
      "creative interaction",
      "widget"
    ],
    "ds": "同一補水目標與攝取量；After 以液位高度和短暫波紋表達進度，數字始終可讀。",
    "use": "適合有實體隱喻的進度，如飲水、容量與電量。保留精確數字；非流體模擬，不應以波紋代替真實數值。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 1400,
    "checkTimes": [
      0,
      1,
      400,
      575,
      750,
      1000,
      1175,
      1350,
      1400,
      1800,
      1900,
      2200,
      2500,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "creative-app-interactions-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 4350,
        "n1": 4949
      }
    }
  },
  {
    "id": "central-navigation-action",
    "number": 100,
    "nm": "Central Navigation Action — 中央主操作與導航分離",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "navigation",
      "button",
      "menu",
      "transform-origin"
    ],
    "keywords": [
      "Central Navigation Action",
      "中央主操作與導航分離",
      "creative interaction",
      "bottom navigation"
    ],
    "ds": "同一發文操作與導航狀態；After 將中央新增按鈕和分頁明確區分，編輯面板從操作位置附近展開。",
    "use": "適合高頻創建操作，如新增紀錄或發文。主操作不是目的地，不應改變目前分頁；需提供關閉、焦點管理及可及名稱。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 1400,
    "checkTimes": [
      0,
      1,
      400,
      500,
      700,
      1100,
      1400,
      1800,
      1950,
      2100,
      2500,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "bottom-navigation-designs-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1020,
        "n1": 1739
      }
    }
  },
  {
    "id": "grouped-bottom-navigation",
    "number": 101,
    "nm": "Grouped Bottom Navigation — 主導航與全域功能分組",
    "cat": "eff",
    "topic": "interaction",
    "tags": [
      "navigation",
      "grouping",
      "navigation-group",
      "visual-hierarchy"
    ],
    "keywords": [
      "Grouped Bottom Navigation",
      "主導航與全域功能分組",
      "creative interaction",
      "bottom navigation"
    ],
    "ds": "相同五個入口、順序與文字；After 分開主要目的地和通知、個人資料等全域功能。",
    "use": "適合有明確主導航與全域工具區別的 App；不可把分組當成任意裝飾，保留一致操作區與可及名稱。",
    "profile": "standard",
    "kind": "static",
    "cycleMs": null,
    "previewTimeMs": 0,
    "checkTimes": [
      0,
      1,
      1000
    ],
    "source": {
      "referenceId": "bottom-navigation-designs-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 1770,
        "n1": 2459
      }
    }
  },
  {
    "id": "sliding-tab-indicator",
    "number": 102,
    "nm": "Sliding Tab Indicator — 固定分頁與滑動指示線",
    "cat": "motion",
    "topic": "transitions",
    "tags": [
      "navigation",
      "tabs",
      "slide",
      "default-selection"
    ],
    "keywords": [
      "Sliding Tab Indicator",
      "固定分頁與滑動指示線",
      "creative interaction",
      "bottom navigation"
    ],
    "ds": "分頁位置與選取文字立即更新；After 僅讓細指示線滑向目標，避免重排導航或等待選取。",
    "use": "適合等寬底部導航與分頁列。正式產品以實際導航狀態驅動，支援 reduced motion 與鍵盤操作；不是載入進度條。",
    "profile": "standard",
    "kind": "motion",
    "cycleMs": 3000,
    "previewTimeMs": 550,
    "checkTimes": [
      0,
      1,
      399,
      400,
      550,
      700,
      1000,
      1400,
      1799,
      1800,
      1950,
      2100,
      2400,
      3000,
      3001,
      6000
    ],
    "source": {
      "referenceId": "bottom-navigation-designs-reference",
      "included": false,
      "observation": {
        "mode": "frame-range",
        "n0": 2490,
        "n1": 3209
      }
    }
  }
];
  if (typeof module === "object" && module.exports) module.exports = registry;
  else root.UI_LAB_REGISTRY = registry;
})(globalThis);
