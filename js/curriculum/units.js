// =========================================================
// Everyday English Studio V4 — 12 Progressive Phonics & Vocabulary Units
// - True 3-Tier Vocabulary Ladder: Lv.1 (12 words) / Lv.2 (12 new words) / Lv.3 (12 new words) = 432 entries!
// - Kid-Friendly Self-Coaching Action Cards (zero adult IPA jargon!)
// - Level-Matched Ear Pairs & Oral Speaking Prompts
// =========================================================

export const DIFFICULTY_LEVELS = [
  {
    id: 'lv1',
    short: 'Lv.1 入門',
    label: 'Lv.1 入門基礎詞',
    desc: '3–4 字母核心單字、二選一聽辨與超短句開口'
  },
  {
    id: 'lv2',
    short: 'Lv.2 進階',
    label: 'Lv.2 連讀生活詞',
    desc: '4–5 字母子音群生活詞與 5–7 字實用短句'
  },
  {
    id: 'lv3',
    short: 'Lv.3 挑戰',
    label: 'Lv.3 雙音節活用詞',
    desc: '雙音節與複合高頻詞、全鍵盤拼寫與自然長句'
  }
];

export const UNITS = [
  {
    "id": "u01-ae",
    "code": "Unit 01",
    "stage": "Stage 1｜核心短母音與特殊雙字母音",
    "priority": true,
    "title": "短母音 a 與 e 嘴巴大小大對決",
    "subtitle": "一看嘴巴張多大，立刻分清楚 pan / pen、bad / bed、hand / desk",
    "kidIntro": "這兩個音最容易搞混，但其實超好記——只要摸摸下巴有沒有往下掉就知道了！",
    "compareWords": [
      "pan",
      "pen",
      "bad",
      "bed"
    ],
    "kidTips": [
      {
        "icon": "🍎",
        "title": "大嘴巴短 a（下巴往下掉！）",
        "desc": "假裝要咬一大口大蘋果，嘴巴張到最大，手放在下巴下面會感覺下巴明顯往下推！",
        "demoWords": [
          "pan",
          "bad",
          "bat"
        ]
      },
      {
        "icon": "😊",
        "title": "微笑嘴短 e（嘴角微微笑！）",
        "desc": "嘴巴只要打開「一根手指頭」的寬度，嘴角往兩邊微微笑，短短唸一聲就收住！",
        "demoWords": [
          "pen",
          "bed",
          "pet"
        ]
      }
    ],
    "parentTip": "陪練時可以和孩子玩「猜嘴型遊戲」：大人不出聲只做大嘴巴或微笑嘴，讓孩子猜是 pan 還是 pen！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・3 字母核心單音節",
        "words": [
          {
            "word": "pan",
            "chunks": [
              "p",
              "a",
              "n"
            ],
            "zh": "平底鍋",
            "example": "A hot pan."
          },
          {
            "word": "pen",
            "chunks": [
              "p",
              "e",
              "n"
            ],
            "zh": "原子筆",
            "example": "My red pen."
          },
          {
            "word": "bad",
            "chunks": [
              "b",
              "a",
              "d"
            ],
            "zh": "壞的",
            "example": "It is not bad."
          },
          {
            "word": "bed",
            "chunks": [
              "b",
              "e",
              "d"
            ],
            "zh": "床鋪",
            "example": "Sit on the bed."
          },
          {
            "word": "bat",
            "chunks": [
              "b",
              "a",
              "t"
            ],
            "zh": "蝙蝠／球棒",
            "example": "I see a bat."
          },
          {
            "word": "bet",
            "chunks": [
              "b",
              "e",
              "t"
            ],
            "zh": "打賭／猜測",
            "example": "Yes, I bet!"
          },
          {
            "word": "pat",
            "chunks": [
              "p",
              "a",
              "t"
            ],
            "zh": "輕拍",
            "example": "Pat the dog."
          },
          {
            "word": "pet",
            "chunks": [
              "p",
              "e",
              "t"
            ],
            "zh": "寵物",
            "example": "My cute pet cat."
          },
          {
            "word": "man",
            "chunks": [
              "m",
              "a",
              "n"
            ],
            "zh": "男人（一位）",
            "example": "A tall man."
          },
          {
            "word": "men",
            "chunks": [
              "m",
              "e",
              "n"
            ],
            "zh": "男人們（多位）",
            "example": "I see two men."
          },
          {
            "word": "bag",
            "chunks": [
              "b",
              "a",
              "g"
            ],
            "zh": "書包／袋子",
            "example": "In my red bag."
          },
          {
            "word": "red",
            "chunks": [
              "r",
              "e",
              "d"
            ],
            "zh": "紅色的",
            "example": "It is red."
          }
        ],
        "earPairs": [
          {
            "target": "pan",
            "options": [
              "pan",
              "pen"
            ],
            "focusSound": "大嘴巴 a vs 微笑 e",
            "hint": "嘴巴張大、下巴往下的是 a：pan（平底鍋）"
          },
          {
            "target": "pen",
            "options": [
              "pan",
              "pen"
            ],
            "focusSound": "大嘴巴 a vs 微笑 e",
            "hint": "嘴角微微笑、短短的是 e：pen（原子筆）"
          },
          {
            "target": "bed",
            "options": [
              "bad",
              "bed"
            ],
            "focusSound": "大嘴巴 a vs 微笑 e",
            "hint": "微笑嘴短 e：bed（床鋪）"
          },
          {
            "target": "bad",
            "options": [
              "bad",
              "bed"
            ],
            "focusSound": "大嘴巴 a vs 微笑 e",
            "hint": "大嘴巴短 a：bad（壞的）"
          },
          {
            "target": "bat",
            "options": [
              "bat",
              "bet"
            ],
            "focusSound": "大嘴巴 a vs 微笑 e",
            "hint": "大嘴巴短 a：bat（蝙蝠）"
          },
          {
            "target": "pet",
            "options": [
              "pat",
              "pet"
            ],
            "focusSound": "大嘴巴 a vs 微笑 e",
            "hint": "微笑嘴短 e：pet（寵物）"
          }
        ],
        "speakItems": [
          {
            "text": "pan",
            "zh": "平底鍋（張大嘴巴唸短 a）",
            "focus": [
              "pan"
            ]
          },
          {
            "text": "pen",
            "zh": "原子筆（嘴角微微笑唸短 e）",
            "focus": [
              "pen"
            ]
          },
          {
            "text": "a red pen",
            "zh": "一支紅筆",
            "focus": [
              "red",
              "pen"
            ]
          },
          {
            "text": "It is my bag.",
            "zh": "這是我的書包。",
            "focus": [
              "bag"
            ]
          },
          {
            "text": "My pet is on the bed.",
            "zh": "我的寵物在床上。",
            "focus": [
              "pet",
              "bed"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・4–5 字母生活連讀詞",
        "words": [
          {
            "word": "hand",
            "chunks": [
              "h",
              "a",
              "n",
              "d"
            ],
            "zh": "手",
            "example": "Raise your right hand."
          },
          {
            "word": "desk",
            "chunks": [
              "d",
              "e",
              "s",
              "k"
            ],
            "zh": "書桌",
            "example": "Put it on my desk."
          },
          {
            "word": "flag",
            "chunks": [
              "f",
              "l",
              "a",
              "g"
            ],
            "zh": "旗幟",
            "example": "Wave the small red flag."
          },
          {
            "word": "tent",
            "chunks": [
              "t",
              "e",
              "n",
              "t"
            ],
            "zh": "帳篷",
            "example": "We sleep in a tent."
          },
          {
            "word": "clap",
            "chunks": [
              "c",
              "l",
              "a",
              "p"
            ],
            "zh": "拍手",
            "example": "Clap your hands with me."
          },
          {
            "word": "step",
            "chunks": [
              "s",
              "t",
              "e",
              "p"
            ],
            "zh": "台階／腳步",
            "example": "Watch your step right here."
          },
          {
            "word": "crab",
            "chunks": [
              "c",
              "r",
              "a",
              "b"
            ],
            "zh": "螃蟹",
            "example": "A red crab walks fast."
          },
          {
            "word": "dress",
            "chunks": [
              "d",
              "r",
              "e",
              "ss"
            ],
            "zh": "洋裝",
            "example": "She wears a blue dress."
          },
          {
            "word": "lamp",
            "chunks": [
              "l",
              "a",
              "m",
              "p"
            ],
            "zh": "檯燈",
            "example": "Turn on the desk lamp."
          },
          {
            "word": "bell",
            "chunks": [
              "b",
              "e",
              "ll"
            ],
            "zh": "鈴鐺／鐘",
            "example": "I hear the school bell."
          },
          {
            "word": "sand",
            "chunks": [
              "s",
              "a",
              "n",
              "d"
            ],
            "zh": "沙子",
            "example": "Play on the warm sand."
          },
          {
            "word": "nest",
            "chunks": [
              "n",
              "e",
              "s",
              "t"
            ],
            "zh": "鳥巢",
            "example": "Eggs are in the nest."
          }
        ],
        "earPairs": [
          {
            "target": "hand",
            "options": [
              "hand",
              "desk",
              "sand"
            ],
            "focusSound": "短 a + nd",
            "hint": "h 開頭、大嘴巴短 a：hand（手）"
          },
          {
            "target": "desk",
            "options": [
              "desk",
              "dress",
              "nest"
            ],
            "focusSound": "短 e + sk",
            "hint": "d 開頭、微笑短 e、sk 結尾：desk（書桌）"
          },
          {
            "target": "clap",
            "options": [
              "clap",
              "crab",
              "step"
            ],
            "focusSound": "cl + 短 a",
            "hint": "cl 滑行開頭加上大嘴巴 a：clap（拍手）"
          },
          {
            "target": "step",
            "options": [
              "step",
              "clap",
              "tent"
            ],
            "focusSound": "st + 短 e",
            "hint": "st 開頭加上微笑嘴 e：step（台階）"
          },
          {
            "target": "lamp",
            "options": [
              "lamp",
              "sand",
              "bell"
            ],
            "focusSound": "短 a + mp",
            "hint": "l 開頭加上大嘴巴 a：lamp（檯燈）"
          },
          {
            "target": "bell",
            "options": [
              "bell",
              "nest",
              "tent"
            ],
            "focusSound": "短 e + ll",
            "hint": "b 開頭加上微笑嘴 e：bell（鈴鐺）"
          }
        ],
        "speakItems": [
          {
            "text": "hand and desk",
            "zh": "手與書桌（大嘴巴 a 對比微笑 e）",
            "focus": [
              "hand",
              "desk"
            ]
          },
          {
            "text": "Turn on the desk lamp.",
            "zh": "打開書桌上的檯燈。",
            "focus": [
              "desk",
              "lamp"
            ]
          },
          {
            "text": "A crab is on the sand.",
            "zh": "沙子上有一隻螃蟹。",
            "focus": [
              "crab",
              "sand"
            ]
          },
          {
            "text": "We sleep in a big tent.",
            "zh": "我們睡在大帳篷裡。",
            "focus": [
              "tent"
            ]
          },
          {
            "text": "Three eggs are in the nest.",
            "zh": "鳥巢裡有三顆蛋。",
            "focus": [
              "nest"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節高頻活用詞",
        "words": [
          {
            "word": "apple",
            "chunks": [
              "a",
              "pp",
              "l",
              "e"
            ],
            "zh": "蘋果",
            "example": "I eat a crisp red apple after lunch."
          },
          {
            "word": "seven",
            "chunks": [
              "s",
              "e",
              "v",
              "e",
              "n"
            ],
            "zh": "七",
            "example": "School starts at seven thirty every morning."
          },
          {
            "word": "jacket",
            "chunks": [
              "j",
              "a",
              "ck",
              "e",
              "t"
            ],
            "zh": "夾克／外套",
            "example": "Put on your warm jacket before going outside."
          },
          {
            "word": "helmet",
            "chunks": [
              "h",
              "e",
              "l",
              "m",
              "e",
              "t"
            ],
            "zh": "安全帽",
            "example": "Always wear a helmet when you ride a bike."
          },
          {
            "word": "basket",
            "chunks": [
              "b",
              "a",
              "s",
              "k",
              "e",
              "t"
            ],
            "zh": "籃子",
            "example": "Carry the fruit basket to the picnic table."
          },
          {
            "word": "lemon",
            "chunks": [
              "l",
              "e",
              "m",
              "o",
              "n"
            ],
            "zh": "檸檬",
            "example": "This yellow lemon tastes fresh and sour."
          },
          {
            "word": "rabbit",
            "chunks": [
              "r",
              "a",
              "bb",
              "i",
              "t"
            ],
            "zh": "兔子",
            "example": "A white rabbit hopped into the green garden."
          },
          {
            "word": "melon",
            "chunks": [
              "m",
              "e",
              "l",
              "o",
              "n"
            ],
            "zh": "甜瓜／哈密瓜",
            "example": "Mom cut a sweet green melon for dessert."
          },
          {
            "word": "planet",
            "chunks": [
              "p",
              "l",
              "a",
              "n",
              "e",
              "t"
            ],
            "zh": "行星",
            "example": "Mars is often called the dusty red planet."
          },
          {
            "word": "tennis",
            "chunks": [
              "t",
              "e",
              "nn",
              "i",
              "s"
            ],
            "zh": "網球",
            "example": "We played tennis together at the park court."
          },
          {
            "word": "blanket",
            "chunks": [
              "b",
              "l",
              "a",
              "n",
              "k",
              "e",
              "t"
            ],
            "zh": "毛毯",
            "example": "Fold your soft blanket neatly on the bed."
          },
          {
            "word": "present",
            "chunks": [
              "p",
              "r",
              "e",
              "s",
              "e",
              "n",
              "t"
            ],
            "zh": "禮物",
            "example": "We wrapped a birthday present for our friend."
          }
        ],
        "earPairs": [
          {
            "target": "jacket",
            "options": [
              "jacket",
              "basket",
              "helmet"
            ],
            "focusSound": "雙音節短 a",
            "hint": "j 開頭加上大嘴巴短 a：jacket（外套）"
          },
          {
            "target": "helmet",
            "options": [
              "helmet",
              "jacket",
              "present"
            ],
            "focusSound": "雙音節短 e",
            "hint": "h 開頭加上微笑嘴短 e：helmet（安全帽）"
          },
          {
            "target": "lemon",
            "options": [
              "lemon",
              "melon",
              "seven"
            ],
            "focusSound": "l vs m + 短 e",
            "hint": "l 開頭加上微笑短 e：lemon（檸檬）"
          },
          {
            "target": "planet",
            "options": [
              "planet",
              "blanket",
              "rabbit"
            ],
            "focusSound": "pl + 短 a",
            "hint": "pl 滑行開頭加上大嘴巴 a：planet（行星）"
          },
          {
            "target": "tennis",
            "options": [
              "tennis",
              "seven",
              "present"
            ],
            "focusSound": "t + 短 e",
            "hint": "t 開頭加上微笑短 e：tennis（網球）"
          },
          {
            "target": "blanket",
            "options": [
              "blanket",
              "basket",
              "planet"
            ],
            "focusSound": "bl + 短 a",
            "hint": "bl 開頭加上大嘴巴 a：blanket（毛毯）"
          }
        ],
        "speakItems": [
          {
            "text": "jacket, helmet, basket",
            "zh": "外套、安全帽、籃子（雙音節 a 與 e 切換）",
            "focus": [
              "jacket",
              "helmet",
              "basket"
            ]
          },
          {
            "text": "Always wear a helmet on your bike.",
            "zh": "騎腳踏車時一定要戴好安全帽。",
            "focus": [
              "helmet"
            ]
          },
          {
            "text": "Put the red apple in the basket.",
            "zh": "把紅蘋果放進籃子裡。",
            "focus": [
              "apple",
              "basket"
            ]
          },
          {
            "text": "Earth is a bright blue planet.",
            "zh": "地球是一顆明亮的藍色行星。",
            "focus": [
              "planet"
            ]
          },
          {
            "text": "Fold your soft blanket every morning.",
            "zh": "每天早上把柔軟的毛毯摺整齊。",
            "focus": [
              "blanket"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "pan",
        "chunks": [
          "p",
          "a",
          "n"
        ],
        "zh": "平底鍋",
        "example": "A hot pan."
      },
      {
        "word": "pen",
        "chunks": [
          "p",
          "e",
          "n"
        ],
        "zh": "原子筆",
        "example": "My red pen."
      },
      {
        "word": "bad",
        "chunks": [
          "b",
          "a",
          "d"
        ],
        "zh": "壞的",
        "example": "It is not bad."
      },
      {
        "word": "bed",
        "chunks": [
          "b",
          "e",
          "d"
        ],
        "zh": "床鋪",
        "example": "Sit on the bed."
      },
      {
        "word": "bat",
        "chunks": [
          "b",
          "a",
          "t"
        ],
        "zh": "蝙蝠／球棒",
        "example": "I see a bat."
      },
      {
        "word": "bet",
        "chunks": [
          "b",
          "e",
          "t"
        ],
        "zh": "打賭／猜測",
        "example": "Yes, I bet!"
      },
      {
        "word": "pat",
        "chunks": [
          "p",
          "a",
          "t"
        ],
        "zh": "輕拍",
        "example": "Pat the dog."
      },
      {
        "word": "pet",
        "chunks": [
          "p",
          "e",
          "t"
        ],
        "zh": "寵物",
        "example": "My cute pet cat."
      },
      {
        "word": "man",
        "chunks": [
          "m",
          "a",
          "n"
        ],
        "zh": "男人（一位）",
        "example": "A tall man."
      },
      {
        "word": "men",
        "chunks": [
          "m",
          "e",
          "n"
        ],
        "zh": "男人們（多位）",
        "example": "I see two men."
      },
      {
        "word": "bag",
        "chunks": [
          "b",
          "a",
          "g"
        ],
        "zh": "書包／袋子",
        "example": "In my red bag."
      },
      {
        "word": "red",
        "chunks": [
          "r",
          "e",
          "d"
        ],
        "zh": "紅色的",
        "example": "It is red."
      }
    ]
  },
  {
    "id": "u02-digraphs",
    "code": "Unit 02",
    "stage": "Stage 1｜核心短母音與特殊雙字母音",
    "priority": true,
    "title": "雙字母合體新聲音 sh / ch / th",
    "subtitle": "兩個字母手牽手變成一個全新聲音：ship, chip, thin, lunch, weather",
    "kidIntro": "看到 s+h、c+h、t+h 千萬別一個字母一個字母分開唸，它們合體變身成新聲音囉！",
    "compareWords": [
      "ship",
      "chip",
      "thin"
    ],
    "kidTips": [
      {
        "icon": "🤫",
        "title": "安靜吹氣音 sh（長長噓——）",
        "desc": "嘴唇微微往前嘟起來，像在圖書館請大家安靜一樣，長長吹氣「噓——」！",
        "demoWords": [
          "ship",
          "shop",
          "fish"
        ]
      },
      {
        "icon": "🚂",
        "title": "小火車噴氣 ch（短促ㄑㄩ！）",
        "desc": "像小火車剛啟動或打噴嚏，舌尖頂一下再短促噴一口氣，一秒收住不能拖長！",
        "demoWords": [
          "chip",
          "chat",
          "rich"
        ]
      },
      {
        "icon": "👅",
        "title": "小舌頭探頭 th（舌尖夾牙齒！）",
        "desc": "把舌頭尖尖輕輕伸到上下牙齒中間吹氣！如果舌頭偷懶縮回去，就會唸成錯的 s 喔！",
        "demoWords": [
          "thin",
          "bath",
          "this"
        ]
      }
    ],
    "parentTip": "練 th 時讓孩子拿手機自拍鏡頭或小鏡子看一眼「有沒有看到一點點舌尖」，一秒就能抓對咬舌音！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・基礎 sh / ch / th 短詞",
        "words": [
          {
            "word": "ship",
            "chunks": [
              "sh",
              "i",
              "p"
            ],
            "zh": "大船",
            "example": "A big ship."
          },
          {
            "word": "shop",
            "chunks": [
              "sh",
              "o",
              "p"
            ],
            "zh": "商店",
            "example": "Go to the shop."
          },
          {
            "word": "fish",
            "chunks": [
              "f",
              "i",
              "sh"
            ],
            "zh": "魚",
            "example": "I see a fish."
          },
          {
            "word": "dish",
            "chunks": [
              "d",
              "i",
              "sh"
            ],
            "zh": "盤子",
            "example": "A clean dish."
          },
          {
            "word": "chip",
            "chunks": [
              "ch",
              "i",
              "p"
            ],
            "zh": "洋芋片",
            "example": "One potato chip."
          },
          {
            "word": "chat",
            "chunks": [
              "ch",
              "a",
              "t"
            ],
            "zh": "聊天",
            "example": "We can chat."
          },
          {
            "word": "rich",
            "chunks": [
              "r",
              "i",
              "ch"
            ],
            "zh": "豐富的／富有的",
            "example": "Rich dark soil."
          },
          {
            "word": "thin",
            "chunks": [
              "th",
              "i",
              "n"
            ],
            "zh": "薄的／細的",
            "example": "It is very thin."
          },
          {
            "word": "bath",
            "chunks": [
              "b",
              "a",
              "th"
            ],
            "zh": "洗澡",
            "example": "Take a warm bath."
          },
          {
            "word": "math",
            "chunks": [
              "m",
              "a",
              "th"
            ],
            "zh": "數學",
            "example": "I like math."
          },
          {
            "word": "this",
            "chunks": [
              "th",
              "i",
              "s"
            ],
            "zh": "這個",
            "example": "Look at this."
          },
          {
            "word": "that",
            "chunks": [
              "th",
              "a",
              "t"
            ],
            "zh": "那個",
            "example": "What is that?"
          }
        ],
        "earPairs": [
          {
            "target": "ship",
            "options": [
              "ship",
              "chip"
            ],
            "focusSound": "噓氣 sh vs 噴氣 ch",
            "hint": "長長吹氣「噓—」開頭是 sh：ship（大船）"
          },
          {
            "target": "chip",
            "options": [
              "ship",
              "chip"
            ],
            "focusSound": "噓氣 sh vs 噴氣 ch",
            "hint": "短促噴氣開頭是 ch：chip（洋芋片）"
          },
          {
            "target": "thin",
            "options": [
              "thin",
              "ship"
            ],
            "focusSound": "探頭 th vs 噓氣 sh",
            "hint": "舌尖輕夾牙齒吹氣是 th：thin（薄的）"
          },
          {
            "target": "fish",
            "options": [
              "fish",
              "dish"
            ],
            "focusSound": "字尾 sh",
            "hint": "f 輕咬下唇開頭、sh 結尾：fish（魚）"
          },
          {
            "target": "bath",
            "options": [
              "bath",
              "math"
            ],
            "focusSound": "字尾 th",
            "hint": "b 開頭、舌尖探頭 th 結尾：bath（洗澡）"
          },
          {
            "target": "that",
            "options": [
              "that",
              "chat"
            ],
            "focusSound": "有聲 th vs ch",
            "hint": "舌尖探頭有聲 th 開頭：that（那個）"
          }
        ],
        "speakItems": [
          {
            "text": "ship",
            "zh": "大船（嘟嘴長吹氣 sh）",
            "focus": [
              "ship"
            ]
          },
          {
            "text": "thin",
            "zh": "薄的（舌尖探出牙齒吹氣 th）",
            "focus": [
              "thin"
            ]
          },
          {
            "text": "a big fish",
            "zh": "一條大魚",
            "focus": [
              "fish"
            ]
          },
          {
            "text": "Look at that ship.",
            "zh": "看那艘大船。",
            "focus": [
              "that",
              "ship"
            ]
          },
          {
            "text": "Take a warm bath.",
            "zh": "洗個溫暖的澡。",
            "focus": [
              "bath"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・生活常見 5 字母合體音詞",
        "words": [
          {
            "word": "shell",
            "chunks": [
              "sh",
              "e",
              "ll"
            ],
            "zh": "貝殼",
            "example": "A pink sea shell."
          },
          {
            "word": "brush",
            "chunks": [
              "b",
              "r",
              "u",
              "sh"
            ],
            "zh": "刷子／刷牙",
            "example": "Brush your hair well."
          },
          {
            "word": "fresh",
            "chunks": [
              "f",
              "r",
              "e",
              "sh"
            ],
            "zh": "新鮮的",
            "example": "Eat some fresh fruit."
          },
          {
            "word": "shark",
            "chunks": [
              "sh",
              "ar",
              "k"
            ],
            "zh": "鯊魚",
            "example": "A shark swims fast."
          },
          {
            "word": "lunch",
            "chunks": [
              "l",
              "u",
              "n",
              "ch"
            ],
            "zh": "午餐",
            "example": "Time for our lunch."
          },
          {
            "word": "bench",
            "chunks": [
              "b",
              "e",
              "n",
              "ch"
            ],
            "zh": "長椅",
            "example": "Sit on the park bench."
          },
          {
            "word": "chest",
            "chunks": [
              "ch",
              "e",
              "s",
              "t"
            ],
            "zh": "木箱／胸口",
            "example": "Open the wooden chest."
          },
          {
            "word": "chick",
            "chunks": [
              "ch",
              "i",
              "ck"
            ],
            "zh": "小雞",
            "example": "A tiny yellow chick."
          },
          {
            "word": "teeth",
            "chunks": [
              "t",
              "ee",
              "th"
            ],
            "zh": "牙齒",
            "example": "Brush your clean teeth."
          },
          {
            "word": "thick",
            "chunks": [
              "th",
              "i",
              "ck"
            ],
            "zh": "厚的",
            "example": "A thick winter book."
          },
          {
            "word": "cloth",
            "chunks": [
              "c",
              "l",
              "o",
              "th"
            ],
            "zh": "布／抹布",
            "example": "Wipe with a soft cloth."
          },
          {
            "word": "path",
            "chunks": [
              "p",
              "a",
              "th"
            ],
            "zh": "步道／小徑",
            "example": "Walk on the park path."
          }
        ],
        "earPairs": [
          {
            "target": "shell",
            "options": [
              "shell",
              "chest",
              "shark"
            ],
            "focusSound": "sh + 短 e",
            "hint": "sh 長吹氣加上微笑短 e：shell（貝殼）"
          },
          {
            "target": "lunch",
            "options": [
              "lunch",
              "bench",
              "brush"
            ],
            "focusSound": "字尾 ch",
            "hint": "l 開頭、短促噴氣 ch 收尾：lunch（午餐）"
          },
          {
            "target": "chick",
            "options": [
              "chick",
              "thick",
              "chest"
            ],
            "focusSound": "ch vs th",
            "hint": "小火車短促噴氣 ch 開頭：chick（小雞）"
          },
          {
            "target": "thick",
            "options": [
              "thick",
              "chick",
              "teeth"
            ],
            "focusSound": "探頭 th vs ch",
            "hint": "舌尖探出牙齒吹氣 th 開頭：thick（厚的）"
          },
          {
            "target": "teeth",
            "options": [
              "teeth",
              "path",
              "cloth"
            ],
            "focusSound": "長 ee + th",
            "hint": "微笑長音 ee 加上探頭 th 收尾：teeth（牙齒）"
          },
          {
            "target": "brush",
            "options": [
              "brush",
              "fresh",
              "bench"
            ],
            "focusSound": "br + u + sh",
            "hint": "br 開頭、長吹氣 sh 收尾：brush（刷子）"
          }
        ],
        "speakItems": [
          {
            "text": "chick and thick",
            "zh": "小雞與厚的（噴氣 ch 對比咬舌 th）",
            "focus": [
              "chick",
              "thick"
            ]
          },
          {
            "text": "Sit on this park bench.",
            "zh": "坐在這張公園長椅上。",
            "focus": [
              "bench"
            ]
          },
          {
            "text": "Brush your teeth after lunch.",
            "zh": "吃完午餐後記得刷牙。",
            "focus": [
              "brush",
              "teeth",
              "lunch"
            ]
          },
          {
            "text": "I found a pink shell.",
            "zh": "我撿到一個粉紅貝殼。",
            "focus": [
              "shell"
            ]
          },
          {
            "text": "Walk along the stone path.",
            "zh": "沿著石頭步道走。",
            "focus": [
              "path"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節自然語感詞彙",
        "words": [
          {
            "word": "shadow",
            "chunks": [
              "sh",
              "a",
              "d",
              "ow"
            ],
            "zh": "影子",
            "example": "My shadow looks long in the afternoon sun."
          },
          {
            "word": "shower",
            "chunks": [
              "sh",
              "ow",
              "er"
            ],
            "zh": "淋浴／陣雨",
            "example": "Take a quick warm shower after sports class."
          },
          {
            "word": "finish",
            "chunks": [
              "f",
              "i",
              "n",
              "i",
              "sh"
            ],
            "zh": "完成",
            "example": "Please finish your homework before dinner time."
          },
          {
            "word": "kitchen",
            "chunks": [
              "k",
              "i",
              "t",
              "ch",
              "e",
              "n"
            ],
            "zh": "廚房",
            "example": "Dad is making breakfast in the clean kitchen."
          },
          {
            "word": "teacher",
            "chunks": [
              "t",
              "ea",
              "ch",
              "er"
            ],
            "zh": "老師",
            "example": "Our English teacher smiled and helped us read."
          },
          {
            "word": "cheese",
            "chunks": [
              "ch",
              "ee",
              "s",
              "e"
            ],
            "zh": "起司",
            "example": "Would you like sliced cheese on your toast?"
          },
          {
            "word": "thunder",
            "chunks": [
              "th",
              "u",
              "n",
              "d",
              "er"
            ],
            "zh": "雷聲",
            "example": "We heard loud thunder before the heavy rain."
          },
          {
            "word": "thirty",
            "chunks": [
              "th",
              "ir",
              "t",
              "y"
            ],
            "zh": "三十",
            "example": "There are thirty days in the month of June."
          },
          {
            "word": "thirsty",
            "chunks": [
              "th",
              "ir",
              "s",
              "t",
              "y"
            ],
            "zh": "口渴的",
            "example": "Drink cool water whenever you feel thirsty."
          },
          {
            "word": "feather",
            "chunks": [
              "f",
              "ea",
              "th",
              "er"
            ],
            "zh": "羽毛",
            "example": "An owl feather is super light and soft."
          },
          {
            "word": "weather",
            "chunks": [
              "w",
              "ea",
              "th",
              "er"
            ],
            "zh": "天氣",
            "example": "Sunny spring weather is great for a picnic."
          },
          {
            "word": "brother",
            "chunks": [
              "b",
              "r",
              "o",
              "th",
              "er"
            ],
            "zh": "哥哥／弟弟",
            "example": "My brother shared his favorite book with me."
          }
        ],
        "earPairs": [
          {
            "target": "shadow",
            "options": [
              "shadow",
              "shower",
              "thunder"
            ],
            "focusSound": "sh + 短 a",
            "hint": "sh 吹氣開頭加上大嘴巴 a：shadow（影子）"
          },
          {
            "target": "kitchen",
            "options": [
              "kitchen",
              "teacher",
              "finish"
            ],
            "focusSound": "字中 ch",
            "hint": "k 開頭、中間藏著短促噴氣 ch：kitchen（廚房）"
          },
          {
            "target": "thunder",
            "options": [
              "thunder",
              "feather",
              "shower"
            ],
            "focusSound": "無聲 th 開頭",
            "hint": "舌尖探頭吹氣 th 開頭：thunder（雷聲）"
          },
          {
            "target": "thirsty",
            "options": [
              "thirsty",
              "thirty",
              "teacher"
            ],
            "focusSound": "th + ir + st",
            "hint": "中間多了清楚的 st 音：thirsty（口渴的）"
          },
          {
            "target": "weather",
            "options": [
              "weather",
              "feather",
              "brother"
            ],
            "focusSound": "w + 有聲 th",
            "hint": "圓唇 w 開頭、中間有聲咬舌 th：weather（天氣）"
          },
          {
            "target": "finish",
            "options": [
              "finish",
              "cheese",
              "kitchen"
            ],
            "focusSound": "字尾 sh",
            "hint": "f 開頭、長吹氣 sh 收尾：finish（完成）"
          }
        ],
        "speakItems": [
          {
            "text": "teacher, kitchen, weather",
            "zh": "老師、廚房、天氣（雙音節 ch 與 th 活用）",
            "focus": [
              "teacher",
              "kitchen",
              "weather"
            ]
          },
          {
            "text": "Drink water when you feel thirsty.",
            "zh": "覺得口渴時要多喝水。",
            "focus": [
              "thirsty"
            ]
          },
          {
            "text": "We heard loud thunder outside.",
            "zh": "我們聽見外面好大聲的雷響。",
            "focus": [
              "thunder"
            ]
          },
          {
            "text": "Please finish your lunch in the kitchen.",
            "zh": "請在廚房裡把午餐吃完。",
            "focus": [
              "finish",
              "kitchen"
            ]
          },
          {
            "text": "The sunny weather feels wonderful today.",
            "zh": "今天晴朗的天氣感覺真棒。",
            "focus": [
              "weather"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "ship",
        "chunks": [
          "sh",
          "i",
          "p"
        ],
        "zh": "大船",
        "example": "A big ship."
      },
      {
        "word": "shop",
        "chunks": [
          "sh",
          "o",
          "p"
        ],
        "zh": "商店",
        "example": "Go to the shop."
      },
      {
        "word": "fish",
        "chunks": [
          "f",
          "i",
          "sh"
        ],
        "zh": "魚",
        "example": "I see a fish."
      },
      {
        "word": "dish",
        "chunks": [
          "d",
          "i",
          "sh"
        ],
        "zh": "盤子",
        "example": "A clean dish."
      },
      {
        "word": "chip",
        "chunks": [
          "ch",
          "i",
          "p"
        ],
        "zh": "洋芋片",
        "example": "One potato chip."
      },
      {
        "word": "chat",
        "chunks": [
          "ch",
          "a",
          "t"
        ],
        "zh": "聊天",
        "example": "We can chat."
      },
      {
        "word": "rich",
        "chunks": [
          "r",
          "i",
          "ch"
        ],
        "zh": "豐富的／富有的",
        "example": "Rich dark soil."
      },
      {
        "word": "thin",
        "chunks": [
          "th",
          "i",
          "n"
        ],
        "zh": "薄的／細的",
        "example": "It is very thin."
      },
      {
        "word": "bath",
        "chunks": [
          "b",
          "a",
          "th"
        ],
        "zh": "洗澡",
        "example": "Take a warm bath."
      },
      {
        "word": "math",
        "chunks": [
          "m",
          "a",
          "th"
        ],
        "zh": "數學",
        "example": "I like math."
      },
      {
        "word": "this",
        "chunks": [
          "th",
          "i",
          "s"
        ],
        "zh": "這個",
        "example": "Look at this."
      },
      {
        "word": "that",
        "chunks": [
          "th",
          "a",
          "t"
        ],
        "zh": "那個",
        "example": "What is that?"
      }
    ]
  },
  {
    "id": "u03-iou",
    "code": "Unit 03",
    "stage": "Stage 1｜核心短母音與特殊雙字母音",
    "priority": false,
    "title": "短母音 i / o / u 三種嘴型秒分辨",
    "subtitle": "用嘴唇扁圓與肚子用力感，分清 big / box / bug、milk / frog / drum",
    "kidIntro": "把 i、o、u 排在一起超好玩：一個扁扁嘴、一個大圓嘴、一個像肚子輕輕嘆口氣！",
    "compareWords": [
      "big",
      "box",
      "bug"
    ],
    "kidTips": [
      {
        "icon": "🐭",
        "title": "扁扁小短音 i（big, sit）",
        "desc": "嘴唇自然放鬆扁扁的，像小老鼠一樣快速短促唸一聲「ㄧ」，不要拉長變成 ee 喔！",
        "demoWords": [
          "big",
          "sit",
          "pig"
        ]
      },
      {
        "icon": "😮",
        "title": "看牙醫圓嘴 o（box, hot）",
        "desc": "像醫生說「嘴巴張開說ㄚ—」，嘴巴圓圓往下打開，聲音響亮清楚！",
        "demoWords": [
          "box",
          "hot",
          "dog"
        ]
      },
      {
        "icon": "😮‍💨",
        "title": "肚子輕推短 u（sun, cup）",
        "desc": "嘴巴放鬆微開，肚子輕輕用力推一下，短短發出一聲「ㄜ」！",
        "demoWords": [
          "sun",
          "cup",
          "bug"
        ]
      }
    ],
    "parentTip": "拿桌上的杯子（cup）和盒子（box）輪流指認，讓孩子比比看 hot（圓嘴 o）跟 cup（輕短 u）嘴型哪裡不同。",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・3 字母日常短母音詞",
        "words": [
          {
            "word": "big",
            "chunks": [
              "b",
              "i",
              "g"
            ],
            "zh": "大的",
            "example": "A big dog."
          },
          {
            "word": "sit",
            "chunks": [
              "s",
              "i",
              "t"
            ],
            "zh": "坐下",
            "example": "Sit by me."
          },
          {
            "word": "pin",
            "chunks": [
              "p",
              "i",
              "n"
            ],
            "zh": "別針／大頭針",
            "example": "A small pin."
          },
          {
            "word": "pig",
            "chunks": [
              "p",
              "i",
              "g"
            ],
            "zh": "小豬",
            "example": "A pink pig."
          },
          {
            "word": "box",
            "chunks": [
              "b",
              "o",
              "x"
            ],
            "zh": "箱子／盒子",
            "example": "In the box."
          },
          {
            "word": "hot",
            "chunks": [
              "h",
              "o",
              "t"
            ],
            "zh": "熱的／燙的",
            "example": "It is hot!"
          },
          {
            "word": "dog",
            "chunks": [
              "d",
              "o",
              "g"
            ],
            "zh": "小狗",
            "example": "My big dog."
          },
          {
            "word": "top",
            "chunks": [
              "t",
              "o",
              "p"
            ],
            "zh": "頂端／陀螺",
            "example": "On the top."
          },
          {
            "word": "sun",
            "chunks": [
              "s",
              "u",
              "n"
            ],
            "zh": "太陽",
            "example": "The hot sun."
          },
          {
            "word": "cup",
            "chunks": [
              "c",
              "u",
              "p"
            ],
            "zh": "杯子",
            "example": "My red cup."
          },
          {
            "word": "bug",
            "chunks": [
              "b",
              "u",
              "g"
            ],
            "zh": "小蟲子",
            "example": "A tiny bug."
          },
          {
            "word": "run",
            "chunks": [
              "r",
              "u",
              "n"
            ],
            "zh": "跑步",
            "example": "I can run."
          }
        ],
        "earPairs": [
          {
            "target": "big",
            "options": [
              "big",
              "bug"
            ],
            "focusSound": "扁嘴 i vs 輕短 u",
            "hint": "中間是扁扁放鬆的短 i：big（大的）"
          },
          {
            "target": "bug",
            "options": [
              "big",
              "bug"
            ],
            "focusSound": "扁嘴 i vs 輕短 u",
            "hint": "中間是肚子輕推的短 u：bug（小蟲）"
          },
          {
            "target": "hot",
            "options": [
              "hot",
              "sit"
            ],
            "focusSound": "圓嘴 o vs 扁嘴 i",
            "hint": "h 開頭加上張圓嘴巴的 o：hot（燙的）"
          },
          {
            "target": "cup",
            "options": [
              "cup",
              "top"
            ],
            "focusSound": "輕短 u vs 圓嘴 o",
            "hint": "c 開頭加上輕短 u：cup（杯子）"
          },
          {
            "target": "pin",
            "options": [
              "pin",
              "sun"
            ],
            "focusSound": "扁嘴 i vs 輕短 u",
            "hint": "p 開頭加上短促 i：pin（別針）"
          },
          {
            "target": "box",
            "options": [
              "box",
              "bug"
            ],
            "focusSound": "圓嘴 o vs 輕短 u",
            "hint": "圓嘴 o 加上 ks 尾音：box（箱子）"
          }
        ],
        "speakItems": [
          {
            "text": "big",
            "zh": "大的（扁嘴短促 i）",
            "focus": [
              "big"
            ]
          },
          {
            "text": "cup",
            "zh": "杯子（輕短 u）",
            "focus": [
              "cup"
            ]
          },
          {
            "text": "a hot cup",
            "zh": "一個熱杯子",
            "focus": [
              "hot",
              "cup"
            ]
          },
          {
            "text": "The dog can run.",
            "zh": "小狗會跑步。",
            "focus": [
              "dog",
              "run"
            ]
          },
          {
            "text": "A bug is on the box.",
            "zh": "小蟲在箱子上。",
            "focus": [
              "bug",
              "box"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・4 字母雙子音連讀詞",
        "words": [
          {
            "word": "milk",
            "chunks": [
              "m",
              "i",
              "l",
              "k"
            ],
            "zh": "牛奶",
            "example": "Drink warm fresh milk."
          },
          {
            "word": "gift",
            "chunks": [
              "g",
              "i",
              "f",
              "t"
            ],
            "zh": "禮物",
            "example": "Open this nice gift."
          },
          {
            "word": "swim",
            "chunks": [
              "s",
              "w",
              "i",
              "m"
            ],
            "zh": "游泳",
            "example": "Ducks can swim well."
          },
          {
            "word": "twin",
            "chunks": [
              "t",
              "w",
              "i",
              "n"
            ],
            "zh": "雙胞胎",
            "example": "He is my twin."
          },
          {
            "word": "frog",
            "chunks": [
              "f",
              "r",
              "o",
              "g"
            ],
            "zh": "青蛙",
            "example": "A green frog jumps."
          },
          {
            "word": "drop",
            "chunks": [
              "d",
              "r",
              "o",
              "p"
            ],
            "zh": "水滴／掉落",
            "example": "One drop of water."
          },
          {
            "word": "sock",
            "chunks": [
              "s",
              "o",
              "ck"
            ],
            "zh": "襪子",
            "example": "Find my blue sock."
          },
          {
            "word": "pond",
            "chunks": [
              "p",
              "o",
              "n",
              "d"
            ],
            "zh": "池塘",
            "example": "Fish live in the pond."
          },
          {
            "word": "drum",
            "chunks": [
              "d",
              "r",
              "u",
              "m"
            ],
            "zh": "鼓",
            "example": "Beat the big drum."
          },
          {
            "word": "jump",
            "chunks": [
              "j",
              "u",
              "m",
              "p"
            ],
            "zh": "跳躍",
            "example": "Jump over the line."
          },
          {
            "word": "duck",
            "chunks": [
              "d",
              "u",
              "ck"
            ],
            "zh": "鴨子",
            "example": "A duck swims fast."
          },
          {
            "word": "club",
            "chunks": [
              "c",
              "l",
              "u",
              "b"
            ],
            "zh": "社團",
            "example": "Join our science club."
          }
        ],
        "earPairs": [
          {
            "target": "milk",
            "options": [
              "milk",
              "gift",
              "frog"
            ],
            "focusSound": "短 i + lk",
            "hint": "m 開頭加上短 i 與 lk：milk（牛奶）"
          },
          {
            "target": "sock",
            "options": [
              "sock",
              "duck",
              "pond"
            ],
            "focusSound": "圓嘴 o vs 輕短 u",
            "hint": "s 開頭加上圓嘴 o：sock（襪子）"
          },
          {
            "target": "duck",
            "options": [
              "duck",
              "sock",
              "drum"
            ],
            "focusSound": "輕短 u + ck",
            "hint": "d 開頭加上輕短 u：duck（鴨子）"
          },
          {
            "target": "pond",
            "options": [
              "pond",
              "frog",
              "jump"
            ],
            "focusSound": "圓嘴 o + nd",
            "hint": "p 開頭加上圓嘴 o：pond（池塘）"
          },
          {
            "target": "swim",
            "options": [
              "swim",
              "twin",
              "club"
            ],
            "focusSound": "sw + 短 i",
            "hint": "sw 滑行開頭加上短 i：swim（游泳）"
          },
          {
            "target": "drum",
            "options": [
              "drum",
              "drop",
              "duck"
            ],
            "focusSound": "dr + 輕短 u",
            "hint": "dr 開頭加上輕短 u 與 m 收尾：drum（鼓）"
          }
        ],
        "speakItems": [
          {
            "text": "sock and duck",
            "zh": "襪子與鴨子（圓嘴 o 對比輕短 u）",
            "focus": [
              "sock",
              "duck"
            ]
          },
          {
            "text": "I drink a cup of milk.",
            "zh": "我喝一杯牛奶。",
            "focus": [
              "milk"
            ]
          },
          {
            "text": "A green frog is by the pond.",
            "zh": "綠青蛙在池塘邊。",
            "focus": [
              "frog",
              "pond"
            ]
          },
          {
            "text": "The yellow duck can swim.",
            "zh": "黃鴨子會游泳。",
            "focus": [
              "duck",
              "swim"
            ]
          },
          {
            "text": "He can jump and play the drum.",
            "zh": "他會跳也會打鼓。",
            "focus": [
              "jump",
              "drum"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節生活故事詞",
        "words": [
          {
            "word": "picnic",
            "chunks": [
              "p",
              "i",
              "c",
              "n",
              "i",
              "c"
            ],
            "zh": "野餐",
            "example": "Our family had a sunny picnic on the grass."
          },
          {
            "word": "kitten",
            "chunks": [
              "k",
              "i",
              "tt",
              "e",
              "n"
            ],
            "zh": "小貓咪",
            "example": "The sleepy kitten curled up on the sofa."
          },
          {
            "word": "winter",
            "chunks": [
              "w",
              "i",
              "n",
              "t",
              "er"
            ],
            "zh": "冬天",
            "example": "We wear warm coats during cold winter days."
          },
          {
            "word": "mitten",
            "chunks": [
              "m",
              "i",
              "tt",
              "e",
              "n"
            ],
            "zh": "連指手套",
            "example": "Put on each warm mitten before touching snow."
          },
          {
            "word": "pocket",
            "chunks": [
              "p",
              "o",
              "ck",
              "e",
              "t"
            ],
            "zh": "口袋",
            "example": "I kept a smooth pebble inside my coat pocket."
          },
          {
            "word": "rocket",
            "chunks": [
              "r",
              "o",
              "ck",
              "e",
              "t"
            ],
            "zh": "火箭",
            "example": "The space rocket blasted high into the sky."
          },
          {
            "word": "doctor",
            "chunks": [
              "d",
              "o",
              "c",
              "t",
              "or"
            ],
            "zh": "醫生",
            "example": "The kind doctor checked my throat and ears."
          },
          {
            "word": "bottle",
            "chunks": [
              "b",
              "o",
              "tt",
              "l",
              "e"
            ],
            "zh": "瓶子／水壺",
            "example": "Bring your water bottle to soccer practice."
          },
          {
            "word": "summer",
            "chunks": [
              "s",
              "u",
              "mm",
              "er"
            ],
            "zh": "夏天",
            "example": "Days are bright and long in summer."
          },
          {
            "word": "butter",
            "chunks": [
              "b",
              "u",
              "tt",
              "er"
            ],
            "zh": "奶油",
            "example": "Spread a little butter on the warm toast."
          },
          {
            "word": "puppet",
            "chunks": [
              "p",
              "u",
              "pp",
              "e",
              "t"
            ],
            "zh": "布偶／木偶",
            "example": "We made a funny hand puppet in art class."
          },
          {
            "word": "tunnel",
            "chunks": [
              "t",
              "u",
              "nn",
              "e",
              "l"
            ],
            "zh": "隧道",
            "example": "The fast train went through a long tunnel."
          }
        ],
        "earPairs": [
          {
            "target": "kitten",
            "options": [
              "kitten",
              "mitten",
              "winter"
            ],
            "focusSound": "k vs m + 短 i",
            "hint": "k 開頭加上短促 i：kitten（小貓咪）"
          },
          {
            "target": "pocket",
            "options": [
              "pocket",
              "rocket",
              "puppet"
            ],
            "focusSound": "p + 圓嘴 o",
            "hint": "p 開頭加上圓嘴 o：pocket（口袋）"
          },
          {
            "target": "puppet",
            "options": [
              "puppet",
              "pocket",
              "butter"
            ],
            "focusSound": "p + 輕短 u",
            "hint": "p 開頭加上輕短 u：puppet（布偶）"
          },
          {
            "target": "rocket",
            "options": [
              "rocket",
              "pocket",
              "doctor"
            ],
            "focusSound": "r + 圓嘴 o",
            "hint": "r 開頭加上圓嘴 o：rocket（火箭）"
          },
          {
            "target": "summer",
            "options": [
              "summer",
              "winter",
              "tunnel"
            ],
            "focusSound": "s + 輕短 u",
            "hint": "s 開頭加上輕短 u：summer（夏天）"
          },
          {
            "target": "bottle",
            "options": [
              "bottle",
              "butter",
              "doctor"
            ],
            "focusSound": "b + 圓嘴 o",
            "hint": "b 開頭加上圓嘴 o 與 -le 尾音：bottle（水壺）"
          }
        ],
        "speakItems": [
          {
            "text": "pocket, puppet, kitten",
            "zh": "口袋、布偶、小貓（雙音節 o / u / i 分辨）",
            "focus": [
              "pocket",
              "puppet",
              "kitten"
            ]
          },
          {
            "text": "Bring your water bottle for our picnic.",
            "zh": "帶上你的水壺去野餐吧。",
            "focus": [
              "bottle",
              "picnic"
            ]
          },
          {
            "text": "The space rocket flew into the sky.",
            "zh": "太空火箭飛向高空。",
            "focus": [
              "rocket"
            ]
          },
          {
            "text": "We swim a lot during warm summer days.",
            "zh": "溫暖的夏天裡我們常去游泳。",
            "focus": [
              "summer"
            ]
          },
          {
            "text": "The train went through a dark tunnel.",
            "zh": "火車穿過一條長隧道。",
            "focus": [
              "tunnel"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "big",
        "chunks": [
          "b",
          "i",
          "g"
        ],
        "zh": "大的",
        "example": "A big dog."
      },
      {
        "word": "sit",
        "chunks": [
          "s",
          "i",
          "t"
        ],
        "zh": "坐下",
        "example": "Sit by me."
      },
      {
        "word": "pin",
        "chunks": [
          "p",
          "i",
          "n"
        ],
        "zh": "別針／大頭針",
        "example": "A small pin."
      },
      {
        "word": "pig",
        "chunks": [
          "p",
          "i",
          "g"
        ],
        "zh": "小豬",
        "example": "A pink pig."
      },
      {
        "word": "box",
        "chunks": [
          "b",
          "o",
          "x"
        ],
        "zh": "箱子／盒子",
        "example": "In the box."
      },
      {
        "word": "hot",
        "chunks": [
          "h",
          "o",
          "t"
        ],
        "zh": "熱的／燙的",
        "example": "It is hot!"
      },
      {
        "word": "dog",
        "chunks": [
          "d",
          "o",
          "g"
        ],
        "zh": "小狗",
        "example": "My big dog."
      },
      {
        "word": "top",
        "chunks": [
          "t",
          "o",
          "p"
        ],
        "zh": "頂端／陀螺",
        "example": "On the top."
      },
      {
        "word": "sun",
        "chunks": [
          "s",
          "u",
          "n"
        ],
        "zh": "太陽",
        "example": "The hot sun."
      },
      {
        "word": "cup",
        "chunks": [
          "c",
          "u",
          "p"
        ],
        "zh": "杯子",
        "example": "My red cup."
      },
      {
        "word": "bug",
        "chunks": [
          "b",
          "u",
          "g"
        ],
        "zh": "小蟲子",
        "example": "A tiny bug."
      },
      {
        "word": "run",
        "chunks": [
          "r",
          "u",
          "n"
        ],
        "zh": "跑步",
        "example": "I can run."
      }
    ]
  },
  {
    "id": "u04-whckng",
    "code": "Unit 04",
    "stage": "Stage 2｜進階合體音、單複數與子音滑行",
    "priority": false,
    "title": "進階合體音 wh / ck / ng / ph",
    "subtitle": "吹蠟燭 wh、俐落收尾 ck、鼻子嗡嗡響 ng：whale, clock, king, dolphin",
    "kidIntro": "這四組雙字母都有超有趣的身體小機關——摸摸鼻子有沒有震動，就知道 ng 唸對了沒！",
    "compareWords": [
      "whale",
      "duck",
      "king"
    ],
    "kidTips": [
      {
        "icon": "🕯️",
        "title": "吹蠟燭 wh（圓嘴輕吹氣）",
        "desc": "嘴唇先嘟成小圓圈像要吹生日蠟燭，再輕輕滑出後面的母音（whale, white）！",
        "demoWords": [
          "whale",
          "white",
          "wheel"
        ]
      },
      {
        "icon": "🥁",
        "title": "小鼓點 ck（乾脆唸一次ㄎ！）",
        "desc": "c 跟 k 疊在一起不是唸兩次喔！只要像敲一下小鼓一樣，乾脆收一個「ㄎ」（duck, rock）！",
        "demoWords": [
          "duck",
          "rock",
          "neck"
        ]
      },
      {
        "icon": "🔔",
        "title": "鼻子震動鐘 ng（手指摸鼻翼！）",
        "desc": "嘴巴微開別閉起來，舌根往後抬，手指輕摸鼻子旁邊會感覺「嗡——」震動（king, sing）！",
        "demoWords": [
          "king",
          "ring",
          "sing"
        ]
      }
    ],
    "parentTip": "唸 king、sing、morning 時請孩子把食指輕貼鼻翼感受震動，立刻就能分清楚 n 與 ng！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・基礎 wh / ck / ng 單音節",
        "words": [
          {
            "word": "whale",
            "chunks": [
              "wh",
              "a",
              "l",
              "e"
            ],
            "zh": "鯨魚",
            "example": "A big whale."
          },
          {
            "word": "white",
            "chunks": [
              "wh",
              "i",
              "t",
              "e"
            ],
            "zh": "白色的",
            "example": "A white cat."
          },
          {
            "word": "wheel",
            "chunks": [
              "wh",
              "ee",
              "l"
            ],
            "zh": "輪子",
            "example": "A round wheel."
          },
          {
            "word": "duck",
            "chunks": [
              "d",
              "u",
              "ck"
            ],
            "zh": "鴨子",
            "example": "I see a duck."
          },
          {
            "word": "rock",
            "chunks": [
              "r",
              "o",
              "ck"
            ],
            "zh": "石頭／岩石",
            "example": "On a big rock."
          },
          {
            "word": "neck",
            "chunks": [
              "n",
              "e",
              "ck"
            ],
            "zh": "脖子",
            "example": "A long neck."
          },
          {
            "word": "back",
            "chunks": [
              "b",
              "a",
              "ck"
            ],
            "zh": "背部／回來",
            "example": "Come right back."
          },
          {
            "word": "lock",
            "chunks": [
              "l",
              "o",
              "ck"
            ],
            "zh": "鎖頭",
            "example": "Lock the door."
          },
          {
            "word": "king",
            "chunks": [
              "k",
              "i",
              "ng"
            ],
            "zh": "國王",
            "example": "He is the king."
          },
          {
            "word": "ring",
            "chunks": [
              "r",
              "i",
              "ng"
            ],
            "zh": "戒指／鈴響",
            "example": "A gold ring."
          },
          {
            "word": "wing",
            "chunks": [
              "w",
              "i",
              "ng"
            ],
            "zh": "翅膀",
            "example": "A white wing."
          },
          {
            "word": "sing",
            "chunks": [
              "s",
              "i",
              "ng"
            ],
            "zh": "唱歌",
            "example": "I can sing."
          }
        ],
        "earPairs": [
          {
            "target": "duck",
            "options": [
              "duck",
              "rock"
            ],
            "focusSound": "短 u + ck vs 圓嘴 o + ck",
            "hint": "d 開頭、輕短 u 加上 ck：duck（鴨子）"
          },
          {
            "target": "neck",
            "options": [
              "neck",
              "back"
            ],
            "focusSound": "微笑 e + ck vs 大嘴 a + ck",
            "hint": "微笑短 e 加上乾脆 ck：neck（脖子）"
          },
          {
            "target": "wing",
            "options": [
              "wing",
              "king"
            ],
            "focusSound": "w vs k + 鼻音 ng",
            "hint": "圓唇 w 開頭加上鼻子震動 ng：wing（翅膀）"
          },
          {
            "target": "whale",
            "options": [
              "whale",
              "wheel"
            ],
            "focusSound": "wh + 長 A vs 長 E",
            "hint": "吹蠟燭 wh 加上長音 A：whale（鯨魚）"
          },
          {
            "target": "sing",
            "options": [
              "sing",
              "ring"
            ],
            "focusSound": "s vs r + 鼻音 ng",
            "hint": "s 開頭加上鼻音 ng：sing（唱歌）"
          },
          {
            "target": "lock",
            "options": [
              "lock",
              "rock"
            ],
            "focusSound": "l vs r + ock",
            "hint": "舌尖頂上齒齦 l 開頭：lock（鎖頭）"
          }
        ],
        "speakItems": [
          {
            "text": "duck",
            "zh": "鴨子（乾脆唸一聲 ck）",
            "focus": [
              "duck"
            ]
          },
          {
            "text": "sing",
            "zh": "唱歌（鼻子震動 ng）",
            "focus": [
              "sing"
            ]
          },
          {
            "text": "a white wing",
            "zh": "一隻白翅膀",
            "focus": [
              "white",
              "wing"
            ]
          },
          {
            "text": "I sit on a rock.",
            "zh": "我坐在石頭上。",
            "focus": [
              "rock"
            ]
          },
          {
            "text": "The whale can sing.",
            "zh": "鯨魚會唱歌。",
            "focus": [
              "whale",
              "sing"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・子音群結合 wh / ck / ng",
        "words": [
          {
            "word": "wheat",
            "chunks": [
              "wh",
              "ea",
              "t"
            ],
            "zh": "小麥",
            "example": "Bread comes from wheat."
          },
          {
            "word": "whisk",
            "chunks": [
              "wh",
              "i",
              "s",
              "k"
            ],
            "zh": "打蛋器／攪拌",
            "example": "Whisk the two eggs."
          },
          {
            "word": "black",
            "chunks": [
              "b",
              "l",
              "a",
              "ck"
            ],
            "zh": "黑色的",
            "example": "Wear your black shoes."
          },
          {
            "word": "clock",
            "chunks": [
              "c",
              "l",
              "o",
              "ck"
            ],
            "zh": "時鐘",
            "example": "Look at the wall clock."
          },
          {
            "word": "truck",
            "chunks": [
              "t",
              "r",
              "u",
              "ck"
            ],
            "zh": "卡車",
            "example": "A big red fire truck."
          },
          {
            "word": "snack",
            "chunks": [
              "s",
              "n",
              "a",
              "ck"
            ],
            "zh": "點心",
            "example": "Time for a fruit snack."
          },
          {
            "word": "brick",
            "chunks": [
              "b",
              "r",
              "i",
              "ck"
            ],
            "zh": "磚塊",
            "example": "A strong red brick wall."
          },
          {
            "word": "swing",
            "chunks": [
              "s",
              "w",
              "i",
              "ng"
            ],
            "zh": "鞦韆",
            "example": "Sit on the park swing."
          },
          {
            "word": "bring",
            "chunks": [
              "b",
              "r",
              "i",
              "ng"
            ],
            "zh": "帶來",
            "example": "Bring your hat today."
          },
          {
            "word": "strong",
            "chunks": [
              "s",
              "t",
              "r",
              "o",
              "ng"
            ],
            "zh": "強壯的",
            "example": "Elephants are very strong."
          },
          {
            "word": "spring",
            "chunks": [
              "s",
              "p",
              "r",
              "i",
              "ng"
            ],
            "zh": "春天／彈簧",
            "example": "Flowers bloom in spring."
          },
          {
            "word": "song",
            "chunks": [
              "s",
              "o",
              "ng"
            ],
            "zh": "歌曲",
            "example": "Sing a happy song."
          }
        ],
        "earPairs": [
          {
            "target": "clock",
            "options": [
              "clock",
              "black",
              "truck"
            ],
            "focusSound": "cl + o + ck",
            "hint": "cl 滑行開頭加上圓嘴 o：clock（時鐘）"
          },
          {
            "target": "truck",
            "options": [
              "truck",
              "brick",
              "snack"
            ],
            "focusSound": "tr + u + ck",
            "hint": "tr 開頭加上輕短 u 與 ck：truck（卡車）"
          },
          {
            "target": "swing",
            "options": [
              "swing",
              "spring",
              "bring"
            ],
            "focusSound": "sw + i + ng",
            "hint": "sw 開頭加上鼻音 ng：swing（鞦韆）"
          },
          {
            "target": "strong",
            "options": [
              "strong",
              "song",
              "spring"
            ],
            "focusSound": "str + o + ng",
            "hint": "str 滑行加上圓嘴 o 與鼻音 ng：strong（強壯的）"
          },
          {
            "target": "wheat",
            "options": [
              "wheat",
              "whisk",
              "black"
            ],
            "focusSound": "wh + 長音 ea",
            "hint": "wh 加上微笑長音 E：wheat（小麥）"
          },
          {
            "target": "snack",
            "options": [
              "snack",
              "black",
              "brick"
            ],
            "focusSound": "sn + 大嘴 a + ck",
            "hint": "sn 開頭加上大嘴巴 a：snack（點心）"
          }
        ],
        "speakItems": [
          {
            "text": "black clock",
            "zh": "黑色時鐘（俐落 ck 收尾）",
            "focus": [
              "black",
              "clock"
            ]
          },
          {
            "text": "Look at the wall clock.",
            "zh": "看看牆上的時鐘。",
            "focus": [
              "clock"
            ]
          },
          {
            "text": "Let us play on the swing.",
            "zh": "我們去玩盪鞦韆吧。",
            "focus": [
              "swing"
            ]
          },
          {
            "text": "Please bring a healthy snack.",
            "zh": "請帶一份健康的小點心。",
            "focus": [
              "bring",
              "snack"
            ]
          },
          {
            "text": "Sing a cheerful spring song.",
            "zh": "唱一首開心的春天歌曲。",
            "focus": [
              "spring",
              "song"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節詞與變身音 ph",
        "words": [
          {
            "word": "whistle",
            "chunks": [
              "wh",
              "i",
              "s",
              "t",
              "l",
              "e"
            ],
            "zh": "哨子／吹口哨",
            "example": "The coach blew a silver whistle on the field."
          },
          {
            "word": "whisper",
            "chunks": [
              "wh",
              "i",
              "s",
              "p",
              "er"
            ],
            "zh": "輕聲耳語",
            "example": "Please whisper quietly inside the reading room."
          },
          {
            "word": "whisker",
            "chunks": [
              "wh",
              "i",
              "s",
              "k",
              "er"
            ],
            "zh": "貓鬚",
            "example": "A cat uses each long whisker to sense space."
          },
          {
            "word": "ticket",
            "chunks": [
              "t",
              "i",
              "ck",
              "e",
              "t"
            ],
            "zh": "車票／門票",
            "example": "Keep your train ticket safe in your hand."
          },
          {
            "word": "backpack",
            "chunks": [
              "b",
              "a",
              "ck",
              "p",
              "a",
              "ck"
            ],
            "zh": "後背包",
            "example": "Zip up your backpack before walking to school."
          },
          {
            "word": "cricket",
            "chunks": [
              "c",
              "r",
              "i",
              "ck",
              "e",
              "t"
            ],
            "zh": "蟋蟀",
            "example": "A tiny cricket chirped in the evening grass."
          },
          {
            "word": "morning",
            "chunks": [
              "m",
              "or",
              "n",
              "i",
              "ng"
            ],
            "zh": "早晨",
            "example": "Fresh morning air feels cool and clean."
          },
          {
            "word": "camping",
            "chunks": [
              "c",
              "a",
              "m",
              "p",
              "i",
              "ng"
            ],
            "zh": "露營",
            "example": "We went camping under the bright stars."
          },
          {
            "word": "pudding",
            "chunks": [
              "p",
              "u",
              "dd",
              "i",
              "ng"
            ],
            "zh": "布丁",
            "example": "Mom made smooth milk pudding after dinner."
          },
          {
            "word": "dolphin",
            "chunks": [
              "d",
              "o",
              "l",
              "ph",
              "i",
              "n"
            ],
            "zh": "海豚",
            "example": "A clever dolphin leaped above the ocean waves."
          },
          {
            "word": "photo",
            "chunks": [
              "ph",
              "o",
              "t",
              "o"
            ],
            "zh": "照片",
            "example": "We took a family photo beside the lake."
          },
          {
            "word": "trophy",
            "chunks": [
              "t",
              "r",
              "o",
              "ph",
              "y"
            ],
            "zh": "獎盃",
            "example": "Our team won a shiny gold trophy today."
          }
        ],
        "earPairs": [
          {
            "target": "whisper",
            "options": [
              "whisper",
              "whisker",
              "whistle"
            ],
            "focusSound": "wh + sp vs sk",
            "hint": "中間是輕吐氣 sp：whisper（輕聲耳語）"
          },
          {
            "target": "backpack",
            "options": [
              "backpack",
              "ticket",
              "cricket"
            ],
            "focusSound": "雙重 ck",
            "hint": "前後都有俐落 ck 音：backpack（後背包）"
          },
          {
            "target": "morning",
            "options": [
              "morning",
              "camping",
              "pudding"
            ],
            "focusSound": "or + ning",
            "hint": "m 開頭加上鼻音 -ing 收尾：morning（早晨）"
          },
          {
            "target": "dolphin",
            "options": [
              "dolphin",
              "photo",
              "trophy"
            ],
            "focusSound": "字中變身音 ph",
            "hint": "d 開頭、中間 ph 唸成 f 音：dolphin（海豚）"
          },
          {
            "target": "photo",
            "options": [
              "photo",
              "trophy",
              "dolphin"
            ],
            "focusSound": "字首變身音 ph",
            "hint": "ph 開頭唸成 f 音加上長 O：photo（照片）"
          },
          {
            "target": "ticket",
            "options": [
              "ticket",
              "cricket",
              "backpack"
            ],
            "focusSound": "t + i + ck",
            "hint": "t 開頭加上短 i 與 ck：ticket（車票）"
          }
        ],
        "speakItems": [
          {
            "text": "whisper, backpack, dolphin",
            "zh": "耳語、後背包、海豚（wh / ck / ph 綜合挑戰）",
            "focus": [
              "whisper",
              "backpack",
              "dolphin"
            ]
          },
          {
            "text": "Zip up your school backpack.",
            "zh": "把你的上學後背包拉鍊拉好。",
            "focus": [
              "backpack"
            ]
          },
          {
            "text": "A smart dolphin jumped high.",
            "zh": "聰明的海豚跳得好高。",
            "focus": [
              "dolphin"
            ]
          },
          {
            "text": "Let us take a family photo.",
            "zh": "我們來拍一張全家福照片吧。",
            "focus": [
              "photo"
            ]
          },
          {
            "text": "Good morning! Ready for camping?",
            "zh": "早安！準備好去露營了嗎？",
            "focus": [
              "morning",
              "camping"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "whale",
        "chunks": [
          "wh",
          "a",
          "l",
          "e"
        ],
        "zh": "鯨魚",
        "example": "A big whale."
      },
      {
        "word": "white",
        "chunks": [
          "wh",
          "i",
          "t",
          "e"
        ],
        "zh": "白色的",
        "example": "A white cat."
      },
      {
        "word": "wheel",
        "chunks": [
          "wh",
          "ee",
          "l"
        ],
        "zh": "輪子",
        "example": "A round wheel."
      },
      {
        "word": "duck",
        "chunks": [
          "d",
          "u",
          "ck"
        ],
        "zh": "鴨子",
        "example": "I see a duck."
      },
      {
        "word": "rock",
        "chunks": [
          "r",
          "o",
          "ck"
        ],
        "zh": "石頭／岩石",
        "example": "On a big rock."
      },
      {
        "word": "neck",
        "chunks": [
          "n",
          "e",
          "ck"
        ],
        "zh": "脖子",
        "example": "A long neck."
      },
      {
        "word": "back",
        "chunks": [
          "b",
          "a",
          "ck"
        ],
        "zh": "背部／回來",
        "example": "Come right back."
      },
      {
        "word": "lock",
        "chunks": [
          "l",
          "o",
          "ck"
        ],
        "zh": "鎖頭",
        "example": "Lock the door."
      },
      {
        "word": "king",
        "chunks": [
          "k",
          "i",
          "ng"
        ],
        "zh": "國王",
        "example": "He is the king."
      },
      {
        "word": "ring",
        "chunks": [
          "r",
          "i",
          "ng"
        ],
        "zh": "戒指／鈴響",
        "example": "A gold ring."
      },
      {
        "word": "wing",
        "chunks": [
          "w",
          "i",
          "ng"
        ],
        "zh": "翅膀",
        "example": "A white wing."
      },
      {
        "word": "sing",
        "chunks": [
          "s",
          "i",
          "ng"
        ],
        "zh": "唱歌",
        "example": "I can sing."
      }
    ]
  },
  {
    "id": "u05-articles",
    "code": "Unit 05",
    "stage": "Stage 2｜進階合體音、單複數與子音滑行",
    "priority": false,
    "title": "一個與好幾個：a / an 連讀與複數尾巴",
    "subtitle": "順口唸出 an apple, an egg，也不漏掉尾巴的 cats, boxes, cherries",
    "kidIntro": "為什麼蘋果前面要加 an？因為 a, e, i, o, u 開頭時，多一個 n 當小橋樑，連起來唸才不會卡住喔！",
    "compareWords": [
      "apple",
      "egg",
      "boxes",
      "dishes"
    ],
    "kidTips": [
      {
        "icon": "🌉",
        "title": "搭小橋樑 an（an_apple, an_egg）",
        "desc": "遇到 a、e、i、o、u 母音開頭的一個東西，前面用 an 連過去唸成「an-apple」，超順口不打結！",
        "demoWords": [
          "apple",
          "egg",
          "owl"
        ]
      },
      {
        "icon": "🐍",
        "title": "一般複數尾巴 -s（pens, cats）",
        "desc": "兩個以上的東西，記得在尾巴輕輕帶出「s」或震動「z」的聲音，別把尾巴吃掉囉！",
        "demoWords": [
          "pens",
          "cats",
          "dogs"
        ]
      },
      {
        "icon": "🎵",
        "title": "多打一拍 -es（boxes, dishes）",
        "desc": "如果字尾本來就是 s、x、sh、ch，直接加 s 會唸不出來，所以要多唸一拍「ɪz」！",
        "demoWords": [
          "boxes",
          "dishes",
          "buses"
        ]
      }
    ],
    "parentTip": "不用叫孩子死背文法名詞，直接陪他大聲連唸三次「an-apple、an-egg、an-owl」，嘴巴自然就記住了！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・基礎 a / an 與簡單 -s 複數",
        "words": [
          {
            "word": "apple",
            "chunks": [
              "a",
              "pp",
              "l",
              "e"
            ],
            "zh": "蘋果（搭 an）",
            "example": "Eat an apple."
          },
          {
            "word": "egg",
            "chunks": [
              "e",
              "g",
              "g"
            ],
            "zh": "雞蛋（搭 an）",
            "example": "It is an egg."
          },
          {
            "word": "owl",
            "chunks": [
              "ow",
              "l"
            ],
            "zh": "貓頭鷹（搭 an）",
            "example": "I see an owl."
          },
          {
            "word": "ant",
            "chunks": [
              "a",
              "n",
              "t"
            ],
            "zh": "螞蟻（搭 an）",
            "example": "A tiny ant."
          },
          {
            "word": "arm",
            "chunks": [
              "ar",
              "m"
            ],
            "zh": "手臂（搭 an）",
            "example": "Lift one arm."
          },
          {
            "word": "ox",
            "chunks": [
              "o",
              "x"
            ],
            "zh": "公牛（搭 an）",
            "example": "A strong ox."
          },
          {
            "word": "pens",
            "chunks": [
              "p",
              "e",
              "n",
              "s"
            ],
            "zh": "多支原子筆",
            "example": "Three red pens."
          },
          {
            "word": "cats",
            "chunks": [
              "c",
              "a",
              "t",
              "s"
            ],
            "zh": "多隻貓咪",
            "example": "Two cute cats."
          },
          {
            "word": "dogs",
            "chunks": [
              "d",
              "o",
              "g",
              "s"
            ],
            "zh": "多隻小狗",
            "example": "Two big dogs."
          },
          {
            "word": "cups",
            "chunks": [
              "c",
              "u",
              "p",
              "s"
            ],
            "zh": "多個杯子",
            "example": "Four clean cups."
          },
          {
            "word": "beds",
            "chunks": [
              "b",
              "e",
              "d",
              "s"
            ],
            "zh": "多張床",
            "example": "Two soft beds."
          },
          {
            "word": "hats",
            "chunks": [
              "h",
              "a",
              "t",
              "s"
            ],
            "zh": "多頂帽子",
            "example": "Three sun hats."
          }
        ],
        "earPairs": [
          {
            "target": "egg",
            "options": [
              "egg",
              "ant"
            ],
            "focusSound": "微笑 e vs 大嘴 a",
            "hint": "微笑短 e 開頭：egg（雞蛋）"
          },
          {
            "target": "ant",
            "options": [
              "egg",
              "ant"
            ],
            "focusSound": "微笑 e vs 大嘴 a",
            "hint": "大嘴巴短 a 開頭：ant（螞蟻）"
          },
          {
            "target": "pens",
            "options": [
              "pens",
              "cats"
            ],
            "focusSound": "複數尾音 -s",
            "hint": "p 開頭加上微笑 e 與尾巴 z 音：pens（多支筆）"
          },
          {
            "target": "cups",
            "options": [
              "cups",
              "cats"
            ],
            "focusSound": "短 u vs 短 a + s",
            "hint": "輕短 u 加上清楚 s 尾音：cups（多個杯子）"
          },
          {
            "target": "owl",
            "options": [
              "owl",
              "ox"
            ],
            "focusSound": "滑動 ow vs 圓嘴 o",
            "hint": "嘴巴從大變圓「ㄠ」加上 l：owl（貓頭鷹）"
          },
          {
            "target": "dogs",
            "options": [
              "dogs",
              "beds"
            ],
            "focusSound": "圓嘴 o vs 微笑 e + s",
            "hint": "d 開頭圓嘴 o 加上 z 尾音：dogs（多隻狗）"
          }
        ],
        "speakItems": [
          {
            "text": "an egg",
            "zh": "一顆蛋（an 連過去唸）",
            "focus": [
              "egg"
            ]
          },
          {
            "text": "an apple",
            "zh": "一顆蘋果",
            "focus": [
              "apple"
            ]
          },
          {
            "text": "two cute cats",
            "zh": "兩隻可愛的貓（記得唸尾巴 s）",
            "focus": [
              "cats"
            ]
          },
          {
            "text": "I see an owl.",
            "zh": "我看見一隻貓頭鷹。",
            "focus": [
              "owl"
            ]
          },
          {
            "text": "I have three red pens.",
            "zh": "我有三支紅筆。",
            "focus": [
              "pens"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・母音開頭詞與多一拍 -es 複數",
        "words": [
          {
            "word": "orange",
            "chunks": [
              "o",
              "r",
              "a",
              "n",
              "g",
              "e"
            ],
            "zh": "柳橙（搭 an）",
            "example": "Peel a sweet orange."
          },
          {
            "word": "onion",
            "chunks": [
              "o",
              "n",
              "i",
              "o",
              "n"
            ],
            "zh": "洋蔥（搭 an）",
            "example": "Chop half an onion."
          },
          {
            "word": "island",
            "chunks": [
              "i",
              "s",
              "l",
              "a",
              "n",
              "d"
            ],
            "zh": "島嶼（搭 an，s 安靜）",
            "example": "Boat to an island."
          },
          {
            "word": "igloo",
            "chunks": [
              "i",
              "g",
              "l",
              "oo"
            ],
            "zh": "冰屋（搭 an）",
            "example": "Build a snow igloo."
          },
          {
            "word": "boxes",
            "chunks": [
              "b",
              "o",
              "x",
              "es"
            ],
            "zh": "多個箱子（多一拍）",
            "example": "Pack two big boxes."
          },
          {
            "word": "dishes",
            "chunks": [
              "d",
              "i",
              "sh",
              "es"
            ],
            "zh": "多個盤子（多一拍）",
            "example": "Wash these two dishes."
          },
          {
            "word": "buses",
            "chunks": [
              "b",
              "u",
              "s",
              "es"
            ],
            "zh": "多輛公車（多一拍）",
            "example": "Three yellow school buses."
          },
          {
            "word": "glasses",
            "chunks": [
              "g",
              "l",
              "a",
              "ss",
              "es"
            ],
            "zh": "多個玻璃杯／眼鏡",
            "example": "Two glasses of milk."
          },
          {
            "word": "foxes",
            "chunks": [
              "f",
              "o",
              "x",
              "es"
            ],
            "zh": "多隻狐狸（多一拍）",
            "example": "Two red foxes ran."
          },
          {
            "word": "brushes",
            "chunks": [
              "b",
              "r",
              "u",
              "sh",
              "es"
            ],
            "zh": "多支刷子（多一拍）",
            "example": "Clean your paint brushes."
          },
          {
            "word": "watches",
            "chunks": [
              "w",
              "a",
              "t",
              "ch",
              "es"
            ],
            "zh": "多支手錶（多一拍）",
            "example": "Two sports watches."
          },
          {
            "word": "benches",
            "chunks": [
              "b",
              "e",
              "n",
              "ch",
              "es"
            ],
            "zh": "多張長椅（多一拍）",
            "example": "Sit on wood benches."
          }
        ],
        "earPairs": [
          {
            "target": "boxes",
            "options": [
              "boxes",
              "foxes",
              "buses"
            ],
            "focusSound": "x + es 多一拍",
            "hint": "b 開頭、尾巴多一拍 -es：boxes（多個箱子）"
          },
          {
            "target": "dishes",
            "options": [
              "dishes",
              "brushes",
              "watches"
            ],
            "focusSound": "sh + es 多一拍",
            "hint": "d 開頭、sh 加上 -es：dishes（多個盤子）"
          },
          {
            "target": "buses",
            "options": [
              "buses",
              "boxes",
              "glasses"
            ],
            "focusSound": "s + es 多一拍",
            "hint": "b 開頭輕短 u 加上 -es：buses（多輛公車）"
          },
          {
            "target": "orange",
            "options": [
              "orange",
              "onion",
              "igloo"
            ],
            "focusSound": "圓嘴 or 開頭",
            "hint": "圓嘴捲舌開頭：orange（柳橙）"
          },
          {
            "target": "igloo",
            "options": [
              "igloo",
              "island",
              "onion"
            ],
            "focusSound": "短 i + gloo",
            "hint": "短促 i 開頭加上長音 oo：igloo（冰屋）"
          },
          {
            "target": "benches",
            "options": [
              "benches",
              "watches",
              "brushes"
            ],
            "focusSound": "ch + es 多一拍",
            "hint": "b 開頭微笑 e 加上 ch-es：benches（長椅們）"
          }
        ],
        "speakItems": [
          {
            "text": "an orange",
            "zh": "一顆柳橙（an 連讀）",
            "focus": [
              "orange"
            ]
          },
          {
            "text": "two big boxes",
            "zh": "兩個大箱子（唸出 -es 尾音）",
            "focus": [
              "boxes"
            ]
          },
          {
            "text": "Please wash these dishes.",
            "zh": "請幫忙洗這些盤子。",
            "focus": [
              "dishes"
            ]
          },
          {
            "text": "Two yellow buses stopped here.",
            "zh": "兩輛黃色公車停在這裡。",
            "focus": [
              "buses"
            ]
          },
          {
            "text": "Bring two glasses of water.",
            "zh": "拿兩杯水過來。",
            "focus": [
              "glasses"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・長單字 an 與去 y 加 -ies 複數",
        "words": [
          {
            "word": "umbrella",
            "chunks": [
              "u",
              "m",
              "b",
              "r",
              "e",
              "ll",
              "a"
            ],
            "zh": "雨傘（搭 an）",
            "example": "Take an umbrella because dark clouds are coming."
          },
          {
            "word": "elephant",
            "chunks": [
              "e",
              "l",
              "e",
              "ph",
              "a",
              "n",
              "t"
            ],
            "zh": "大象（搭 an）",
            "example": "An elephant uses its long trunk to drink water."
          },
          {
            "word": "astronaut",
            "chunks": [
              "a",
              "s",
              "t",
              "r",
              "o",
              "n",
              "au",
              "t"
            ],
            "zh": "太空人（搭 an）",
            "example": "An astronaut floated inside the space station."
          },
          {
            "word": "octopus",
            "chunks": [
              "o",
              "c",
              "t",
              "o",
              "p",
              "u",
              "s"
            ],
            "zh": "章魚（搭 an）",
            "example": "An octopus has eight flexible arms and three hearts."
          },
          {
            "word": "eraser",
            "chunks": [
              "e",
              "r",
              "a",
              "s",
              "er"
            ],
            "zh": "橡皮擦（搭 an）",
            "example": "May I borrow an eraser for a moment?"
          },
          {
            "word": "sandwiches",
            "chunks": [
              "s",
              "a",
              "n",
              "d",
              "w",
              "i",
              "ch",
              "es"
            ],
            "zh": "多個三明治",
            "example": "Dad packed four cheese sandwiches for our trip."
          },
          {
            "word": "peaches",
            "chunks": [
              "p",
              "ea",
              "ch",
              "es"
            ],
            "zh": "多顆水蜜桃",
            "example": "Sweet pink peaches taste great in summer."
          },
          {
            "word": "cherries",
            "chunks": [
              "ch",
              "e",
              "rr",
              "i",
              "es"
            ],
            "zh": "多顆櫻桃（y 變 ies）",
            "example": "Put three red cherries on top of the cake."
          },
          {
            "word": "puppies",
            "chunks": [
              "p",
              "u",
              "pp",
              "i",
              "es"
            ],
            "zh": "多隻小幼犬（y 變 ies）",
            "example": "Two playful puppies chased the ball together."
          },
          {
            "word": "stories",
            "chunks": [
              "s",
              "t",
              "or",
              "i",
              "es"
            ],
            "zh": "多篇故事（y 變 ies）",
            "example": "We love reading bedtime stories every night."
          },
          {
            "word": "parties",
            "chunks": [
              "p",
              "ar",
              "t",
              "i",
              "es"
            ],
            "zh": "多場派對（y 變 ies）",
            "example": "Birthday parties are full of laughter and games."
          },
          {
            "word": "classes",
            "chunks": [
              "c",
              "l",
              "a",
              "ss",
              "es"
            ],
            "zh": "多堂課／多個班級",
            "example": "We have music and science classes on Friday."
          }
        ],
        "earPairs": [
          {
            "target": "umbrella",
            "options": [
              "umbrella",
              "elephant",
              "eraser"
            ],
            "focusSound": "短 u 開頭",
            "hint": "輕短 u 開頭：umbrella（雨傘）"
          },
          {
            "target": "elephant",
            "options": [
              "elephant",
              "astronaut",
              "octopus"
            ],
            "focusSound": "短 e + ph",
            "hint": "微笑 e 開頭、中間 ph 唸 f：elephant（大象）"
          },
          {
            "target": "sandwiches",
            "options": [
              "sandwiches",
              "peaches",
              "classes"
            ],
            "focusSound": "ch + es 複數",
            "hint": "開頭 sand-、尾巴 -wiches：sandwiches（三明治們）"
          },
          {
            "target": "cherries",
            "options": [
              "cherries",
              "puppies",
              "stories"
            ],
            "focusSound": "ch + ies 複數",
            "hint": "噴氣 ch 開頭、尾巴長音 eez：cherries（櫻桃們）"
          },
          {
            "target": "stories",
            "options": [
              "stories",
              "parties",
              "puppies"
            ],
            "focusSound": "st + or + ies",
            "hint": "st 開頭加上捲舌 or：stories（多篇故事）"
          },
          {
            "target": "octopus",
            "options": [
              "octopus",
              "astronaut",
              "umbrella"
            ],
            "focusSound": "圓嘴 o 開頭",
            "hint": "圓嘴 o 開頭：octopus（章魚）"
          }
        ],
        "speakItems": [
          {
            "text": "an umbrella and an elephant",
            "zh": "一把雨傘與一頭大象（自然連音）",
            "focus": [
              "umbrella",
              "elephant"
            ]
          },
          {
            "text": "An octopus has eight strong arms.",
            "zh": "章魚有八隻強壯的手臂。",
            "focus": [
              "octopus"
            ]
          },
          {
            "text": "May I borrow an eraser, please?",
            "zh": "請問我可以借一塊橡皮擦嗎？",
            "focus": [
              "eraser"
            ]
          },
          {
            "text": "We made cheese sandwiches for lunch.",
            "zh": "我們做了起司三明治當午餐。",
            "focus": [
              "sandwiches"
            ]
          },
          {
            "text": "We love reading fun adventure stories.",
            "zh": "我們喜歡讀有趣的冒險故事。",
            "focus": [
              "stories"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "apple",
        "chunks": [
          "a",
          "pp",
          "l",
          "e"
        ],
        "zh": "蘋果（搭 an）",
        "example": "Eat an apple."
      },
      {
        "word": "egg",
        "chunks": [
          "e",
          "g",
          "g"
        ],
        "zh": "雞蛋（搭 an）",
        "example": "It is an egg."
      },
      {
        "word": "owl",
        "chunks": [
          "ow",
          "l"
        ],
        "zh": "貓頭鷹（搭 an）",
        "example": "I see an owl."
      },
      {
        "word": "ant",
        "chunks": [
          "a",
          "n",
          "t"
        ],
        "zh": "螞蟻（搭 an）",
        "example": "A tiny ant."
      },
      {
        "word": "arm",
        "chunks": [
          "ar",
          "m"
        ],
        "zh": "手臂（搭 an）",
        "example": "Lift one arm."
      },
      {
        "word": "ox",
        "chunks": [
          "o",
          "x"
        ],
        "zh": "公牛（搭 an）",
        "example": "A strong ox."
      },
      {
        "word": "pens",
        "chunks": [
          "p",
          "e",
          "n",
          "s"
        ],
        "zh": "多支原子筆",
        "example": "Three red pens."
      },
      {
        "word": "cats",
        "chunks": [
          "c",
          "a",
          "t",
          "s"
        ],
        "zh": "多隻貓咪",
        "example": "Two cute cats."
      },
      {
        "word": "dogs",
        "chunks": [
          "d",
          "o",
          "g",
          "s"
        ],
        "zh": "多隻小狗",
        "example": "Two big dogs."
      },
      {
        "word": "cups",
        "chunks": [
          "c",
          "u",
          "p",
          "s"
        ],
        "zh": "多個杯子",
        "example": "Four clean cups."
      },
      {
        "word": "beds",
        "chunks": [
          "b",
          "e",
          "d",
          "s"
        ],
        "zh": "多張床",
        "example": "Two soft beds."
      },
      {
        "word": "hats",
        "chunks": [
          "h",
          "a",
          "t",
          "s"
        ],
        "zh": "多頂帽子",
        "example": "Three sun hats."
      }
    ]
  },
  {
    "id": "u06-blends",
    "code": "Unit 06",
    "stage": "Stage 2｜進階合體音、單複數與子音滑行",
    "priority": false,
    "title": "雙子音溜滑梯 bl / cr / dr / st / sw",
    "subtitle": "兩個子音緊貼滑過去，中間不偷加「ㄜ」：frog, stop, smile, planet",
    "kidIntro": "台灣小孩最常把 stop 唸成「斯-托-普」、把 frog 唸成「福-肉-格」——秘訣就是像溜滑梯一樣一口氣滑下去！",
    "compareWords": [
      "frog",
      "stop",
      "swim"
    ],
    "kidTips": [
      {
        "icon": "🛝",
        "title": "l 跟 r 溜滑梯（clap, frog, drum）",
        "desc": "第一個音才剛出來，舌頭立刻滑進 l 或 r！例如 frog 先吹氣 f 馬上接 rog，中間絕不加「ㄜ」！",
        "demoWords": [
          "clap",
          "frog",
          "drum"
        ]
      },
      {
        "icon": "🐍",
        "title": "小蛇滑步 s 開頭（stop, step, swim）",
        "desc": "先輕輕絲一聲「sss—」直接撞上下一個音：sss-top！千萬不要把 s 唸成大聲的「斯」！",
        "demoWords": [
          "stop",
          "step",
          "swim"
        ]
      }
    ],
    "parentTip": "請孩子先長吹一口氣「ffff—」不停頓直接接「rog」，瞬間就能改掉中式加母音的習慣！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・4 字母雙子音滑行詞",
        "words": [
          {
            "word": "clap",
            "chunks": [
              "c",
              "l",
              "a",
              "p"
            ],
            "zh": "拍手",
            "example": "Clap your hands."
          },
          {
            "word": "flag",
            "chunks": [
              "f",
              "l",
              "a",
              "g"
            ],
            "zh": "旗子",
            "example": "A red flag."
          },
          {
            "word": "frog",
            "chunks": [
              "f",
              "r",
              "o",
              "g"
            ],
            "zh": "青蛙",
            "example": "A green frog."
          },
          {
            "word": "crab",
            "chunks": [
              "c",
              "r",
              "a",
              "b"
            ],
            "zh": "螃蟹",
            "example": "A red crab."
          },
          {
            "word": "drum",
            "chunks": [
              "d",
              "r",
              "u",
              "m"
            ],
            "zh": "大鼓",
            "example": "Hit the drum."
          },
          {
            "word": "stop",
            "chunks": [
              "s",
              "t",
              "o",
              "p"
            ],
            "zh": "停下來",
            "example": "Stop right here."
          },
          {
            "word": "step",
            "chunks": [
              "s",
              "t",
              "e",
              "p"
            ],
            "zh": "腳步／台階",
            "example": "One big step."
          },
          {
            "word": "swim",
            "chunks": [
              "s",
              "w",
              "i",
              "m"
            ],
            "zh": "游泳",
            "example": "I can swim."
          },
          {
            "word": "fast",
            "chunks": [
              "f",
              "a",
              "s",
              "t"
            ],
            "zh": "快速的",
            "example": "Run very fast."
          },
          {
            "word": "best",
            "chunks": [
              "b",
              "e",
              "s",
              "t"
            ],
            "zh": "最好的",
            "example": "Do your best!"
          },
          {
            "word": "blue",
            "chunks": [
              "b",
              "l",
              "u",
              "e"
            ],
            "zh": "藍色的",
            "example": "The blue sky."
          },
          {
            "word": "sled",
            "chunks": [
              "s",
              "l",
              "e",
              "d"
            ],
            "zh": "雪橇",
            "example": "Ride a red sled."
          }
        ],
        "earPairs": [
          {
            "target": "frog",
            "options": [
              "frog",
              "flag"
            ],
            "focusSound": "fr 捲舌滑行 vs fl 舌尖滑行",
            "hint": "f 緊接捲舌 r 滑過去：frog（青蛙）"
          },
          {
            "target": "stop",
            "options": [
              "stop",
              "step"
            ],
            "focusSound": "st + 圓嘴 o vs 微笑 e",
            "hint": "st 開頭加上圓嘴 o：stop（停下來）"
          },
          {
            "target": "step",
            "options": [
              "stop",
              "step"
            ],
            "focusSound": "st + 圓嘴 o vs 微笑 e",
            "hint": "st 開頭加上微笑 e：step（台階）"
          },
          {
            "target": "clap",
            "options": [
              "clap",
              "crab"
            ],
            "focusSound": "cl 舌尖滑行 vs cr 捲舌滑行",
            "hint": "c 緊接舌尖 l：clap（拍手）"
          },
          {
            "target": "sled",
            "options": [
              "sled",
              "swim"
            ],
            "focusSound": "sl vs sw 滑行",
            "hint": "s 緊接 l 與微笑 e：sled（雪橇）"
          },
          {
            "target": "fast",
            "options": [
              "fast",
              "best"
            ],
            "focusSound": "字尾 -st 收音",
            "hint": "f 開頭大嘴巴 a 加上 st：fast（快速的）"
          }
        ],
        "speakItems": [
          {
            "text": "frog",
            "zh": "青蛙（fr 一口氣滑過）",
            "focus": [
              "frog"
            ]
          },
          {
            "text": "swim",
            "zh": "游泳（sw 滑行開頭）",
            "focus": [
              "swim"
            ]
          },
          {
            "text": "a red crab",
            "zh": "一隻紅螃蟹",
            "focus": [
              "crab"
            ]
          },
          {
            "text": "The frog can swim.",
            "zh": "青蛙會游泳。",
            "focus": [
              "frog",
              "swim"
            ]
          },
          {
            "text": "Stop and look here.",
            "zh": "停下來看看這裡。",
            "focus": [
              "stop"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・5 字母流暢雙子音群",
        "words": [
          {
            "word": "smile",
            "chunks": [
              "s",
              "m",
              "i",
              "l",
              "e"
            ],
            "zh": "微笑",
            "example": "Give a warm smile."
          },
          {
            "word": "snake",
            "chunks": [
              "s",
              "n",
              "a",
              "k",
              "e"
            ],
            "zh": "蛇",
            "example": "A long green snake."
          },
          {
            "word": "spoon",
            "chunks": [
              "s",
              "p",
              "oo",
              "n"
            ],
            "zh": "湯匙",
            "example": "Use a soup spoon."
          },
          {
            "word": "grass",
            "chunks": [
              "g",
              "r",
              "a",
              "ss"
            ],
            "zh": "草地",
            "example": "Sit on green grass."
          },
          {
            "word": "plate",
            "chunks": [
              "p",
              "l",
              "a",
              "t",
              "e"
            ],
            "zh": "餐盤",
            "example": "Put fruit on the plate."
          },
          {
            "word": "slide",
            "chunks": [
              "s",
              "l",
              "i",
              "d",
              "e"
            ],
            "zh": "溜滑梯",
            "example": "Go down the slide."
          },
          {
            "word": "crown",
            "chunks": [
              "c",
              "r",
              "ow",
              "n"
            ],
            "zh": "皇冠",
            "example": "A shiny gold crown."
          },
          {
            "word": "globe",
            "chunks": [
              "g",
              "l",
              "o",
              "b",
              "e"
            ],
            "zh": "地球儀",
            "example": "Spin the round globe."
          },
          {
            "word": "stamp",
            "chunks": [
              "s",
              "t",
              "a",
              "m",
              "p"
            ],
            "zh": "郵票／印章",
            "example": "Put on a cool stamp."
          },
          {
            "word": "plant",
            "chunks": [
              "p",
              "l",
              "a",
              "n",
              "t"
            ],
            "zh": "植物",
            "example": "Water the green plant."
          },
          {
            "word": "cloud",
            "chunks": [
              "c",
              "l",
              "ou",
              "d"
            ],
            "zh": "雲朵",
            "example": "A soft white cloud."
          },
          {
            "word": "train",
            "chunks": [
              "t",
              "r",
              "ai",
              "n"
            ],
            "zh": "火車",
            "example": "Ride the fast train."
          }
        ],
        "earPairs": [
          {
            "target": "smile",
            "options": [
              "smile",
              "slide",
              "snake"
            ],
            "focusSound": "sm vs sl vs sn",
            "hint": "s 緊接閉唇鼻音 m：smile（微笑）"
          },
          {
            "target": "spoon",
            "options": [
              "spoon",
              "stamp",
              "snake"
            ],
            "focusSound": "sp + 長 oo",
            "hint": "sp 開頭加上嘟嘴長音 oo：spoon（湯匙）"
          },
          {
            "target": "plate",
            "options": [
              "plate",
              "plant",
              "globe"
            ],
            "focusSound": "pl + 長 A vs 短 a",
            "hint": "pl 開頭加上長音 A：plate（餐盤）"
          },
          {
            "target": "crown",
            "options": [
              "crown",
              "cloud",
              "train"
            ],
            "focusSound": "cr vs cl",
            "hint": "c 緊接捲舌 r：crown（皇冠）"
          },
          {
            "target": "grass",
            "options": [
              "grass",
              "globe",
              "plate"
            ],
            "focusSound": "gr vs gl",
            "hint": "g 緊接捲舌 r 與大嘴 a：grass（草地）"
          },
          {
            "target": "stamp",
            "options": [
              "stamp",
              "spoon",
              "slide"
            ],
            "focusSound": "st + a + mp",
            "hint": "st 開頭、尾巴 mp 收緊：stamp（印章）"
          }
        ],
        "speakItems": [
          {
            "text": "smile and slide",
            "zh": "微笑與溜滑梯（sm / sl 滑順開頭）",
            "focus": [
              "smile",
              "slide"
            ]
          },
          {
            "text": "Use a clean soup spoon.",
            "zh": "用一支乾淨的湯匙。",
            "focus": [
              "spoon"
            ]
          },
          {
            "text": "Water the small green plant.",
            "zh": "幫綠色小植物澆水。",
            "focus": [
              "plant"
            ]
          },
          {
            "text": "Spin the world globe slowly.",
            "zh": "慢慢轉動地球儀。",
            "focus": [
              "globe"
            ]
          },
          {
            "text": "We sit on the soft grass.",
            "zh": "我們坐在柔軟的草地上。",
            "focus": [
              "grass"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節子音滑行生活詞",
        "words": [
          {
            "word": "flower",
            "chunks": [
              "f",
              "l",
              "ow",
              "er"
            ],
            "zh": "花朵",
            "example": "A bright yellow flower opened in the sun."
          },
          {
            "word": "dragon",
            "chunks": [
              "d",
              "r",
              "a",
              "g",
              "o",
              "n"
            ],
            "zh": "飛龍",
            "example": "He drew a friendly green dragon in his notebook."
          },
          {
            "word": "crayon",
            "chunks": [
              "c",
              "r",
              "ay",
              "o",
              "n"
            ],
            "zh": "蠟筆",
            "example": "Pick a blue crayon to color the ocean."
          },
          {
            "word": "spider",
            "chunks": [
              "s",
              "p",
              "i",
              "d",
              "er"
            ],
            "zh": "蜘蛛",
            "example": "A tiny spider spun a neat web on the branch."
          },
          {
            "word": "scooter",
            "chunks": [
              "s",
              "c",
              "oo",
              "t",
              "er"
            ],
            "zh": "滑板車",
            "example": "She rides her kick scooter safely in the park."
          },
          {
            "word": "sweater",
            "chunks": [
              "s",
              "w",
              "ea",
              "t",
              "er"
            ],
            "zh": "毛衣",
            "example": "Put on a cozy wool sweater on chilly days."
          },
          {
            "word": "slipper",
            "chunks": [
              "s",
              "l",
              "i",
              "pp",
              "er"
            ],
            "zh": "拖鞋",
            "example": "Wear each indoor slipper inside the house."
          },
          {
            "word": "stapler",
            "chunks": [
              "s",
              "t",
              "a",
              "p",
              "l",
              "er"
            ],
            "zh": "釘書機",
            "example": "Use the stapler to join these pages together."
          },
          {
            "word": "pretzel",
            "chunks": [
              "p",
              "r",
              "e",
              "t",
              "z",
              "e",
              "l"
            ],
            "zh": "扭結脆餅",
            "example": "We shared a warm salty pretzel at the fair."
          },
          {
            "word": "traffic",
            "chunks": [
              "t",
              "r",
              "a",
              "ff",
              "i",
              "c"
            ],
            "zh": "交通／車流",
            "example": "Wait for the green traffic light before crossing."
          },
          {
            "word": "problem",
            "chunks": [
              "p",
              "r",
              "o",
              "b",
              "l",
              "e",
              "m"
            ],
            "zh": "問題／題目",
            "example": "We worked together to solve the math problem."
          },
          {
            "word": "bridge",
            "chunks": [
              "b",
              "r",
              "i",
              "d",
              "g",
              "e"
            ],
            "zh": "橋樑",
            "example": "We walked across the stone bridge over the river."
          }
        ],
        "earPairs": [
          {
            "target": "flower",
            "options": [
              "flower",
              "spider",
              "scooter"
            ],
            "focusSound": "fl 滑行開頭",
            "hint": "f 緊接 l 加上 ow-er：flower（花朵）"
          },
          {
            "target": "dragon",
            "options": [
              "dragon",
              "crayon",
              "traffic"
            ],
            "focusSound": "dr 滑行開頭",
            "hint": "d 緊接捲舌 r：dragon（飛龍）"
          },
          {
            "target": "sweater",
            "options": [
              "sweater",
              "slipper",
              "scooter"
            ],
            "focusSound": "sw vs sl vs sc",
            "hint": "sw 開頭加上微笑短 e：sweater（毛衣）"
          },
          {
            "target": "bridge",
            "options": [
              "bridge",
              "pretzel",
              "problem"
            ],
            "focusSound": "br 滑行開頭",
            "hint": "b 緊接捲舌 r：bridge（橋樑）"
          },
          {
            "target": "traffic",
            "options": [
              "traffic",
              "dragon",
              "problem"
            ],
            "focusSound": "tr + 短 a",
            "hint": "tr 開頭加上大嘴巴 a：traffic（交通）"
          },
          {
            "target": "spider",
            "options": [
              "spider",
              "stapler",
              "slipper"
            ],
            "focusSound": "sp + 長音 I",
            "hint": "sp 開頭加上長音 I：spider（蜘蛛）"
          }
        ],
        "speakItems": [
          {
            "text": "flower, scooter, sweater",
            "zh": "花朵、滑板車、毛衣（雙子音順暢連讀）",
            "focus": [
              "flower",
              "scooter",
              "sweater"
            ]
          },
          {
            "text": "Pick a blue crayon to color.",
            "zh": "選一支藍色蠟筆來塗色。",
            "focus": [
              "crayon"
            ]
          },
          {
            "text": "Wait for the green traffic light.",
            "zh": "過馬路要先等綠色紅綠燈。",
            "focus": [
              "traffic"
            ]
          },
          {
            "text": "We walked across the stone bridge.",
            "zh": "我們走過那座石頭橋。",
            "focus": [
              "bridge"
            ]
          },
          {
            "text": "Let us solve this puzzle problem together.",
            "zh": "我們一起解開這道題目吧。",
            "focus": [
              "problem"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "clap",
        "chunks": [
          "c",
          "l",
          "a",
          "p"
        ],
        "zh": "拍手",
        "example": "Clap your hands."
      },
      {
        "word": "flag",
        "chunks": [
          "f",
          "l",
          "a",
          "g"
        ],
        "zh": "旗子",
        "example": "A red flag."
      },
      {
        "word": "frog",
        "chunks": [
          "f",
          "r",
          "o",
          "g"
        ],
        "zh": "青蛙",
        "example": "A green frog."
      },
      {
        "word": "crab",
        "chunks": [
          "c",
          "r",
          "a",
          "b"
        ],
        "zh": "螃蟹",
        "example": "A red crab."
      },
      {
        "word": "drum",
        "chunks": [
          "d",
          "r",
          "u",
          "m"
        ],
        "zh": "大鼓",
        "example": "Hit the drum."
      },
      {
        "word": "stop",
        "chunks": [
          "s",
          "t",
          "o",
          "p"
        ],
        "zh": "停下來",
        "example": "Stop right here."
      },
      {
        "word": "step",
        "chunks": [
          "s",
          "t",
          "e",
          "p"
        ],
        "zh": "腳步／台階",
        "example": "One big step."
      },
      {
        "word": "swim",
        "chunks": [
          "s",
          "w",
          "i",
          "m"
        ],
        "zh": "游泳",
        "example": "I can swim."
      },
      {
        "word": "fast",
        "chunks": [
          "f",
          "a",
          "s",
          "t"
        ],
        "zh": "快速的",
        "example": "Run very fast."
      },
      {
        "word": "best",
        "chunks": [
          "b",
          "e",
          "s",
          "t"
        ],
        "zh": "最好的",
        "example": "Do your best!"
      },
      {
        "word": "blue",
        "chunks": [
          "b",
          "l",
          "u",
          "e"
        ],
        "zh": "藍色的",
        "example": "The blue sky."
      },
      {
        "word": "sled",
        "chunks": [
          "s",
          "l",
          "e",
          "d"
        ],
        "zh": "雪橇",
        "example": "Ride a red sled."
      }
    ]
  },
  {
    "id": "u07-magice",
    "code": "Unit 07",
    "stage": "Stage 3｜魔法長母音、狀態問答與母音雙人組",
    "priority": false,
    "title": "字尾魔法安靜 e（a_e / i_e / o_e / u_e）",
    "subtitle": "字尾 e 自己不出聲，卻能施魔法讓前面的母音大喊自己的名字：cake, kite, bone, cube",
    "kidIntro": "單字尾巴的 e 是超有禮貌的小魔法師——它自己安安靜靜不講話，把力氣全送給前面的母音唸長音！",
    "compareWords": [
      "cake",
      "kite",
      "bone",
      "cube"
    ],
    "kidTips": [
      {
        "icon": "🪄",
        "title": "字尾 e 不發音！（別唸出「ㄜ」）",
        "desc": "看到 cake、bike、home，最後面的 e 完全安靜不唸，直接收在 k 或 m 音就結束囉！",
        "demoWords": [
          "cake",
          "bike",
          "home"
        ]
      },
      {
        "icon": "📣",
        "title": "前面的母音大喊字母本名！",
        "desc": "沒 e 的 cap 是大嘴短音，加上魔法 e 變成 cape，中間的 a 就直接唸字母「A」的名字！",
        "demoWords": [
          "cape",
          "time",
          "nose"
        ]
      }
    ],
    "parentTip": "把最後的 e 用手指遮起來唸 cap（帽子），再放開手指唸 cape（披風），孩子一秒就懂魔法 e 的威力！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・4 字母經典魔法 e 單字",
        "words": [
          {
            "word": "cake",
            "chunks": [
              "c",
              "a",
              "k",
              "e"
            ],
            "zh": "蛋糕",
            "example": "A sweet cake."
          },
          {
            "word": "cape",
            "chunks": [
              "c",
              "a",
              "p",
              "e"
            ],
            "zh": "披風",
            "example": "A red cape."
          },
          {
            "word": "lake",
            "chunks": [
              "l",
              "a",
              "k",
              "e"
            ],
            "zh": "湖泊",
            "example": "By the lake."
          },
          {
            "word": "game",
            "chunks": [
              "g",
              "a",
              "m",
              "e"
            ],
            "zh": "遊戲",
            "example": "A fun game."
          },
          {
            "word": "bike",
            "chunks": [
              "b",
              "i",
              "k",
              "e"
            ],
            "zh": "腳踏車",
            "example": "My blue bike."
          },
          {
            "word": "kite",
            "chunks": [
              "k",
              "i",
              "t",
              "e"
            ],
            "zh": "風箏",
            "example": "Fly a kite."
          },
          {
            "word": "time",
            "chunks": [
              "t",
              "i",
              "m",
              "e"
            ],
            "zh": "時間",
            "example": "It is time!"
          },
          {
            "word": "five",
            "chunks": [
              "f",
              "i",
              "v",
              "e"
            ],
            "zh": "五",
            "example": "High five now!"
          },
          {
            "word": "bone",
            "chunks": [
              "b",
              "o",
              "n",
              "e"
            ],
            "zh": "骨頭",
            "example": "A big bone."
          },
          {
            "word": "home",
            "chunks": [
              "h",
              "o",
              "m",
              "e"
            ],
            "zh": "家",
            "example": "Let us go home."
          },
          {
            "word": "nose",
            "chunks": [
              "n",
              "o",
              "s",
              "e"
            ],
            "zh": "鼻子",
            "example": "Touch your nose."
          },
          {
            "word": "cube",
            "chunks": [
              "c",
              "u",
              "b",
              "e"
            ],
            "zh": "冰塊／立方體",
            "example": "An ice cube."
          }
        ],
        "earPairs": [
          {
            "target": "cape",
            "options": [
              "cape",
              "cake"
            ],
            "focusSound": "長音 A + p vs k",
            "hint": "長音 A 加上雙唇輕彈 p 收尾：cape（披風）"
          },
          {
            "target": "kite",
            "options": [
              "kite",
              "bike"
            ],
            "focusSound": "k vs b + 長音 I",
            "hint": "k 開頭加上長音 I：kite（風箏）"
          },
          {
            "target": "bone",
            "options": [
              "bone",
              "home"
            ],
            "focusSound": "b vs h + 長音 O",
            "hint": "b 開頭加上長音 O：bone（骨頭）"
          },
          {
            "target": "time",
            "options": [
              "time",
              "five"
            ],
            "focusSound": "長音 I + m vs v",
            "hint": "t 開頭加上閉唇 m 收尾：time（時間）"
          },
          {
            "target": "lake",
            "options": [
              "lake",
              "game"
            ],
            "focusSound": "長音 A + k vs m",
            "hint": "l 開頭加上長音 A：lake（湖泊）"
          },
          {
            "target": "cube",
            "options": [
              "cube",
              "nose"
            ],
            "focusSound": "長音 U vs 長音 O",
            "hint": "c 開頭加上長音 U：cube（立方體）"
          }
        ],
        "speakItems": [
          {
            "text": "cake",
            "zh": "蛋糕（長音 A，字尾 e 安靜）",
            "focus": [
              "cake"
            ]
          },
          {
            "text": "bike",
            "zh": "腳踏車（長音 I）",
            "focus": [
              "bike"
            ]
          },
          {
            "text": "fly a kite",
            "zh": "放風箏",
            "focus": [
              "kite"
            ]
          },
          {
            "text": "I see a big lake.",
            "zh": "我看見一座大湖。",
            "focus": [
              "lake"
            ]
          },
          {
            "text": "Let us go home.",
            "zh": "我們回家吧。",
            "focus": [
              "home"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・雙子音搭配魔法長母音",
        "words": [
          {
            "word": "plane",
            "chunks": [
              "p",
              "l",
              "a",
              "n",
              "e"
            ],
            "zh": "飛機",
            "example": "A white plane flies."
          },
          {
            "word": "grape",
            "chunks": [
              "g",
              "r",
              "a",
              "p",
              "e"
            ],
            "zh": "葡萄",
            "example": "Eat a purple grape."
          },
          {
            "word": "skate",
            "chunks": [
              "s",
              "k",
              "a",
              "t",
              "e"
            ],
            "zh": "溜冰／滑輪",
            "example": "Skate on smooth ice."
          },
          {
            "word": "brave",
            "chunks": [
              "b",
              "r",
              "a",
              "v",
              "e"
            ],
            "zh": "勇敢的",
            "example": "Be strong and brave."
          },
          {
            "word": "prize",
            "chunks": [
              "p",
              "r",
              "i",
              "z",
              "e"
            ],
            "zh": "獎品",
            "example": "Win a cool prize."
          },
          {
            "word": "shine",
            "chunks": [
              "sh",
              "i",
              "n",
              "e"
            ],
            "zh": "發光／照耀",
            "example": "Stars shine at night."
          },
          {
            "word": "stone",
            "chunks": [
              "s",
              "t",
              "o",
              "n",
              "e"
            ],
            "zh": "石頭",
            "example": "A smooth gray stone."
          },
          {
            "word": "smoke",
            "chunks": [
              "s",
              "m",
              "o",
              "k",
              "e"
            ],
            "zh": "煙霧",
            "example": "See gray campfire smoke."
          },
          {
            "word": "flute",
            "chunks": [
              "f",
              "l",
              "u",
              "t",
              "e"
            ],
            "zh": "長笛",
            "example": "Play the silver flute."
          },
          {
            "word": "cute",
            "chunks": [
              "c",
              "u",
              "t",
              "e"
            ],
            "zh": "可愛的",
            "example": "What a cute puppy!"
          },
          {
            "word": "whale",
            "chunks": [
              "wh",
              "a",
              "l",
              "e"
            ],
            "zh": "鯨魚",
            "example": "A giant blue whale."
          },
          {
            "word": "drive",
            "chunks": [
              "d",
              "r",
              "i",
              "v",
              "e"
            ],
            "zh": "開車",
            "example": "Dad can drive safely."
          }
        ],
        "earPairs": [
          {
            "target": "plane",
            "options": [
              "plane",
              "grape",
              "skate"
            ],
            "focusSound": "pl + 長音 A",
            "hint": "pl 滑行開頭加上長音 A：plane（飛機）"
          },
          {
            "target": "shine",
            "options": [
              "shine",
              "prize",
              "drive"
            ],
            "focusSound": "sh + 長音 I",
            "hint": "sh 吹氣開頭加上長音 I：shine（發光）"
          },
          {
            "target": "stone",
            "options": [
              "stone",
              "smoke",
              "plane"
            ],
            "focusSound": "st + 長音 O",
            "hint": "st 開頭加上圓圓長音 O：stone（石頭）"
          },
          {
            "target": "flute",
            "options": [
              "flute",
              "cute",
              "grape"
            ],
            "focusSound": "fl + 長音 U",
            "hint": "fl 滑行開頭加上長音 oo：flute（長笛）"
          },
          {
            "target": "prize",
            "options": [
              "prize",
              "drive",
              "brave"
            ],
            "focusSound": "pr + 長音 I",
            "hint": "pr 開頭加上長音 I 與 z：prize（獎品）"
          },
          {
            "target": "skate",
            "options": [
              "skate",
              "plane",
              "whale"
            ],
            "focusSound": "sk + 長音 A",
            "hint": "sk 開頭加上長音 A：skate（溜冰）"
          }
        ],
        "speakItems": [
          {
            "text": "plane and stone",
            "zh": "飛機與石頭（長音 A 與長音 O）",
            "focus": [
              "plane",
              "stone"
            ]
          },
          {
            "text": "Stars shine in the sky.",
            "zh": "星星在夜空中閃耀。",
            "focus": [
              "shine"
            ]
          },
          {
            "text": "She plays the silver flute.",
            "zh": "她會吹銀色的長笛。",
            "focus": [
              "flute"
            ]
          },
          {
            "text": "Look at that white plane.",
            "zh": "看天上那架白色飛機。",
            "focus": [
              "plane"
            ]
          },
          {
            "text": "You are very kind and brave.",
            "zh": "你既善良又勇敢。",
            "focus": [
              "brave"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・複合詞與雙音節魔法 e",
        "words": [
          {
            "word": "pancake",
            "chunks": [
              "p",
              "a",
              "n",
              "c",
              "a",
              "k",
              "e"
            ],
            "zh": "鬆餅",
            "example": "We made warm honey pancakes on Sunday morning."
          },
          {
            "word": "cupcake",
            "chunks": [
              "c",
              "u",
              "p",
              "c",
              "a",
              "k",
              "e"
            ],
            "zh": "杯子蛋糕",
            "example": "She put pink frosting on the vanilla cupcake."
          },
          {
            "word": "mistake",
            "chunks": [
              "m",
              "i",
              "s",
              "t",
              "a",
              "k",
              "e"
            ],
            "zh": "小錯誤",
            "example": "Making a mistake helps us learn something new."
          },
          {
            "word": "awake",
            "chunks": [
              "a",
              "w",
              "a",
              "k",
              "e"
            ],
            "zh": "醒著的",
            "example": "Owls stay wide awake all through the night."
          },
          {
            "word": "sunshine",
            "chunks": [
              "s",
              "u",
              "n",
              "sh",
              "i",
              "n",
              "e"
            ],
            "zh": "陽光",
            "example": "Golden morning sunshine filled our classroom."
          },
          {
            "word": "bedtime",
            "chunks": [
              "b",
              "e",
              "d",
              "t",
              "i",
              "m",
              "e"
            ],
            "zh": "睡覺時間",
            "example": "Read one short chapter before bedtime tonight."
          },
          {
            "word": "invite",
            "chunks": [
              "i",
              "n",
              "v",
              "i",
              "t",
              "e"
            ],
            "zh": "邀請",
            "example": "Let us invite grandma over for dinner."
          },
          {
            "word": "inside",
            "chunks": [
              "i",
              "n",
              "s",
              "i",
              "d",
              "e"
            ],
            "zh": "在裡面",
            "example": "Come inside the house before the rain starts."
          },
          {
            "word": "tadpole",
            "chunks": [
              "t",
              "a",
              "d",
              "p",
              "o",
              "l",
              "e"
            ],
            "zh": "蝌蚪",
            "example": "A tiny tadpole grows legs and becomes a frog."
          },
          {
            "word": "pinecone",
            "chunks": [
              "p",
              "i",
              "n",
              "e",
              "c",
              "o",
              "n",
              "e"
            ],
            "zh": "松果",
            "example": "We found a brown pinecone under the tall tree."
          },
          {
            "word": "costume",
            "chunks": [
              "c",
              "o",
              "s",
              "t",
              "u",
              "m",
              "e"
            ],
            "zh": "裝扮服裝",
            "example": "He wore a space astronaut costume on stage."
          },
          {
            "word": "excuse",
            "chunks": [
              "e",
              "x",
              "c",
              "u",
              "s",
              "e"
            ],
            "zh": "藉口／不好意思",
            "example": "Say excuse me politely when walking past someone."
          }
        ],
        "earPairs": [
          {
            "target": "pancake",
            "options": [
              "pancake",
              "cupcake",
              "mistake"
            ],
            "focusSound": "pan + cake 複合詞",
            "hint": "前面大嘴巴 pan、後面長音 cake：pancake（鬆餅）"
          },
          {
            "target": "sunshine",
            "options": [
              "sunshine",
              "bedtime",
              "inside"
            ],
            "focusSound": "sun + shine 複合詞",
            "hint": "前面 sun、後面長音 I 的 shine：sunshine（陽光）"
          },
          {
            "target": "tadpole",
            "options": [
              "tadpole",
              "pinecone",
              "costume"
            ],
            "focusSound": "tad + pole 長音 O",
            "hint": "t 開頭、尾巴長音 O 的 pole：tadpole（蝌蚪）"
          },
          {
            "target": "invite",
            "options": [
              "invite",
              "inside",
              "awake"
            ],
            "focusSound": "in + vite 長音 I",
            "hint": "中間是輕咬下唇 v 加上長音 I：invite（邀請）"
          },
          {
            "target": "costume",
            "options": [
              "costume",
              "excuse",
              "cupcake"
            ],
            "focusSound": "cos + tume 長音 U",
            "hint": "c 開頭、後半段長音 U：costume（裝扮服）"
          },
          {
            "target": "awake",
            "options": [
              "awake",
              "mistake",
              "pancake"
            ],
            "focusSound": "a + wake 長音 A",
            "hint": "輕音 a 開頭加上長音 wake：awake（醒著的）"
          }
        ],
        "speakItems": [
          {
            "text": "pancake, sunshine, pinecone",
            "zh": "鬆餅、陽光、松果（複合長母音單字）",
            "focus": [
              "pancake",
              "sunshine",
              "pinecone"
            ]
          },
          {
            "text": "Come inside before it starts raining.",
            "zh": "趁還沒下雨快進屋裡來。",
            "focus": [
              "inside"
            ]
          },
          {
            "text": "A tiny tadpole turns into a frog.",
            "zh": "小蝌蚪長大後會變成青蛙。",
            "focus": [
              "tadpole"
            ]
          },
          {
            "text": "Warm morning sunshine feels so nice.",
            "zh": "溫暖的晨光感覺真舒服。",
            "focus": [
              "sunshine"
            ]
          },
          {
            "text": "Making a mistake helps us grow.",
            "zh": "犯錯能幫助我們學到新東西。",
            "focus": [
              "mistake"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "cake",
        "chunks": [
          "c",
          "a",
          "k",
          "e"
        ],
        "zh": "蛋糕",
        "example": "A sweet cake."
      },
      {
        "word": "cape",
        "chunks": [
          "c",
          "a",
          "p",
          "e"
        ],
        "zh": "披風",
        "example": "A red cape."
      },
      {
        "word": "lake",
        "chunks": [
          "l",
          "a",
          "k",
          "e"
        ],
        "zh": "湖泊",
        "example": "By the lake."
      },
      {
        "word": "game",
        "chunks": [
          "g",
          "a",
          "m",
          "e"
        ],
        "zh": "遊戲",
        "example": "A fun game."
      },
      {
        "word": "bike",
        "chunks": [
          "b",
          "i",
          "k",
          "e"
        ],
        "zh": "腳踏車",
        "example": "My blue bike."
      },
      {
        "word": "kite",
        "chunks": [
          "k",
          "i",
          "t",
          "e"
        ],
        "zh": "風箏",
        "example": "Fly a kite."
      },
      {
        "word": "time",
        "chunks": [
          "t",
          "i",
          "m",
          "e"
        ],
        "zh": "時間",
        "example": "It is time!"
      },
      {
        "word": "five",
        "chunks": [
          "f",
          "i",
          "v",
          "e"
        ],
        "zh": "五",
        "example": "High five now!"
      },
      {
        "word": "bone",
        "chunks": [
          "b",
          "o",
          "n",
          "e"
        ],
        "zh": "骨頭",
        "example": "A big bone."
      },
      {
        "word": "home",
        "chunks": [
          "h",
          "o",
          "m",
          "e"
        ],
        "zh": "家",
        "example": "Let us go home."
      },
      {
        "word": "nose",
        "chunks": [
          "n",
          "o",
          "s",
          "e"
        ],
        "zh": "鼻子",
        "example": "Touch your nose."
      },
      {
        "word": "cube",
        "chunks": [
          "c",
          "u",
          "b",
          "e"
        ],
        "zh": "冰塊／立方體",
        "example": "An ice cube."
      }
    ]
  },
  {
    "id": "u08-be-adj",
    "code": "Unit 08",
    "stage": "Stage 3｜魔法長母音、狀態問答與母音雙人組",
    "priority": false,
    "title": "相反形容詞與日常快問快答",
    "subtitle": "成對記最快！cold / warm、loud / quiet、brave / polite，開口問 Is it...? Are you...?",
    "kidIntro": "把意思相反的形容詞配成一對一起記，單字量一下子就會翻兩倍，還能跟家人玩快問快答！",
    "compareWords": [
      "cold",
      "warm",
      "soft",
      "hard"
    ],
    "kidTips": [
      {
        "icon": "⚖️",
        "title": "相反詞成對記（tall ↔ small, cold ↔ warm）",
        "desc": "學一個字就順便記它的相反好朋友：冷 cold 配暖 warm、軟 soft 配硬 hard，腦袋記憶超牢固！",
        "demoWords": [
          "cold",
          "warm",
          "soft"
        ]
      },
      {
        "icon": "❓",
        "title": "問問題尾巴往上揚！（Is it cold? ↗）",
        "desc": "把 Is 或 Are 搬到最前面變成問題時，最後一個字聲音要像爬樓梯一樣往上揚喔！",
        "demoWords": [
          "tall",
          "fast",
          "new"
        ]
      }
    ],
    "parentTip": "吃飯或出門時隨口問孩子一句 “Is the soup hot?” “Are you hungry?”，讓孩子練習用 “Yes, I am!” 秒答！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・6 組超實用日常相反詞",
        "words": [
          {
            "word": "tall",
            "chunks": [
              "t",
              "a",
              "ll"
            ],
            "zh": "高的",
            "example": "A tall tree."
          },
          {
            "word": "small",
            "chunks": [
              "s",
              "m",
              "a",
              "ll"
            ],
            "zh": "小的",
            "example": "It is small."
          },
          {
            "word": "cold",
            "chunks": [
              "c",
              "o",
              "l",
              "d"
            ],
            "zh": "冷的",
            "example": "Cold ice water."
          },
          {
            "word": "warm",
            "chunks": [
              "w",
              "ar",
              "m"
            ],
            "zh": "溫暖的",
            "example": "Warm milk soup."
          },
          {
            "word": "soft",
            "chunks": [
              "s",
              "o",
              "f",
              "t"
            ],
            "zh": "柔軟的",
            "example": "A soft pillow."
          },
          {
            "word": "hard",
            "chunks": [
              "h",
              "ar",
              "d"
            ],
            "zh": "堅硬的",
            "example": "A hard rock."
          },
          {
            "word": "wet",
            "chunks": [
              "w",
              "e",
              "t"
            ],
            "zh": "濕的",
            "example": "Wet rain shoes."
          },
          {
            "word": "dry",
            "chunks": [
              "d",
              "r",
              "y"
            ],
            "zh": "乾的",
            "example": "A dry towel."
          },
          {
            "word": "slow",
            "chunks": [
              "s",
              "l",
              "ow"
            ],
            "zh": "慢的",
            "example": "A slow turtle."
          },
          {
            "word": "quick",
            "chunks": [
              "q",
              "u",
              "i",
              "ck"
            ],
            "zh": "敏捷快速的",
            "example": "A quick rabbit."
          },
          {
            "word": "new",
            "chunks": [
              "n",
              "ew"
            ],
            "zh": "新的",
            "example": "My new bag."
          },
          {
            "word": "old",
            "chunks": [
              "o",
              "l",
              "d"
            ],
            "zh": "舊的／老的",
            "example": "An old book."
          }
        ],
        "earPairs": [
          {
            "target": "tall",
            "options": [
              "tall",
              "small"
            ],
            "focusSound": "t vs sm + all",
            "hint": "單純 t 開頭：tall（高的）"
          },
          {
            "target": "cold",
            "options": [
              "cold",
              "old"
            ],
            "focusSound": "c + old vs old",
            "hint": "清楚 c 開頭加上長 O：cold（冷的）"
          },
          {
            "target": "soft",
            "options": [
              "soft",
              "hard"
            ],
            "focusSound": "圓嘴 o vs 捲舌 ar",
            "hint": "s 開頭加上 ft 輕吹尾音：soft（柔軟的）"
          },
          {
            "target": "wet",
            "options": [
              "wet",
              "dry"
            ],
            "focusSound": "微笑 e vs 長音 I",
            "hint": "圓唇 w 加上微笑短 e：wet（濕的）"
          },
          {
            "target": "slow",
            "options": [
              "slow",
              "quick"
            ],
            "focusSound": "sl + 長 O",
            "hint": "sl 滑行加上圓圓長音 O：slow（慢的）"
          },
          {
            "target": "warm",
            "options": [
              "warm",
              "hard"
            ],
            "focusSound": "w vs h + 捲舌",
            "hint": "圓唇 w 開頭：warm（溫暖的）"
          }
        ],
        "speakItems": [
          {
            "text": "cold",
            "zh": "冷的",
            "focus": [
              "cold"
            ]
          },
          {
            "text": "soft",
            "zh": "柔軟的",
            "focus": [
              "soft"
            ]
          },
          {
            "text": "Is it cold?",
            "zh": "會冷嗎？（尾音往上揚）",
            "focus": [
              "cold"
            ]
          },
          {
            "text": "My bed is soft.",
            "zh": "我的床很軟。",
            "focus": [
              "soft"
            ]
          },
          {
            "text": "This soup is warm.",
            "zh": "這碗湯很溫暖。",
            "focus": [
              "warm"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・五感與心情狀態形容詞",
        "words": [
          {
            "word": "clean",
            "chunks": [
              "c",
              "l",
              "ea",
              "n"
            ],
            "zh": "乾淨的",
            "example": "My hands are clean."
          },
          {
            "word": "dirty",
            "chunks": [
              "d",
              "ir",
              "t",
              "y"
            ],
            "zh": "髒的",
            "example": "Wash these dirty shoes."
          },
          {
            "word": "loud",
            "chunks": [
              "l",
              "ou",
              "d"
            ],
            "zh": "大聲的",
            "example": "Thunder is very loud."
          },
          {
            "word": "quiet",
            "chunks": [
              "q",
              "u",
              "i",
              "e",
              "t"
            ],
            "zh": "安靜的",
            "example": "Stay quiet in class."
          },
          {
            "word": "happy",
            "chunks": [
              "h",
              "a",
              "pp",
              "y"
            ],
            "zh": "開心的",
            "example": "She feels so happy."
          },
          {
            "word": "tired",
            "chunks": [
              "t",
              "i",
              "r",
              "e",
              "d"
            ],
            "zh": "累的",
            "example": "I feel tired tonight."
          },
          {
            "word": "hungry",
            "chunks": [
              "h",
              "u",
              "ng",
              "r",
              "y"
            ],
            "zh": "肚子餓的",
            "example": "Are you hungry now?"
          },
          {
            "word": "heavy",
            "chunks": [
              "h",
              "ea",
              "v",
              "y"
            ],
            "zh": "沉重的",
            "example": "This box is heavy."
          },
          {
            "word": "light",
            "chunks": [
              "l",
              "i",
              "gh",
              "t"
            ],
            "zh": "輕巧的／明亮的",
            "example": "A feather is light."
          },
          {
            "word": "sweet",
            "chunks": [
              "s",
              "w",
              "ee",
              "t"
            ],
            "zh": "甜的",
            "example": "Ripe peaches taste sweet."
          },
          {
            "word": "sour",
            "chunks": [
              "s",
              "ou",
              "r"
            ],
            "zh": "酸的",
            "example": "Yellow lemons taste sour."
          },
          {
            "word": "ready",
            "chunks": [
              "r",
              "ea",
              "d",
              "y"
            ],
            "zh": "準備好的",
            "example": "Are you ready now?"
          }
        ],
        "earPairs": [
          {
            "target": "clean",
            "options": [
              "clean",
              "quiet",
              "sweet"
            ],
            "focusSound": "cl + 長音 ee",
            "hint": "cl 滑行加上微笑長音 E：clean（乾淨的）"
          },
          {
            "target": "loud",
            "options": [
              "loud",
              "sour",
              "light"
            ],
            "focusSound": "l + 滑動 ou",
            "hint": "l 開頭加上大嘴滑圓嘴 ou：loud（大聲的）"
          },
          {
            "target": "hungry",
            "options": [
              "hungry",
              "happy",
              "heavy"
            ],
            "focusSound": "h + 短 u + ng",
            "hint": "h 開頭加上鼻音 ng：hungry（肚子餓的）"
          },
          {
            "target": "sweet",
            "options": [
              "sweet",
              "sour",
              "clean"
            ],
            "focusSound": "sw + 長音 ee",
            "hint": "sw 開頭加上微笑長音 E：sweet（甜的）"
          },
          {
            "target": "heavy",
            "options": [
              "heavy",
              "happy",
              "ready"
            ],
            "focusSound": "h + 微笑短 e + vy",
            "hint": "h 開頭、中間是 v 震動音：heavy（沉重的）"
          },
          {
            "target": "quiet",
            "options": [
              "quiet",
              "tired",
              "dirty"
            ],
            "focusSound": "qu + 長音 I",
            "hint": "kw 開頭：quiet（安靜的）"
          }
        ],
        "speakItems": [
          {
            "text": "sweet and sour",
            "zh": "甜的與酸的（味覺相反詞）",
            "focus": [
              "sweet",
              "sour"
            ]
          },
          {
            "text": "Are you ready? Yes, I am!",
            "zh": "你準備好了嗎？是的，我準備好了！",
            "focus": [
              "ready"
            ]
          },
          {
            "text": "My hands are clean now.",
            "zh": "我的雙手現在乾淨了。",
            "focus": [
              "clean"
            ]
          },
          {
            "text": "Please stay quiet in the library.",
            "zh": "在圖書館裡請保持安靜。",
            "focus": [
              "quiet"
            ]
          },
          {
            "text": "Is your school bag heavy?",
            "zh": "你的書包會很重嗎？",
            "focus": [
              "heavy"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・品格與豐富感受形容詞",
        "words": [
          {
            "word": "careful",
            "chunks": [
              "c",
              "a",
              "r",
              "e",
              "f",
              "u",
              "l"
            ],
            "zh": "小心的／細心的",
            "example": "Be careful when carrying hot soup to the table."
          },
          {
            "word": "friendly",
            "chunks": [
              "f",
              "r",
              "i",
              "e",
              "n",
              "d",
              "l",
              "y"
            ],
            "zh": "友善的",
            "example": "Our neighbor has a very friendly golden dog."
          },
          {
            "word": "polite",
            "chunks": [
              "p",
              "o",
              "l",
              "i",
              "t",
              "e"
            ],
            "zh": "有禮貌的",
            "example": "Saying thank you is kind and polite."
          },
          {
            "word": "honest",
            "chunks": [
              "h",
              "o",
              "n",
              "e",
              "s",
              "t"
            ],
            "zh": "誠實的（h 安靜）",
            "example": "Thank you for giving an honest answer."
          },
          {
            "word": "clever",
            "chunks": [
              "c",
              "l",
              "e",
              "v",
              "er"
            ],
            "zh": "聰明機智的",
            "example": "Crows are clever birds that can use tools."
          },
          {
            "word": "curious",
            "chunks": [
              "c",
              "u",
              "r",
              "i",
              "ou",
              "s"
            ],
            "zh": "好奇的",
            "example": "Curious kids ask great science questions."
          },
          {
            "word": "excited",
            "chunks": [
              "e",
              "x",
              "c",
              "i",
              "t",
              "e",
              "d"
            ],
            "zh": "興奮期待的",
            "example": "We are excited about tomorrow's field trip."
          },
          {
            "word": "healthy",
            "chunks": [
              "h",
              "ea",
              "l",
              "th",
              "y"
            ],
            "zh": "健康的",
            "example": "Fresh fruit and sleep keep our bodies healthy."
          },
          {
            "word": "cozy",
            "chunks": [
              "c",
              "o",
              "z",
              "y"
            ],
            "zh": "溫暖舒適的",
            "example": "Our living room feels warm and cozy tonight."
          },
          {
            "word": "bright",
            "chunks": [
              "b",
              "r",
              "i",
              "gh",
              "t"
            ],
            "zh": "明亮的",
            "example": "Look at that bright star above the mountain."
          },
          {
            "word": "famous",
            "chunks": [
              "f",
              "a",
              "m",
              "ou",
              "s"
            ],
            "zh": "著名的",
            "example": "Taipei is famous for delicious night markets."
          },
          {
            "word": "patient",
            "chunks": [
              "p",
              "a",
              "t",
              "i",
              "e",
              "n",
              "t"
            ],
            "zh": "有耐心的",
            "example": "Be patient while your plant slowly grows."
          }
        ],
        "earPairs": [
          {
            "target": "polite",
            "options": [
              "polite",
              "patient",
              "bright"
            ],
            "focusSound": "po + 長音 lite",
            "hint": "p 開頭、重音在後面長音 I：polite（有禮貌的）"
          },
          {
            "target": "honest",
            "options": [
              "honest",
              "healthy",
              "clever"
            ],
            "focusSound": "開頭 h 安靜不發音",
            "hint": "h 不發音，直接圓嘴 o 開頭：honest（誠實的）"
          },
          {
            "target": "healthy",
            "options": [
              "healthy",
              "friendly",
              "cozy"
            ],
            "focusSound": "中間探頭音 th",
            "hint": "h 開頭、中間有咬舌音 th：healthy（健康的）"
          },
          {
            "target": "curious",
            "options": [
              "curious",
              "careful",
              "famous"
            ],
            "focusSound": "c + 長音 U",
            "hint": "kju 開頭：curious（好奇的）"
          },
          {
            "target": "excited",
            "options": [
              "excited",
              "polite",
              "honest"
            ],
            "focusSound": "ex + ci + ted",
            "hint": "eks 開頭加上長音 I：excited（興奮的）"
          },
          {
            "target": "clever",
            "options": [
              "clever",
              "careful",
              "cozy"
            ],
            "focusSound": "cl + 微笑短 e",
            "hint": "cl 滑行開頭加上短 e：clever（聰明的）"
          }
        ],
        "speakItems": [
          {
            "text": "polite, honest, curious",
            "zh": "有禮貌的、誠實的、好奇的（進階形容詞）",
            "focus": [
              "polite",
              "honest",
              "curious"
            ]
          },
          {
            "text": "We are excited about our trip!",
            "zh": "我們對這次旅行感到好期待！",
            "focus": [
              "excited"
            ]
          },
          {
            "text": "Eating vegetables keeps us strong and healthy.",
            "zh": "吃蔬菜能讓我們強壯又健康。",
            "focus": [
              "healthy"
            ]
          },
          {
            "text": "Thank you for being so polite.",
            "zh": "謝謝你這麼有禮貌。",
            "focus": [
              "polite"
            ]
          },
          {
            "text": "Be careful on the wet stairs.",
            "zh": "在濕濕的樓梯上要小心腳步。",
            "focus": [
              "careful"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "tall",
        "chunks": [
          "t",
          "a",
          "ll"
        ],
        "zh": "高的",
        "example": "A tall tree."
      },
      {
        "word": "small",
        "chunks": [
          "s",
          "m",
          "a",
          "ll"
        ],
        "zh": "小的",
        "example": "It is small."
      },
      {
        "word": "cold",
        "chunks": [
          "c",
          "o",
          "l",
          "d"
        ],
        "zh": "冷的",
        "example": "Cold ice water."
      },
      {
        "word": "warm",
        "chunks": [
          "w",
          "ar",
          "m"
        ],
        "zh": "溫暖的",
        "example": "Warm milk soup."
      },
      {
        "word": "soft",
        "chunks": [
          "s",
          "o",
          "f",
          "t"
        ],
        "zh": "柔軟的",
        "example": "A soft pillow."
      },
      {
        "word": "hard",
        "chunks": [
          "h",
          "ar",
          "d"
        ],
        "zh": "堅硬的",
        "example": "A hard rock."
      },
      {
        "word": "wet",
        "chunks": [
          "w",
          "e",
          "t"
        ],
        "zh": "濕的",
        "example": "Wet rain shoes."
      },
      {
        "word": "dry",
        "chunks": [
          "d",
          "r",
          "y"
        ],
        "zh": "乾的",
        "example": "A dry towel."
      },
      {
        "word": "slow",
        "chunks": [
          "s",
          "l",
          "ow"
        ],
        "zh": "慢的",
        "example": "A slow turtle."
      },
      {
        "word": "quick",
        "chunks": [
          "q",
          "u",
          "i",
          "ck"
        ],
        "zh": "敏捷快速的",
        "example": "A quick rabbit."
      },
      {
        "word": "new",
        "chunks": [
          "n",
          "ew"
        ],
        "zh": "新的",
        "example": "My new bag."
      },
      {
        "word": "old",
        "chunks": [
          "o",
          "l",
          "d"
        ],
        "zh": "舊的／老的",
        "example": "An old book."
      }
    ]
  },
  {
    "id": "u09-teams",
    "code": "Unit 09",
    "stage": "Stage 3｜魔法長母音、狀態問答與母音雙人組",
    "priority": false,
    "title": "母音雙人組 ai / ay / ee / ea / oa / ow",
    "subtitle": "兩個母音肩並肩走在一起，排第一個的母音大聲喊出自己的名字：rain, tree, boat, rainbow",
    "kidIntro": "英文裡有個超好記的口訣：「兩個母音一起走，前面那個開口喊名字，後面那個安靜陪它走！」",
    "compareWords": [
      "rain",
      "tree",
      "boat"
    ],
    "kidTips": [
      {
        "icon": "🅰️",
        "title": "長音 A 雙人組：ai 在中間、ay 在字尾",
        "desc": "看到 rain（ai）跟 play（ay），通通拉長唸字母「A」的名字！",
        "demoWords": [
          "rain",
          "play",
          "day"
        ]
      },
      {
        "icon": "😁",
        "title": "長音 E 雙人組：ee 與 ea",
        "desc": "看到 tree（ee）跟 leaf（ea），嘴角微微笑拉長唸字母「E」的名字！",
        "demoWords": [
          "tree",
          "bee",
          "leaf"
        ]
      },
      {
        "icon": "⭕",
        "title": "長音 O 雙人組：oa 與 ow",
        "desc": "看到 boat（oa）跟 snow（ow），嘴巴嘟圓圈拉長唸字母「O」的名字！",
        "demoWords": [
          "boat",
          "coat",
          "see"
        ]
      }
    ],
    "parentTip": "問問孩子為什麼 rain 用 ai、play 卻用 ay？（因為英文字母 i 害羞不喜歡站在單字最後一個字，會請 y 代班！）",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・3–4 字母純粹長母音組",
        "words": [
          {
            "word": "rain",
            "chunks": [
              "r",
              "ai",
              "n"
            ],
            "zh": "雨／下雨",
            "example": "I see rain."
          },
          {
            "word": "tail",
            "chunks": [
              "t",
              "ai",
              "l"
            ],
            "zh": "尾巴",
            "example": "A long tail."
          },
          {
            "word": "mail",
            "chunks": [
              "m",
              "ai",
              "l"
            ],
            "zh": "信件",
            "example": "Check the mail."
          },
          {
            "word": "play",
            "chunks": [
              "p",
              "l",
              "ay"
            ],
            "zh": "玩耍",
            "example": "Let us play."
          },
          {
            "word": "day",
            "chunks": [
              "d",
              "ay"
            ],
            "zh": "白天／日子",
            "example": "A sunny day."
          },
          {
            "word": "tree",
            "chunks": [
              "t",
              "r",
              "ee"
            ],
            "zh": "大樹",
            "example": "A tall tree."
          },
          {
            "word": "bee",
            "chunks": [
              "b",
              "ee"
            ],
            "zh": "蜜蜂",
            "example": "A busy bee."
          },
          {
            "word": "see",
            "chunks": [
              "s",
              "ee"
            ],
            "zh": "看見",
            "example": "I see you."
          },
          {
            "word": "leaf",
            "chunks": [
              "l",
              "ea",
              "f"
            ],
            "zh": "樹葉",
            "example": "A green leaf."
          },
          {
            "word": "sea",
            "chunks": [
              "s",
              "ea"
            ],
            "zh": "大海",
            "example": "The blue sea."
          },
          {
            "word": "boat",
            "chunks": [
              "b",
              "oa",
              "t"
            ],
            "zh": "小船",
            "example": "A small boat."
          },
          {
            "word": "coat",
            "chunks": [
              "c",
              "oa",
              "t"
            ],
            "zh": "外套／大衣",
            "example": "My warm coat."
          }
        ],
        "earPairs": [
          {
            "target": "rain",
            "options": [
              "rain",
              "tail"
            ],
            "focusSound": "r vs t + 長音 ai",
            "hint": "捲舌 r 開頭加上長音 A：rain（雨）"
          },
          {
            "target": "boat",
            "options": [
              "boat",
              "coat"
            ],
            "focusSound": "b vs c + 長音 oa",
            "hint": "雙唇 b 開頭加上長音 O：boat（小船）"
          },
          {
            "target": "leaf",
            "options": [
              "leaf",
              "tree"
            ],
            "focusSound": "l + ea + f vs tr + ee",
            "hint": "l 開頭、輕咬下唇 f 收尾：leaf（樹葉）"
          },
          {
            "target": "play",
            "options": [
              "play",
              "day"
            ],
            "focusSound": "pl vs d + 長音 ay",
            "hint": "pl 滑行開頭加上長音 A：play（玩耍）"
          },
          {
            "target": "bee",
            "options": [
              "bee",
              "see"
            ],
            "focusSound": "b vs s + 長音 ee",
            "hint": "b 開頭加上微笑長音 E：bee（蜜蜂）"
          },
          {
            "target": "coat",
            "options": [
              "coat",
              "mail"
            ],
            "focusSound": "長音 O vs 長音 A",
            "hint": "c 開頭加上圓圓長音 O：coat（外套）"
          }
        ],
        "speakItems": [
          {
            "text": "rain",
            "zh": "雨（長音 A）",
            "focus": [
              "rain"
            ]
          },
          {
            "text": "leaf",
            "zh": "樹葉（長音 E 加 f 收尾）",
            "focus": [
              "leaf"
            ]
          },
          {
            "text": "a green leaf",
            "zh": "一片綠葉",
            "focus": [
              "leaf"
            ]
          },
          {
            "text": "A boat is on the sea.",
            "zh": "小船在海面上。",
            "focus": [
              "boat",
              "sea"
            ]
          },
          {
            "text": "Let us play today.",
            "zh": "我們今天一起玩吧。",
            "focus": [
              "play"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・子音群搭配母音雙人組",
        "words": [
          {
            "word": "snail",
            "chunks": [
              "s",
              "n",
              "ai",
              "l"
            ],
            "zh": "蝸牛",
            "example": "A slow garden snail."
          },
          {
            "word": "paint",
            "chunks": [
              "p",
              "ai",
              "n",
              "t"
            ],
            "zh": "顏料／畫畫",
            "example": "Mix red and blue paint."
          },
          {
            "word": "tray",
            "chunks": [
              "t",
              "r",
              "ay"
            ],
            "zh": "托盤",
            "example": "Carry the lunch tray."
          },
          {
            "word": "green",
            "chunks": [
              "g",
              "r",
              "ee",
              "n"
            ],
            "zh": "綠色的",
            "example": "Frogs are bright green."
          },
          {
            "word": "sheep",
            "chunks": [
              "sh",
              "ee",
              "p"
            ],
            "zh": "綿羊",
            "example": "White sheep eat grass."
          },
          {
            "word": "beach",
            "chunks": [
              "b",
              "ea",
              "ch"
            ],
            "zh": "海灘",
            "example": "Walk along the beach."
          },
          {
            "word": "dream",
            "chunks": [
              "d",
              "r",
              "ea",
              "m"
            ],
            "zh": "夢想／作夢",
            "example": "Have a sweet dream."
          },
          {
            "word": "toast",
            "chunks": [
              "t",
              "oa",
              "s",
              "t"
            ],
            "zh": "烤吐司",
            "example": "Eat warm butter toast."
          },
          {
            "word": "float",
            "chunks": [
              "f",
              "l",
              "oa",
              "t"
            ],
            "zh": "漂浮",
            "example": "Wood can float well."
          },
          {
            "word": "snow",
            "chunks": [
              "s",
              "n",
              "ow"
            ],
            "zh": "白雪",
            "example": "Cold winter snow falls."
          },
          {
            "word": "grow",
            "chunks": [
              "g",
              "r",
              "ow"
            ],
            "zh": "長大／生長",
            "example": "Seeds grow into trees."
          },
          {
            "word": "clean",
            "chunks": [
              "c",
              "l",
              "ea",
              "n"
            ],
            "zh": "清潔／乾淨的",
            "example": "Keep our room clean."
          }
        ],
        "earPairs": [
          {
            "target": "snail",
            "options": [
              "snail",
              "paint",
              "tray"
            ],
            "focusSound": "sn + ai + l",
            "hint": "sn 開頭加上長音 A：snail（蝸牛）"
          },
          {
            "target": "sheep",
            "options": [
              "sheep",
              "green",
              "beach"
            ],
            "focusSound": "sh + ee + p",
            "hint": "長吹氣 sh 開頭加上長音 E：sheep（綿羊）"
          },
          {
            "target": "beach",
            "options": [
              "beach",
              "dream",
              "sheep"
            ],
            "focusSound": "b + ea + ch",
            "hint": "b 開頭、小火車噴氣 ch 收尾：beach（海灘）"
          },
          {
            "target": "toast",
            "options": [
              "toast",
              "float",
              "snow"
            ],
            "focusSound": "t + oa + st",
            "hint": "t 開頭、長音 O 加上 st 收尾：toast（烤吐司）"
          },
          {
            "target": "float",
            "options": [
              "float",
              "toast",
              "grow"
            ],
            "focusSound": "fl + oa + t",
            "hint": "fl 滑行開頭加上長音 O：float（漂浮）"
          },
          {
            "target": "snow",
            "options": [
              "snow",
              "grow",
              "snail"
            ],
            "focusSound": "sn + 長音 ow",
            "hint": "sn 開頭加上圓圓長音 O：snow（白雪）"
          }
        ],
        "speakItems": [
          {
            "text": "sheep and beach",
            "zh": "綿羊與海灘（長音 E 搭 sh / ch）",
            "focus": [
              "sheep",
              "beach"
            ]
          },
          {
            "text": "A boat can float on water.",
            "zh": "小船可以浮在水面上。",
            "focus": [
              "float"
            ]
          },
          {
            "text": "Look at the cold white snow.",
            "zh": "看那片冰涼的白雪。",
            "focus": [
              "snow"
            ]
          },
          {
            "text": "Seeds grow into tall green trees.",
            "zh": "種子會長成高大的綠樹。",
            "focus": [
              "grow",
              "green"
            ]
          },
          {
            "text": "Carry your lunch on a tray.",
            "zh": "用托盤端著你的午餐。",
            "focus": [
              "tray"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節與複合長母音詞",
        "words": [
          {
            "word": "rainbow",
            "chunks": [
              "r",
              "ai",
              "n",
              "b",
              "ow"
            ],
            "zh": "彩虹",
            "example": "A colorful rainbow appeared after the rain."
          },
          {
            "word": "mailbox",
            "chunks": [
              "m",
              "ai",
              "l",
              "b",
              "o",
              "x"
            ],
            "zh": "信箱",
            "example": "Grandma found a postcard inside the mailbox."
          },
          {
            "word": "railway",
            "chunks": [
              "r",
              "ai",
              "l",
              "w",
              "ay"
            ],
            "zh": "鐵路",
            "example": "The train glides smoothly along the railway."
          },
          {
            "word": "holiday",
            "chunks": [
              "h",
              "o",
              "l",
              "i",
              "d",
              "ay"
            ],
            "zh": "假日／節日",
            "example": "Our family plans a camping trip this holiday."
          },
          {
            "word": "weekend",
            "chunks": [
              "w",
              "ee",
              "k",
              "e",
              "n",
              "d"
            ],
            "zh": "週末",
            "example": "What do you want to do this weekend?"
          },
          {
            "word": "fifteen",
            "chunks": [
              "f",
              "i",
              "f",
              "t",
              "ee",
              "n"
            ],
            "zh": "十五",
            "example": "Let us read quietly for fifteen minutes."
          },
          {
            "word": "asleep",
            "chunks": [
              "a",
              "s",
              "l",
              "ee",
              "p"
            ],
            "zh": "睡著的",
            "example": "The baby kitten fell fast asleep on the rug."
          },
          {
            "word": "peanut",
            "chunks": [
              "p",
              "ea",
              "n",
              "u",
              "t"
            ],
            "zh": "花生",
            "example": "Crunchy peanut butter tastes good on bread."
          },
          {
            "word": "teapot",
            "chunks": [
              "t",
              "ea",
              "p",
              "o",
              "t"
            ],
            "zh": "茶壺",
            "example": "Mom poured warm tea from the white teapot."
          },
          {
            "word": "raincoat",
            "chunks": [
              "r",
              "ai",
              "n",
              "c",
              "oa",
              "t"
            ],
            "zh": "雨衣",
            "example": "Put on your yellow raincoat before stepping out."
          },
          {
            "word": "pillow",
            "chunks": [
              "p",
              "i",
              "ll",
              "ow"
            ],
            "zh": "枕頭",
            "example": "Rest your head on the soft clean pillow."
          },
          {
            "word": "window",
            "chunks": [
              "w",
              "i",
              "n",
              "d",
              "ow"
            ],
            "zh": "窗戶",
            "example": "Open the bedroom window for fresh cool air."
          }
        ],
        "earPairs": [
          {
            "target": "rainbow",
            "options": [
              "rainbow",
              "raincoat",
              "railway"
            ],
            "focusSound": "rain + bow 長 O",
            "hint": "前面長 A 的 rain、後面長 O 的 bow：rainbow（彩虹）"
          },
          {
            "target": "raincoat",
            "options": [
              "raincoat",
              "rainbow",
              "mailbox"
            ],
            "focusSound": "rain + coat",
            "hint": "前面 rain、後面 coat：raincoat（雨衣）"
          },
          {
            "target": "weekend",
            "options": [
              "weekend",
              "fifteen",
              "asleep"
            ],
            "focusSound": "week + end",
            "hint": "圓唇 w 開頭加上長音 ee：weekend（週末）"
          },
          {
            "target": "teapot",
            "options": [
              "teapot",
              "peanut",
              "pillow"
            ],
            "focusSound": "tea + pot",
            "hint": "t 開頭長音 E 加上圓嘴 pot：teapot（茶壺）"
          },
          {
            "target": "window",
            "options": [
              "window",
              "pillow",
              "holiday"
            ],
            "focusSound": "win + dow 長 O",
            "hint": "w 開頭加上長音 O 收尾：window（窗戶）"
          },
          {
            "target": "fifteen",
            "options": [
              "fifteen",
              "weekend",
              "asleep"
            ],
            "focusSound": "fif + teen 重音在後",
            "hint": "f 開頭、後面拉長微笑長音 teen：fifteen（十五）"
          }
        ],
        "speakItems": [
          {
            "text": "rainbow, raincoat, weekend",
            "zh": "彩虹、雨衣、週末（複合長母音組）",
            "focus": [
              "rainbow",
              "raincoat",
              "weekend"
            ]
          },
          {
            "text": "Look at the rainbow outside the window!",
            "zh": "看窗戶外面那道美麗的彩虹！",
            "focus": [
              "rainbow",
              "window"
            ]
          },
          {
            "text": "Wear your yellow raincoat in the rain.",
            "zh": "下雨天要穿上黃色雨衣。",
            "focus": [
              "raincoat"
            ]
          },
          {
            "text": "We read together for fifteen minutes.",
            "zh": "我們一起安靜閱讀十五分鐘。",
            "focus": [
              "fifteen"
            ]
          },
          {
            "text": "Have a wonderful weekend with your family!",
            "zh": "祝你和家人有個美好的週末！",
            "focus": [
              "weekend"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "rain",
        "chunks": [
          "r",
          "ai",
          "n"
        ],
        "zh": "雨／下雨",
        "example": "I see rain."
      },
      {
        "word": "tail",
        "chunks": [
          "t",
          "ai",
          "l"
        ],
        "zh": "尾巴",
        "example": "A long tail."
      },
      {
        "word": "mail",
        "chunks": [
          "m",
          "ai",
          "l"
        ],
        "zh": "信件",
        "example": "Check the mail."
      },
      {
        "word": "play",
        "chunks": [
          "p",
          "l",
          "ay"
        ],
        "zh": "玩耍",
        "example": "Let us play."
      },
      {
        "word": "day",
        "chunks": [
          "d",
          "ay"
        ],
        "zh": "白天／日子",
        "example": "A sunny day."
      },
      {
        "word": "tree",
        "chunks": [
          "t",
          "r",
          "ee"
        ],
        "zh": "大樹",
        "example": "A tall tree."
      },
      {
        "word": "bee",
        "chunks": [
          "b",
          "ee"
        ],
        "zh": "蜜蜂",
        "example": "A busy bee."
      },
      {
        "word": "see",
        "chunks": [
          "s",
          "ee"
        ],
        "zh": "看見",
        "example": "I see you."
      },
      {
        "word": "leaf",
        "chunks": [
          "l",
          "ea",
          "f"
        ],
        "zh": "樹葉",
        "example": "A green leaf."
      },
      {
        "word": "sea",
        "chunks": [
          "s",
          "ea"
        ],
        "zh": "大海",
        "example": "The blue sea."
      },
      {
        "word": "boat",
        "chunks": [
          "b",
          "oa",
          "t"
        ],
        "zh": "小船",
        "example": "A small boat."
      },
      {
        "word": "coat",
        "chunks": [
          "c",
          "oa",
          "t"
        ],
        "zh": "外套／大衣",
        "example": "My warm coat."
      }
    ]
  },
  {
    "id": "u10-can",
    "code": "Unit 10",
    "stage": "Stage 4｜動作表達、捲舌母音與雙母音滑音",
    "priority": false,
    "title": "動作動詞與超能力句型（can / cannot）",
    "subtitle": "自信說出自己與動物會做的事：I can draw! Penguins can swim, but cannot fly.",
    "kidIntro": "學會越多動作單字，你就能像小小實況主播一樣，用英文說出自己跟各種動物的超能力！",
    "compareWords": [
      "jump",
      "fly",
      "cook",
      "draw"
    ],
    "kidTips": [
      {
        "icon": "🦸",
        "title": "can 後面動作保持原樣！（I can jump）",
        "desc": "不管是 I、You、He 還是貓咪小鳥，只要前面有 can，後面的動作字完全不用加 s 或 ing 喔！",
        "demoWords": [
          "jump",
          "fly",
          "cook"
        ]
      },
      {
        "icon": "🛑",
        "title": "不會做的事：cannot / can’t 尾音要清楚！",
        "desc": "如果把 can’t 最後的 t 吞掉，別人會聽成「會（can）」意思完全相反！不確定時直接唸 cannot 最清楚！",
        "demoWords": [
          "draw",
          "read",
          "hop"
        ]
      }
    ],
    "parentTip": "晚餐時玩「動物超能力猜謎」：“I can hop fast, and I have long ears!” 孩子馬上就能猜出 rabbit！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・12 個最基礎全身動作詞",
        "words": [
          {
            "word": "jump",
            "chunks": [
              "j",
              "u",
              "m",
              "p"
            ],
            "zh": "跳躍",
            "example": "I can jump."
          },
          {
            "word": "fly",
            "chunks": [
              "f",
              "l",
              "y"
            ],
            "zh": "飛翔",
            "example": "Birds can fly."
          },
          {
            "word": "cook",
            "chunks": [
              "c",
              "oo",
              "k"
            ],
            "zh": "煮料理",
            "example": "Dad can cook."
          },
          {
            "word": "draw",
            "chunks": [
              "d",
              "r",
              "aw"
            ],
            "zh": "畫畫",
            "example": "I can draw."
          },
          {
            "word": "read",
            "chunks": [
              "r",
              "ea",
              "d"
            ],
            "zh": "閱讀",
            "example": "Read a book."
          },
          {
            "word": "hop",
            "chunks": [
              "h",
              "o",
              "p"
            ],
            "zh": "單腳跳／蹦跳",
            "example": "Rabbits can hop."
          },
          {
            "word": "kick",
            "chunks": [
              "k",
              "i",
              "ck"
            ],
            "zh": "踢球",
            "example": "Kick the ball."
          },
          {
            "word": "walk",
            "chunks": [
              "w",
              "a",
              "l",
              "k"
            ],
            "zh": "走路（l 安靜）",
            "example": "Walk to school."
          },
          {
            "word": "talk",
            "chunks": [
              "t",
              "a",
              "l",
              "k"
            ],
            "zh": "說話（l 安靜）",
            "example": "Talk with me."
          },
          {
            "word": "help",
            "chunks": [
              "h",
              "e",
              "l",
              "p"
            ],
            "zh": "幫忙",
            "example": "I can help!"
          },
          {
            "word": "wash",
            "chunks": [
              "w",
              "a",
              "sh"
            ],
            "zh": "清洗",
            "example": "Wash your hands."
          },
          {
            "word": "open",
            "chunks": [
              "o",
              "p",
              "e",
              "n"
            ],
            "zh": "打開",
            "example": "Open the box."
          }
        ],
        "earPairs": [
          {
            "target": "cook",
            "options": [
              "cook",
              "kick"
            ],
            "focusSound": "短 oo vs 短 i",
            "hint": "c 開頭加上短促 oo：cook（煮料理）"
          },
          {
            "target": "walk",
            "options": [
              "walk",
              "talk"
            ],
            "focusSound": "w vs t 開頭（中間 l 不發音）",
            "hint": "圓唇 w 開頭：walk（走路）"
          },
          {
            "target": "hop",
            "options": [
              "hop",
              "help"
            ],
            "focusSound": "圓嘴 o vs 微笑 e",
            "hint": "h 開頭圓嘴 o 加上 p：hop（蹦跳）"
          },
          {
            "target": "draw",
            "options": [
              "draw",
              "fly"
            ],
            "focusSound": "dr + 圓口 aw vs fl + 長 I",
            "hint": "dr 開頭加上圓口音 aw：draw（畫畫）"
          },
          {
            "target": "wash",
            "options": [
              "wash",
              "walk"
            ],
            "focusSound": "字尾 sh vs k",
            "hint": "結尾是長吹氣 sh：wash（清洗）"
          },
          {
            "target": "read",
            "options": [
              "read",
              "jump"
            ],
            "focusSound": "長音 ea vs 短 u",
            "hint": "r 開頭加上微笑長音 E：read（閱讀）"
          }
        ],
        "speakItems": [
          {
            "text": "jump",
            "zh": "跳躍",
            "focus": [
              "jump"
            ]
          },
          {
            "text": "draw",
            "zh": "畫畫",
            "focus": [
              "draw"
            ]
          },
          {
            "text": "I can read.",
            "zh": "我會看書。",
            "focus": [
              "read"
            ]
          },
          {
            "text": "Birds can fly.",
            "zh": "小鳥會飛。",
            "focus": [
              "fly"
            ]
          },
          {
            "text": "I can wash my hands.",
            "zh": "我會自己洗手。",
            "focus": [
              "wash"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・校園與運動進階動作詞",
        "words": [
          {
            "word": "climb",
            "chunks": [
              "c",
              "l",
              "i",
              "m",
              "b"
            ],
            "zh": "攀爬（字尾 b 安靜）",
            "example": "Cats can climb trees."
          },
          {
            "word": "build",
            "chunks": [
              "b",
              "u",
              "i",
              "l",
              "d"
            ],
            "zh": "建造／拼積木",
            "example": "Build a block tower."
          },
          {
            "word": "carry",
            "chunks": [
              "c",
              "a",
              "rr",
              "y"
            ],
            "zh": "搬運／提著",
            "example": "Carry my school bag."
          },
          {
            "word": "share",
            "chunks": [
              "sh",
              "a",
              "r",
              "e"
            ],
            "zh": "分享",
            "example": "Share snacks together."
          },
          {
            "word": "catch",
            "chunks": [
              "c",
              "a",
              "t",
              "ch"
            ],
            "zh": "接住／抓",
            "example": "Catch the tennis ball!"
          },
          {
            "word": "throw",
            "chunks": [
              "th",
              "r",
              "ow"
            ],
            "zh": "投擲／丟",
            "example": "Throw the ball far."
          },
          {
            "word": "dance",
            "chunks": [
              "d",
              "a",
              "n",
              "c",
              "e"
            ],
            "zh": "跳舞",
            "example": "Dance to the music."
          },
          {
            "word": "paint",
            "chunks": [
              "p",
              "ai",
              "n",
              "t"
            ],
            "zh": "彩繪／塗漆",
            "example": "Paint a blue sky."
          },
          {
            "word": "write",
            "chunks": [
              "w",
              "r",
              "i",
              "t",
              "e"
            ],
            "zh": "寫字（開頭 w 安靜）",
            "example": "Write your name neatly."
          },
          {
            "word": "hear",
            "chunks": [
              "h",
              "ea",
              "r"
            ],
            "zh": "聽見",
            "example": "Can you hear me?"
          },
          {
            "word": "count",
            "chunks": [
              "c",
              "ou",
              "n",
              "t"
            ],
            "zh": "數數",
            "example": "Count from one to ten."
          },
          {
            "word": "laugh",
            "chunks": [
              "l",
              "a",
              "u",
              "gh"
            ],
            "zh": "大笑（gh 唸 f）",
            "example": "Funny jokes make us laugh."
          }
        ],
        "earPairs": [
          {
            "target": "climb",
            "options": [
              "climb",
              "count",
              "catch"
            ],
            "focusSound": "cl + 長 I（b 不發音）",
            "hint": "cl 滑行加上長音 I，最後收在 m：climb（攀爬）"
          },
          {
            "target": "throw",
            "options": [
              "throw",
              "share",
              "write"
            ],
            "focusSound": "探頭 th + r + 長 O",
            "hint": "咬舌 th 接捲舌 r 與長音 O：throw（投擲）"
          },
          {
            "target": "catch",
            "options": [
              "catch",
              "count",
              "climb"
            ],
            "focusSound": "大嘴 a + tch",
            "hint": "c 開頭、短促噴氣 ch 收尾：catch（接住）"
          },
          {
            "target": "write",
            "options": [
              "write",
              "paint",
              "dance"
            ],
            "focusSound": "開頭 w 安靜 + 長 I",
            "hint": "直接唸 r 加上長音 I：write（寫字）"
          },
          {
            "target": "share",
            "options": [
              "share",
              "hear",
              "carry"
            ],
            "focusSound": "sh 開頭",
            "hint": "長吹氣 sh 開頭：share（分享）"
          },
          {
            "target": "laugh",
            "options": [
              "laugh",
              "build",
              "dance"
            ],
            "focusSound": "字尾 gh 變身 f 音",
            "hint": "l 開頭、尾巴唸輕咬下唇 f 音：laugh（大笑）"
          }
        ],
        "speakItems": [
          {
            "text": "throw and catch",
            "zh": "投球與接球（運動好拍檔）",
            "focus": [
              "throw",
              "catch"
            ]
          },
          {
            "text": "A cat can climb tall trees.",
            "zh": "貓咪會爬高高的樹。",
            "focus": [
              "climb"
            ]
          },
          {
            "text": "Can you help me carry this?",
            "zh": "你可以幫我提這個嗎？",
            "focus": [
              "carry"
            ]
          },
          {
            "text": "We can build a castle together.",
            "zh": "我們可以一起蓋一座城堡。",
            "focus": [
              "build"
            ]
          },
          {
            "text": "Write your name on the paper.",
            "zh": "把你的名字寫在紙上。",
            "focus": [
              "write"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・思考探索與多音節動詞",
        "words": [
          {
            "word": "listen",
            "chunks": [
              "l",
              "i",
              "s",
              "t",
              "e",
              "n"
            ],
            "zh": "仔細聆聽（t 安靜）",
            "example": "Listen closely to the rhythm of the music."
          },
          {
            "word": "juggle",
            "chunks": [
              "j",
              "u",
              "gg",
              "l",
              "e"
            ],
            "zh": "拋接雜耍",
            "example": "Can anyone juggle three oranges at once?"
          },
          {
            "word": "balance",
            "chunks": [
              "b",
              "a",
              "l",
              "a",
              "n",
              "c",
              "e"
            ],
            "zh": "保持平衡",
            "example": "Flamingos can balance on just one leg."
          },
          {
            "word": "explore",
            "chunks": [
              "e",
              "x",
              "p",
              "l",
              "or",
              "e"
            ],
            "zh": "探索",
            "example": "Rovers explore dusty mountains on Mars."
          },
          {
            "word": "measure",
            "chunks": [
              "m",
              "ea",
              "s",
              "u",
              "r",
              "e"
            ],
            "zh": "測量",
            "example": "Use a ruler to measure the wooden board."
          },
          {
            "word": "recycle",
            "chunks": [
              "r",
              "e",
              "c",
              "y",
              "c",
              "l",
              "e"
            ],
            "zh": "資源回收",
            "example": "We sort and recycle paper, cans, and bottles."
          },
          {
            "word": "practice",
            "chunks": [
              "p",
              "r",
              "a",
              "c",
              "t",
              "i",
              "c",
              "e"
            ],
            "zh": "練習",
            "example": "Daily practice makes speaking English much easier."
          },
          {
            "word": "remember",
            "chunks": [
              "r",
              "e",
              "m",
              "e",
              "m",
              "b",
              "er"
            ],
            "zh": "記得",
            "example": "Remember to pack your raincoat before leaving."
          },
          {
            "word": "repair",
            "chunks": [
              "r",
              "e",
              "p",
              "ai",
              "r"
            ],
            "zh": "修理",
            "example": "Mom helped me repair my loose bicycle chain."
          },
          {
            "word": "invent",
            "chunks": [
              "i",
              "n",
              "v",
              "e",
              "n",
              "t"
            ],
            "zh": "發明",
            "example": "Engineers invent clever tools to solve problems."
          },
          {
            "word": "collect",
            "chunks": [
              "c",
              "o",
              "ll",
              "e",
              "c",
              "t"
            ],
            "zh": "收集",
            "example": "Bees collect sweet nectar from spring flowers."
          },
          {
            "word": "protect",
            "chunks": [
              "p",
              "r",
              "o",
              "t",
              "e",
              "c",
              "t"
            ],
            "zh": "保護",
            "example": "Sunglasses protect our eyes from bright sunlight."
          }
        ],
        "earPairs": [
          {
            "target": "listen",
            "options": [
              "listen",
              "juggle",
              "measure"
            ],
            "focusSound": "中間 t 安靜不發音",
            "hint": "唸起來是 lis-en（中間 t 完全不發音）：listen（聆聽）"
          },
          {
            "target": "explore",
            "options": [
              "explore",
              "invent",
              "protect"
            ],
            "focusSound": "ex + pl + ore",
            "hint": "eks 開頭加上 pl 與捲舌 or：explore（探索）"
          },
          {
            "target": "recycle",
            "options": [
              "recycle",
              "remember",
              "repair"
            ],
            "focusSound": "re + cy + cle",
            "hint": "中間唸長音 I（sai）：recycle（資源回收）"
          },
          {
            "target": "practice",
            "options": [
              "practice",
              "protect",
              "collect"
            ],
            "focusSound": "pr + 短 a + ctice",
            "hint": "pr 開頭加上大嘴巴 a：practice（練習）"
          },
          {
            "target": "balance",
            "options": [
              "balance",
              "juggle",
              "measure"
            ],
            "focusSound": "b + 短 a + lance",
            "hint": "b 開頭加上大嘴巴 a：balance（平衡）"
          },
          {
            "target": "protect",
            "options": [
              "protect",
              "collect",
              "invent"
            ],
            "focusSound": "pr + o + tect",
            "hint": "pr 開頭、尾巴清楚 kt 收音：protect（保護）"
          }
        ],
        "speakItems": [
          {
            "text": "listen, practice, explore",
            "zh": "聆聽、練習、探索（學習三大超能力）",
            "focus": [
              "listen",
              "practice",
              "explore"
            ]
          },
          {
            "text": "Flamingos can balance on one leg.",
            "zh": "紅鶴可以用單腳保持平衡。",
            "focus": [
              "balance"
            ]
          },
          {
            "text": "Remember to recycle plastic bottles.",
            "zh": "記得把塑膠瓶做好資源回收。",
            "focus": [
              "remember",
              "recycle"
            ]
          },
          {
            "text": "Daily practice builds real confidence.",
            "zh": "每天練習能建立真正的自信。",
            "focus": [
              "practice"
            ]
          },
          {
            "text": "Helmets protect our heads when biking.",
            "zh": "騎車時安全帽能保護我們的頭。",
            "focus": [
              "protect"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "jump",
        "chunks": [
          "j",
          "u",
          "m",
          "p"
        ],
        "zh": "跳躍",
        "example": "I can jump."
      },
      {
        "word": "fly",
        "chunks": [
          "f",
          "l",
          "y"
        ],
        "zh": "飛翔",
        "example": "Birds can fly."
      },
      {
        "word": "cook",
        "chunks": [
          "c",
          "oo",
          "k"
        ],
        "zh": "煮料理",
        "example": "Dad can cook."
      },
      {
        "word": "draw",
        "chunks": [
          "d",
          "r",
          "aw"
        ],
        "zh": "畫畫",
        "example": "I can draw."
      },
      {
        "word": "read",
        "chunks": [
          "r",
          "ea",
          "d"
        ],
        "zh": "閱讀",
        "example": "Read a book."
      },
      {
        "word": "hop",
        "chunks": [
          "h",
          "o",
          "p"
        ],
        "zh": "單腳跳／蹦跳",
        "example": "Rabbits can hop."
      },
      {
        "word": "kick",
        "chunks": [
          "k",
          "i",
          "ck"
        ],
        "zh": "踢球",
        "example": "Kick the ball."
      },
      {
        "word": "walk",
        "chunks": [
          "w",
          "a",
          "l",
          "k"
        ],
        "zh": "走路（l 安靜）",
        "example": "Walk to school."
      },
      {
        "word": "talk",
        "chunks": [
          "t",
          "a",
          "l",
          "k"
        ],
        "zh": "說話（l 安靜）",
        "example": "Talk with me."
      },
      {
        "word": "help",
        "chunks": [
          "h",
          "e",
          "l",
          "p"
        ],
        "zh": "幫忙",
        "example": "I can help!"
      },
      {
        "word": "wash",
        "chunks": [
          "w",
          "a",
          "sh"
        ],
        "zh": "清洗",
        "example": "Wash your hands."
      },
      {
        "word": "open",
        "chunks": [
          "o",
          "p",
          "e",
          "n"
        ],
        "zh": "打開",
        "example": "Open the box."
      }
    ]
  },
  {
    "id": "u11-rcontrol",
    "code": "Unit 11",
    "stage": "Stage 4｜動作表達、捲舌母音與雙母音滑音",
    "priority": false,
    "title": "小隊長 R 控捲舌音（ar / er / ir / or / ur）",
    "subtitle": "母音後面跟了 r 小隊長，舌頭就要帥氣捲起來：star, bird, fork, turtle",
    "kidIntro": "er、ir、ur 三個長得不一樣，但告訴你一個大祕密——它們三個唸起來聲音一模一樣喔！",
    "compareWords": [
      "star",
      "bird",
      "fork",
      "turn"
    ],
    "kidTips": [
      {
        "icon": "🏴‍☠️",
        "title": "大嘴捲舌 ar 與圓嘴捲舌 or",
        "desc": "ar 先張大嘴再捲舌，像海盜喊「Arrr！」（star, car）；or 則是嘴巴嘟圓再捲舌（fork, corn）！",
        "demoWords": [
          "star",
          "car",
          "fork"
        ]
      },
      {
        "icon": "🐦",
        "title": "三胞胎同音：er ＝ ir ＝ ur！",
        "desc": "不管是 her（er）、bird（ir）還是 turn（ur），全部都是嘴巴放鬆微開、把舌頭輕輕捲起來唸「ㄦ」！",
        "demoWords": [
          "bird",
          "girl",
          "turn"
        ]
      }
    ],
    "parentTip": "告訴孩子 er / ir / ur 發音完全相同，聽力時完全不用糾結聽起來哪裡不同，拼字時再看字形記憶即可！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・3–4 字母基礎捲舌音詞",
        "words": [
          {
            "word": "car",
            "chunks": [
              "c",
              "ar"
            ],
            "zh": "汽車",
            "example": "A red car."
          },
          {
            "word": "star",
            "chunks": [
              "s",
              "t",
              "ar"
            ],
            "zh": "星星",
            "example": "A bright star."
          },
          {
            "word": "park",
            "chunks": [
              "p",
              "ar",
              "k"
            ],
            "zh": "公園",
            "example": "Play in the park."
          },
          {
            "word": "dark",
            "chunks": [
              "d",
              "ar",
              "k"
            ],
            "zh": "黑暗的",
            "example": "It is dark."
          },
          {
            "word": "jar",
            "chunks": [
              "j",
              "ar"
            ],
            "zh": "玻璃罐",
            "example": "Open the jam jar."
          },
          {
            "word": "bird",
            "chunks": [
              "b",
              "ir",
              "d"
            ],
            "zh": "小鳥",
            "example": "A small bird."
          },
          {
            "word": "girl",
            "chunks": [
              "g",
              "ir",
              "l"
            ],
            "zh": "女孩",
            "example": "A happy girl."
          },
          {
            "word": "dirt",
            "chunks": [
              "d",
              "ir",
              "t"
            ],
            "zh": "泥土",
            "example": "Dig in the dirt."
          },
          {
            "word": "fork",
            "chunks": [
              "f",
              "or",
              "k"
            ],
            "zh": "叉子",
            "example": "Use a fork."
          },
          {
            "word": "corn",
            "chunks": [
              "c",
              "or",
              "n"
            ],
            "zh": "玉米",
            "example": "Sweet yellow corn."
          },
          {
            "word": "horn",
            "chunks": [
              "h",
              "or",
              "n"
            ],
            "zh": "喇叭／獸角",
            "example": "Beep the car horn."
          },
          {
            "word": "turn",
            "chunks": [
              "t",
              "ur",
              "n"
            ],
            "zh": "轉彎／輪流",
            "example": "Wait your turn."
          }
        ],
        "earPairs": [
          {
            "target": "star",
            "options": [
              "star",
              "car"
            ],
            "focusSound": "st + ar vs c + ar",
            "hint": "st 滑行開頭加上捲舌 ar：star（星星）"
          },
          {
            "target": "park",
            "options": [
              "park",
              "dark"
            ],
            "focusSound": "p vs d + ark",
            "hint": "雙唇輕彈 p 開頭：park（公園）"
          },
          {
            "target": "bird",
            "options": [
              "bird",
              "fork"
            ],
            "focusSound": "放鬆捲舌 ir vs 圓嘴捲舌 or",
            "hint": "b 開頭加上放鬆捲舌 ir：bird（小鳥）"
          },
          {
            "target": "corn",
            "options": [
              "corn",
              "horn"
            ],
            "focusSound": "c vs h + orn",
            "hint": "c 開頭加上圓嘴捲舌 or：corn（玉米）"
          },
          {
            "target": "turn",
            "options": [
              "turn",
              "jar"
            ],
            "focusSound": "放鬆捲舌 ur vs 大嘴 ar",
            "hint": "t 開頭加上放鬆捲舌 ur：turn（輪流）"
          },
          {
            "target": "girl",
            "options": [
              "girl",
              "dirt"
            ],
            "focusSound": "g vs d + ir",
            "hint": "g 開頭、尾巴舌尖頂上 l：girl（女孩）"
          }
        ],
        "speakItems": [
          {
            "text": "star",
            "zh": "星星（張大嘴捲舌 ar）",
            "focus": [
              "star"
            ]
          },
          {
            "text": "bird",
            "zh": "小鳥（放鬆捲舌 ir）",
            "focus": [
              "bird"
            ]
          },
          {
            "text": "a red car",
            "zh": "一輛紅汽車",
            "focus": [
              "car"
            ]
          },
          {
            "text": "I see a bright star.",
            "zh": "我看見一顆亮晶晶的星星。",
            "focus": [
              "star"
            ]
          },
          {
            "text": "Pass me a clean fork.",
            "zh": "遞給我一支乾淨的叉子。",
            "focus": [
              "fork"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・複合子音結合 R 控母音",
        "words": [
          {
            "word": "shark",
            "chunks": [
              "sh",
              "ar",
              "k"
            ],
            "zh": "鯊魚",
            "example": "A shark has sharp fins."
          },
          {
            "word": "sharp",
            "chunks": [
              "sh",
              "ar",
              "p"
            ],
            "zh": "鋒利的／尖的",
            "example": "Be careful, it is sharp."
          },
          {
            "word": "scarf",
            "chunks": [
              "s",
              "c",
              "ar",
              "f"
            ],
            "zh": "圍巾",
            "example": "Wear a warm neck scarf."
          },
          {
            "word": "farm",
            "chunks": [
              "f",
              "ar",
              "m"
            ],
            "zh": "農場",
            "example": "Cows live on the farm."
          },
          {
            "word": "first",
            "chunks": [
              "f",
              "ir",
              "s",
              "t"
            ],
            "zh": "第一／首先",
            "example": "Wash your hands first."
          },
          {
            "word": "shirt",
            "chunks": [
              "sh",
              "ir",
              "t"
            ],
            "zh": "襯衫／上衣",
            "example": "A clean white shirt."
          },
          {
            "word": "skirt",
            "chunks": [
              "s",
              "k",
              "ir",
              "t"
            ],
            "zh": "裙子",
            "example": "A blue pleated skirt."
          },
          {
            "word": "storm",
            "chunks": [
              "s",
              "t",
              "or",
              "m"
            ],
            "zh": "暴風雨",
            "example": "Stay safe in the storm."
          },
          {
            "word": "north",
            "chunks": [
              "n",
              "or",
              "th"
            ],
            "zh": "北方",
            "example": "Compasses point north."
          },
          {
            "word": "horse",
            "chunks": [
              "h",
              "or",
              "s",
              "e"
            ],
            "zh": "馬",
            "example": "A fast brown horse."
          },
          {
            "word": "nurse",
            "chunks": [
              "n",
              "ur",
              "s",
              "e"
            ],
            "zh": "護理師",
            "example": "The school nurse helped me."
          },
          {
            "word": "hurt",
            "chunks": [
              "h",
              "ur",
              "t"
            ],
            "zh": "受傷／疼痛",
            "example": "Did your knee get hurt?"
          }
        ],
        "earPairs": [
          {
            "target": "sharp",
            "options": [
              "sharp",
              "shark",
              "shirt"
            ],
            "focusSound": "sh + ar + p vs k",
            "hint": "sh 開頭大嘴捲舌 ar、尾巴雙唇 p：sharp（鋒利的）"
          },
          {
            "target": "shirt",
            "options": [
              "shirt",
              "skirt",
              "sharp"
            ],
            "focusSound": "sh + ir vs sk + ir",
            "hint": "長吹氣 sh 開頭加上捲舌 ir：shirt（襯衫）"
          },
          {
            "target": "storm",
            "options": [
              "storm",
              "north",
              "horse"
            ],
            "focusSound": "st + or + m",
            "hint": "st 開頭加上圓嘴捲舌 or：storm（暴風雨）"
          },
          {
            "target": "north",
            "options": [
              "north",
              "nurse",
              "horse"
            ],
            "focusSound": "n + or + 探頭 th",
            "hint": "圓嘴 or 加上咬舌 th 收尾：north（北方）"
          },
          {
            "target": "nurse",
            "options": [
              "nurse",
              "north",
              "first"
            ],
            "focusSound": "n + 捲舌 ur + s",
            "hint": "n 開頭加上放鬆捲舌 ur：nurse（護理師）"
          },
          {
            "target": "scarf",
            "options": [
              "scarf",
              "farm",
              "shark"
            ],
            "focusSound": "sc + ar + f",
            "hint": "sk 開頭、輕咬下唇 f 收尾：scarf（圍巾）"
          }
        ],
        "speakItems": [
          {
            "text": "shirt and skirt",
            "zh": "襯衫與裙子（sh vs sk 搭捲舌 ir）",
            "focus": [
              "shirt",
              "skirt"
            ]
          },
          {
            "text": "Wash your hands first.",
            "zh": "吃東西前請先洗手。",
            "focus": [
              "first"
            ]
          },
          {
            "text": "Put on your warm scarf.",
            "zh": "圍上你保暖的圍巾。",
            "focus": [
              "scarf"
            ]
          },
          {
            "text": "A brown horse runs on the farm.",
            "zh": "棕色駿馬在農場上奔跑。",
            "focus": [
              "horse",
              "farm"
            ]
          },
          {
            "text": "A compass needle points north.",
            "zh": "指南針的指針會指向北方。",
            "focus": [
              "north"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・雙音節自然科學與生活詞",
        "words": [
          {
            "word": "garden",
            "chunks": [
              "g",
              "ar",
              "d",
              "e",
              "n"
            ],
            "zh": "花園",
            "example": "Butterflies visited the sunny flower garden."
          },
          {
            "word": "market",
            "chunks": [
              "m",
              "ar",
              "k",
              "e",
              "t"
            ],
            "zh": "市場／市集",
            "example": "We bought fresh apples at the morning market."
          },
          {
            "word": "artist",
            "chunks": [
              "ar",
              "t",
              "i",
              "s",
              "t"
            ],
            "zh": "藝術家／畫家",
            "example": "The young artist painted a mountain landscape."
          },
          {
            "word": "earth",
            "chunks": [
              "ea",
              "r",
              "th"
            ],
            "zh": "地球",
            "example": "Planet Earth travels around the bright sun."
          },
          {
            "word": "turtle",
            "chunks": [
              "t",
              "ur",
              "t",
              "l",
              "e"
            ],
            "zh": "烏龜／海龜",
            "example": "A green sea turtle glided through clear water."
          },
          {
            "word": "purple",
            "chunks": [
              "p",
              "ur",
              "p",
              "l",
              "e"
            ],
            "zh": "紫色的",
            "example": "Mix red and blue paint to make purple."
          },
          {
            "word": "burger",
            "chunks": [
              "b",
              "ur",
              "g",
              "er"
            ],
            "zh": "漢堡",
            "example": "Dad grilled a juicy veggie burger for lunch."
          },
          {
            "word": "river",
            "chunks": [
              "r",
              "i",
              "v",
              "er"
            ],
            "zh": "河流",
            "example": "Clear mountain water flows down the river."
          },
          {
            "word": "corner",
            "chunks": [
              "c",
              "or",
              "n",
              "er"
            ],
            "zh": "角落／轉角",
            "example": "The bookshop stands on the street corner."
          },
          {
            "word": "forest",
            "chunks": [
              "f",
              "or",
              "e",
              "s",
              "t"
            ],
            "zh": "森林",
            "example": "Tall pine trees grow thick in the forest."
          },
          {
            "word": "lantern",
            "chunks": [
              "l",
              "a",
              "n",
              "t",
              "er",
              "n"
            ],
            "zh": "燈籠／提燈",
            "example": "A warm paper lantern glowed in the dark."
          },
          {
            "word": "harbor",
            "chunks": [
              "h",
              "ar",
              "b",
              "or"
            ],
            "zh": "港口",
            "example": "Fishing boats rested safely inside the harbor."
          }
        ],
        "earPairs": [
          {
            "target": "garden",
            "options": [
              "garden",
              "market",
              "harbor"
            ],
            "focusSound": "g + ar + den",
            "hint": "g 開頭加上大嘴捲舌 ar：garden（花園）"
          },
          {
            "target": "turtle",
            "options": [
              "turtle",
              "purple",
              "burger"
            ],
            "focusSound": "t + ur + tle",
            "hint": "t 開頭加上捲舌 ur：turtle（海龜）"
          },
          {
            "target": "earth",
            "options": [
              "earth",
              "artist",
              "forest"
            ],
            "focusSound": "捲舌 ear + 咬舌 th",
            "hint": "捲舌音開頭、探頭音 th 收尾：earth（地球）"
          },
          {
            "target": "corner",
            "options": [
              "corner",
              "forest",
              "harbor"
            ],
            "focusSound": "c + or + ner",
            "hint": "c 開頭前後兩個捲舌音：corner（轉角）"
          },
          {
            "target": "purple",
            "options": [
              "purple",
              "turtle",
              "lantern"
            ],
            "focusSound": "p + ur + ple",
            "hint": "雙唇 p 開頭加上捲舌 ur：purple（紫色的）"
          },
          {
            "target": "forest",
            "options": [
              "forest",
              "market",
              "river"
            ],
            "focusSound": "f + or + est",
            "hint": "f 開頭、尾巴清楚 st：forest（森林）"
          }
        ],
        "speakItems": [
          {
            "text": "earth, turtle, forest",
            "zh": "地球、海龜、森林（進階 R 控母音挑戰）",
            "focus": [
              "earth",
              "turtle",
              "forest"
            ]
          },
          {
            "text": "Planet Earth moves around the sun.",
            "zh": "地球繞著太陽公轉。",
            "focus": [
              "earth"
            ]
          },
          {
            "text": "A sea turtle swims in the ocean.",
            "zh": "海龜在海洋裡自在游泳。",
            "focus": [
              "turtle"
            ]
          },
          {
            "text": "We bought fresh fruit at the market.",
            "zh": "我們在市場買了新鮮水果。",
            "focus": [
              "market"
            ]
          },
          {
            "text": "Tall trees grow in the quiet forest.",
            "zh": "高大的樹木生長在寧靜的森林裡。",
            "focus": [
              "forest"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "car",
        "chunks": [
          "c",
          "ar"
        ],
        "zh": "汽車",
        "example": "A red car."
      },
      {
        "word": "star",
        "chunks": [
          "s",
          "t",
          "ar"
        ],
        "zh": "星星",
        "example": "A bright star."
      },
      {
        "word": "park",
        "chunks": [
          "p",
          "ar",
          "k"
        ],
        "zh": "公園",
        "example": "Play in the park."
      },
      {
        "word": "dark",
        "chunks": [
          "d",
          "ar",
          "k"
        ],
        "zh": "黑暗的",
        "example": "It is dark."
      },
      {
        "word": "jar",
        "chunks": [
          "j",
          "ar"
        ],
        "zh": "玻璃罐",
        "example": "Open the jam jar."
      },
      {
        "word": "bird",
        "chunks": [
          "b",
          "ir",
          "d"
        ],
        "zh": "小鳥",
        "example": "A small bird."
      },
      {
        "word": "girl",
        "chunks": [
          "g",
          "ir",
          "l"
        ],
        "zh": "女孩",
        "example": "A happy girl."
      },
      {
        "word": "dirt",
        "chunks": [
          "d",
          "ir",
          "t"
        ],
        "zh": "泥土",
        "example": "Dig in the dirt."
      },
      {
        "word": "fork",
        "chunks": [
          "f",
          "or",
          "k"
        ],
        "zh": "叉子",
        "example": "Use a fork."
      },
      {
        "word": "corn",
        "chunks": [
          "c",
          "or",
          "n"
        ],
        "zh": "玉米",
        "example": "Sweet yellow corn."
      },
      {
        "word": "horn",
        "chunks": [
          "h",
          "or",
          "n"
        ],
        "zh": "喇叭／獸角",
        "example": "Beep the car horn."
      },
      {
        "word": "turn",
        "chunks": [
          "t",
          "ur",
          "n"
        ],
        "zh": "轉彎／輪流",
        "example": "Wait your turn."
      }
    ]
  },
  {
    "id": "u12-diphthongs",
    "code": "Unit 12",
    "stage": "Stage 4｜動作表達、捲舌母音與雙母音滑音",
    "priority": false,
    "title": "雙母音滑音 oo / ou / oi / oy",
    "subtitle": "嘴巴會一邊唸一邊變換形狀的動態母音：moon, book, cloud, coin, kangaroo",
    "kidIntro": "這課的母音會「做體操」喔！唸一個音的時候，嘴巴會從大大的滑向圓圓的，或從圓圓的滑向微笑！",
    "compareWords": [
      "moon",
      "book",
      "cloud",
      "coin"
    ],
    "kidTips": [
      {
        "icon": "🌙",
        "title": "長短雙胞胎 oo：長音 moon vs 短音 book",
        "desc": "moon、food 嘴唇用力嘟圓拉長「嗚——」；book、look 嘴唇放鬆短短唸一聲「ㄨ」就收住！",
        "demoWords": [
          "moon",
          "food",
          "book"
        ]
      },
      {
        "icon": "😮",
        "title": "大嘴滑圓嘴 ou（像喊痛 Ouch！）",
        "desc": "嘴巴先張大「ㄚ」再馬上縮圓成「ㄨ」，連起來滑過去就是「ㄠ」（cloud, house）！",
        "demoWords": [
          "house",
          "cloud",
          "sound"
        ]
      },
      {
        "icon": "🪙",
        "title": "圓嘴滑微笑 oi / oy（coin, boy）",
        "desc": "嘴巴先嘟圓「ㄛ」再滑向兩邊微笑「ㄧ」——在字中間寫成 oi，在字尾就換 y 上場寫成 oy！",
        "demoWords": [
          "coin",
          "boy",
          "toy"
        ]
      }
    ],
    "parentTip": "帶孩子誇張放慢做一次嘴型體操：「ㄚ→ㄨ（ou）」與「ㄛ→ㄧ（oi）」，慢動作滑一次終身難忘！",
    "levels": {
      "lv1": {
        "badge": "Lv.1 入門・基礎長短 oo 與 oi / oy 短詞",
        "words": [
          {
            "word": "moon",
            "chunks": [
              "m",
              "oo",
              "n"
            ],
            "zh": "月亮（長 oo）",
            "example": "A round moon."
          },
          {
            "word": "food",
            "chunks": [
              "f",
              "oo",
              "d"
            ],
            "zh": "食物（長 oo）",
            "example": "Good hot food."
          },
          {
            "word": "zoo",
            "chunks": [
              "z",
              "oo"
            ],
            "zh": "動物園（長 oo）",
            "example": "Go to the zoo."
          },
          {
            "word": "pool",
            "chunks": [
              "p",
              "oo",
              "l"
            ],
            "zh": "游泳池（長 oo）",
            "example": "Swim in the pool."
          },
          {
            "word": "book",
            "chunks": [
              "b",
              "oo",
              "k"
            ],
            "zh": "書本（短 oo）",
            "example": "Read a book."
          },
          {
            "word": "wood",
            "chunks": [
              "w",
              "oo",
              "d"
            ],
            "zh": "木頭（短 oo）",
            "example": "Hard brown wood."
          },
          {
            "word": "foot",
            "chunks": [
              "f",
              "oo",
              "t"
            ],
            "zh": "單隻腳（短 oo）",
            "example": "Hop on one foot."
          },
          {
            "word": "look",
            "chunks": [
              "l",
              "oo",
              "k"
            ],
            "zh": "看（短 oo）",
            "example": "Look at me!"
          },
          {
            "word": "coin",
            "chunks": [
              "c",
              "oi",
              "n"
            ],
            "zh": "硬幣",
            "example": "One gold coin."
          },
          {
            "word": "soil",
            "chunks": [
              "s",
              "oi",
              "l"
            ],
            "zh": "土壤",
            "example": "Soft dark soil."
          },
          {
            "word": "boy",
            "chunks": [
              "b",
              "oy"
            ],
            "zh": "男孩",
            "example": "A kind boy."
          },
          {
            "word": "toy",
            "chunks": [
              "t",
              "oy"
            ],
            "zh": "玩具",
            "example": "Share my toy."
          }
        ],
        "earPairs": [
          {
            "target": "moon",
            "options": [
              "moon",
              "book"
            ],
            "focusSound": "拉長嘟嘴 oo vs 放鬆短 oo",
            "hint": "嘟圓拉長「嗚——」：moon（月亮）"
          },
          {
            "target": "book",
            "options": [
              "moon",
              "book"
            ],
            "focusSound": "拉長嘟嘴 oo vs 放鬆短 oo",
            "hint": "放鬆短短唸一聲：book（書本）"
          },
          {
            "target": "food",
            "options": [
              "food",
              "foot"
            ],
            "focusSound": "長 oo + d vs 短 oo + t",
            "hint": "拉長 oo 加上有聲 d 收尾：food（食物）"
          },
          {
            "target": "coin",
            "options": [
              "coin",
              "soil"
            ],
            "focusSound": "c vs s + 滑動 oi",
            "hint": "c 開頭加上圓嘴滑微笑 oi：coin（硬幣）"
          },
          {
            "target": "toy",
            "options": [
              "toy",
              "boy"
            ],
            "focusSound": "t vs b + 字尾 oy",
            "hint": "t 開頭加上 oy：toy（玩具）"
          },
          {
            "target": "pool",
            "options": [
              "pool",
              "wood"
            ],
            "focusSound": "長 oo vs 短 oo",
            "hint": "p 開頭拉長 oo 加上 l：pool（泳池）"
          }
        ],
        "speakItems": [
          {
            "text": "moon",
            "zh": "月亮（嘟圓拉長 oo）",
            "focus": [
              "moon"
            ]
          },
          {
            "text": "book",
            "zh": "書本（放鬆短促 oo）",
            "focus": [
              "book"
            ]
          },
          {
            "text": "one gold coin",
            "zh": "一枚金幣",
            "focus": [
              "coin"
            ]
          },
          {
            "text": "I read a good book.",
            "zh": "我看一本好書。",
            "focus": [
              "book"
            ]
          },
          {
            "text": "Look at the round moon.",
            "zh": "看看圓圓的月亮。",
            "focus": [
              "look",
              "moon"
            ]
          }
        ]
      },
      "lv2": {
        "badge": "Lv.2 基礎・生活常見 ou / oi 滑音詞",
        "words": [
          {
            "word": "house",
            "chunks": [
              "h",
              "ou",
              "s",
              "e"
            ],
            "zh": "房子",
            "example": "Our warm cozy house."
          },
          {
            "word": "cloud",
            "chunks": [
              "c",
              "l",
              "ou",
              "d"
            ],
            "zh": "雲朵",
            "example": "A big white cloud."
          },
          {
            "word": "mouse",
            "chunks": [
              "m",
              "ou",
              "s",
              "e"
            ],
            "zh": "小老鼠",
            "example": "A tiny gray mouse."
          },
          {
            "word": "sound",
            "chunks": [
              "s",
              "ou",
              "n",
              "d"
            ],
            "zh": "聲音",
            "example": "Hear that clear sound."
          },
          {
            "word": "mouth",
            "chunks": [
              "m",
              "ou",
              "th"
            ],
            "zh": "嘴巴",
            "example": "Open your mouth wide."
          },
          {
            "word": "round",
            "chunks": [
              "r",
              "ou",
              "n",
              "d"
            ],
            "zh": "圓形的",
            "example": "Earth is big and round."
          },
          {
            "word": "noise",
            "chunks": [
              "n",
              "oi",
              "s",
              "e"
            ],
            "zh": "聲響／噪音",
            "example": "What is that noise?"
          },
          {
            "word": "point",
            "chunks": [
              "p",
              "oi",
              "n",
              "t"
            ],
            "zh": "指向／分數",
            "example": "Point to the map."
          },
          {
            "word": "voice",
            "chunks": [
              "v",
              "oi",
              "c",
              "e"
            ],
            "zh": "嗓音／說話聲",
            "example": "Use a gentle voice."
          },
          {
            "word": "broom",
            "chunks": [
              "b",
              "r",
              "oo",
              "m"
            ],
            "zh": "掃把",
            "example": "Sweep with a broom."
          },
          {
            "word": "boots",
            "chunks": [
              "b",
              "oo",
              "t",
              "s"
            ],
            "zh": "雨靴／長靴",
            "example": "Wear dry rain boots."
          },
          {
            "word": "hood",
            "chunks": [
              "h",
              "oo",
              "d"
            ],
            "zh": "連帽外套帽兜",
            "example": "Pull up your coat hood."
          }
        ],
        "earPairs": [
          {
            "target": "house",
            "options": [
              "house",
              "mouse",
              "mouth"
            ],
            "focusSound": "h vs m + ouse",
            "hint": "輕吐氣 h 開頭加上滑音 ou：house（房子）"
          },
          {
            "target": "mouth",
            "options": [
              "mouth",
              "mouse",
              "sound"
            ],
            "focusSound": "字尾探頭 th vs s",
            "hint": "m 開頭、尾巴是咬舌吹氣 th：mouth（嘴巴）"
          },
          {
            "target": "cloud",
            "options": [
              "cloud",
              "sound",
              "round"
            ],
            "focusSound": "cl + ou + d",
            "hint": "cl 滑行開頭加上 ou：cloud（雲朵）"
          },
          {
            "target": "voice",
            "options": [
              "voice",
              "noise",
              "point"
            ],
            "focusSound": "v 咬唇震動 + oi",
            "hint": "上牙輕碰下唇震動 v 開頭：voice（嗓音）"
          },
          {
            "target": "point",
            "options": [
              "point",
              "noise",
              "voice"
            ],
            "focusSound": "p + oi + nt",
            "hint": "p 開頭、尾巴清楚 nt 收音：point（指向）"
          },
          {
            "target": "broom",
            "options": [
              "broom",
              "hood",
              "boots"
            ],
            "focusSound": "br + 長音 oo + m",
            "hint": "br 滑行開頭加上閉唇 m：broom（掃把）"
          }
        ],
        "speakItems": [
          {
            "text": "mouse and mouth",
            "zh": "老鼠與嘴巴（尾巴 s 對比咬舌 th）",
            "focus": [
              "mouse",
              "mouth"
            ]
          },
          {
            "text": "I see a big white cloud.",
            "zh": "我看見一朵大白雲。",
            "focus": [
              "cloud"
            ]
          },
          {
            "text": "Please use a soft indoor voice.",
            "zh": "在室內請用輕柔的聲音說話。",
            "focus": [
              "voice"
            ]
          },
          {
            "text": "Point to our house on the map.",
            "zh": "在地圖上指出我們的家。",
            "focus": [
              "point",
              "house"
            ]
          },
          {
            "text": "Put on your rain boots today.",
            "zh": "今天穿上你的防水雨靴。",
            "focus": [
              "boots"
            ]
          }
        ]
      },
      "lv3": {
        "badge": "Lv.3 進階・多音節與複合滑音活用詞",
        "words": [
          {
            "word": "balloon",
            "chunks": [
              "b",
              "a",
              "ll",
              "oo",
              "n"
            ],
            "zh": "氣球",
            "example": "A red balloon floated up toward the ceiling."
          },
          {
            "word": "cartoon",
            "chunks": [
              "c",
              "ar",
              "t",
              "oo",
              "n"
            ],
            "zh": "卡通動畫",
            "example": "We watched a funny Saturday morning cartoon."
          },
          {
            "word": "bedroom",
            "chunks": [
              "b",
              "e",
              "d",
              "r",
              "oo",
              "m"
            ],
            "zh": "臥室",
            "example": "Keep your bedroom floor neat and tidy."
          },
          {
            "word": "kangaroo",
            "chunks": [
              "k",
              "a",
              "ng",
              "g",
              "a",
              "r",
              "oo"
            ],
            "zh": "袋鼠",
            "example": "A kangaroo carries its baby inside a pouch."
          },
          {
            "word": "mountain",
            "chunks": [
              "m",
              "ou",
              "n",
              "t",
              "ai",
              "n"
            ],
            "zh": "高山",
            "example": "Snow covered the top of the high mountain."
          },
          {
            "word": "fountain",
            "chunks": [
              "f",
              "ou",
              "n",
              "t",
              "ai",
              "n"
            ],
            "zh": "噴泉",
            "example": "Cool water splashed in the park fountain."
          },
          {
            "word": "outside",
            "chunks": [
              "ou",
              "t",
              "s",
              "i",
              "d",
              "e"
            ],
            "zh": "在戶外",
            "example": "Let us go outside and breathe fresh air."
          },
          {
            "word": "ground",
            "chunks": [
              "g",
              "r",
              "ou",
              "n",
              "d"
            ],
            "zh": "地面",
            "example": "Autumn leaves covered the park ground."
          },
          {
            "word": "noisy",
            "chunks": [
              "n",
              "oi",
              "s",
              "y"
            ],
            "zh": "吵雜的",
            "example": "City streets can get noisy during rush hour."
          },
          {
            "word": "choice",
            "chunks": [
              "ch",
              "oi",
              "c",
              "e"
            ],
            "zh": "選擇",
            "example": "Reading every day is a smart choice."
          },
          {
            "word": "enjoy",
            "chunks": [
              "e",
              "n",
              "j",
              "oy"
            ],
            "zh": "享受／喜愛",
            "example": "Did you enjoy the science museum trip?"
          },
          {
            "word": "cowboy",
            "chunks": [
              "c",
              "ow",
              "b",
              "oy"
            ],
            "zh": "牛仔",
            "example": "The cowboy wore a wide brown hat."
          }
        ],
        "earPairs": [
          {
            "target": "balloon",
            "options": [
              "balloon",
              "cartoon",
              "bedroom"
            ],
            "focusSound": "ba + lloon 重音在後",
            "hint": "b 開頭、後面拉長長音 oon：balloon（氣球）"
          },
          {
            "target": "kangaroo",
            "options": [
              "kangaroo",
              "cartoon",
              "balloon"
            ],
            "focusSound": "三音節尾巴長 oo",
            "hint": "k 開頭、最後拉長 roo：kangaroo（袋鼠）"
          },
          {
            "target": "mountain",
            "options": [
              "mountain",
              "fountain",
              "outside"
            ],
            "focusSound": "m vs f + ountain",
            "hint": "閉唇 m 開頭加上滑音 ou：mountain（高山）"
          },
          {
            "target": "choice",
            "options": [
              "choice",
              "noisy",
              "enjoy"
            ],
            "focusSound": "噴氣 ch + oi + ce",
            "hint": "小火車短促噴氣 ch 開頭：choice（選擇）"
          },
          {
            "target": "outside",
            "options": [
              "outside",
              "ground",
              "cowboy"
            ],
            "focusSound": "out + side",
            "hint": "滑動音 ou 開頭接長音 side：outside（戶外）"
          },
          {
            "target": "enjoy",
            "options": [
              "enjoy",
              "cowboy",
              "noisy"
            ],
            "focusSound": "en + joy 字尾 oy",
            "hint": "微笑短 e 開頭、後面 joy：enjoy（喜愛）"
          }
        ],
        "speakItems": [
          {
            "text": "kangaroo, mountain, choice",
            "zh": "袋鼠、高山、選擇（多音節雙母音總驗收）",
            "focus": [
              "kangaroo",
              "mountain",
              "choice"
            ]
          },
          {
            "text": "Snow covers the tall mountain peak.",
            "zh": "白雪覆蓋著高高的山頂。",
            "focus": [
              "mountain"
            ]
          },
          {
            "text": "A kangaroo can jump super far.",
            "zh": "袋鼠可以跳得超級遠。",
            "focus": [
              "kangaroo"
            ]
          },
          {
            "text": "Let us play outside after homework.",
            "zh": "寫完功課後我們去戶外玩吧。",
            "focus": [
              "outside"
            ]
          },
          {
            "text": "Did you enjoy reading that story?",
            "zh": "你喜歡讀那篇故事嗎？",
            "focus": [
              "enjoy"
            ]
          }
        ]
      }
    },
    "words": [
      {
        "word": "moon",
        "chunks": [
          "m",
          "oo",
          "n"
        ],
        "zh": "月亮（長 oo）",
        "example": "A round moon."
      },
      {
        "word": "food",
        "chunks": [
          "f",
          "oo",
          "d"
        ],
        "zh": "食物（長 oo）",
        "example": "Good hot food."
      },
      {
        "word": "zoo",
        "chunks": [
          "z",
          "oo"
        ],
        "zh": "動物園（長 oo）",
        "example": "Go to the zoo."
      },
      {
        "word": "pool",
        "chunks": [
          "p",
          "oo",
          "l"
        ],
        "zh": "游泳池（長 oo）",
        "example": "Swim in the pool."
      },
      {
        "word": "book",
        "chunks": [
          "b",
          "oo",
          "k"
        ],
        "zh": "書本（短 oo）",
        "example": "Read a book."
      },
      {
        "word": "wood",
        "chunks": [
          "w",
          "oo",
          "d"
        ],
        "zh": "木頭（短 oo）",
        "example": "Hard brown wood."
      },
      {
        "word": "foot",
        "chunks": [
          "f",
          "oo",
          "t"
        ],
        "zh": "單隻腳（短 oo）",
        "example": "Hop on one foot."
      },
      {
        "word": "look",
        "chunks": [
          "l",
          "oo",
          "k"
        ],
        "zh": "看（短 oo）",
        "example": "Look at me!"
      },
      {
        "word": "coin",
        "chunks": [
          "c",
          "oi",
          "n"
        ],
        "zh": "硬幣",
        "example": "One gold coin."
      },
      {
        "word": "soil",
        "chunks": [
          "s",
          "oi",
          "l"
        ],
        "zh": "土壤",
        "example": "Soft dark soil."
      },
      {
        "word": "boy",
        "chunks": [
          "b",
          "oy"
        ],
        "zh": "男孩",
        "example": "A kind boy."
      },
      {
        "word": "toy",
        "chunks": [
          "t",
          "oy"
        ],
        "zh": "玩具",
        "example": "Share my toy."
      }
    ]
  }
];

export function getUnitById(id) {
  return UNITS.find((u) => u.id === id) || UNITS[0];
}

export function getUnitLevelPack(unit, level = 'lv1') {
  if (!unit) return { badge: '', words: [], earPairs: [], speakItems: [] };
  const safeLvl = ['lv1', 'lv2', 'lv3'].includes(level) ? level : 'lv1';
  return unit.levels?.[safeLvl] || unit.levels?.lv1 || { badge: '', words: unit.words || [], earPairs: [], speakItems: [] };
}

export function getUnitWords(unit, level = 'lv1') {
  return getUnitLevelPack(unit, level).words || [];
}

export function getUnitEarPairs(unit, level = 'lv1') {
  return getUnitLevelPack(unit, level).earPairs || [];
}

export function getUnitSpeakItems(unit, level = 'lv1') {
  return getUnitLevelPack(unit, level).speakItems || [];
}

export function getAllUnitBuiltInWords(unit) {
  if (!unit?.levels) return (unit?.words || []).map((w) => w.word.toLowerCase());
  const out = new Set();
  for (const lvl of ['lv1', 'lv2', 'lv3']) {
    for (const item of unit.levels[lvl]?.words || []) {
      out.add(item.word.toLowerCase());
    }
  }
  return Array.from(out);
}

export function buildUnitWordMap(kids = null) {
  const map = {};
  for (const unit of UNITS) {
    for (const lvl of ['lv1', 'lv2', 'lv3']) {
      for (const item of unit.levels?.[lvl]?.words || []) {
        map[item.word.toLowerCase()] = item;
      }
    }
  }
  if (kids && typeof kids === 'object') {
    for (const kid of Object.values(kids)) {
      const batchesMap = kid?.aiWordBatches || {};
      for (const batchList of Object.values(batchesMap)) {
        for (const batch of batchList || []) {
          for (const item of batch?.words || []) {
            if (item?.word) map[item.word.toLowerCase()] = item;
          }
        }
      }
    }
  }
  return map;
}
