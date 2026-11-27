// =========================================================
// Everyday English Studio V3 — 12 Progressive Units (Lv.1 / Lv.2 / Lv.3)
// Lv.1 Entry: Single Words -> 2-3 Word Chunks -> 3-5 Word Sight Sentences
// Lv.2 Foundation: 5-7 Word Everyday Sentences
// Lv.3 Advanced: 7-11 Word Natural Sentences & Minimal-Pair Contrasts
// =========================================================

export const DIFFICULTY_LEVELS = [
  { id: 'lv1', short: 'Lv.1 入門', label: 'Lv.1 入門起步', desc: '單字、2–3 字短詞組與 4–6 字超簡單句' },
  { id: 'lv2', short: 'Lv.2 基礎', label: 'Lv.2 日常短句', desc: '5–8 字實用生活句與基礎短文' },
  { id: 'lv3', short: 'Lv.3 進階', label: 'Lv.3 豐富表達', desc: '8–13 字完整對話與科普閱讀' }
];

export const UNITS = [
  // ================= STAGE 1 =================
  {
    id: 'u01-ae',
    code: 'Unit 01',
    stage: 'Stage 1｜核心發音與易混母音',
    priority: true,
    title: '短母音 a 與 e 精準辨音',
    subtitle: '徹底區分 pan/pen、bad/bed、bat/bet、pat/pet 等易混淆短母音',
    mouthCue: '紅色「a」張大嘴、下巴明顯往下（pan, bat）；藍色「e」嘴角微拉微笑、半開短音（pen, bed）。',
    parentTip: '陪練時可以輪流遮住下半張臉唸 pan 與 pen，再露出嘴型比對，讓孩子用耳朵與視覺同時記住差異。',
    words: [
      { word: 'pan', chunks: ['p', 'a', 'n'], zh: '平底鍋', easyExample: 'A hot pan.', example: 'Put the egg in the hot pan.' },
      { word: 'pen', chunks: ['p', 'e', 'n'], zh: '原子筆', easyExample: 'My red pen.', example: 'Pass me the red pen, please.' },
      { word: 'bad', chunks: ['b', 'a', 'd'], zh: '壞的／不舒服的', easyExample: 'It is not bad.', example: 'That old milk has a bad smell.' },
      { word: 'bed', chunks: ['b', 'e', 'd'], zh: '床', easyExample: 'Sit on the bed.', example: 'Put your school bag near the bed.' },
      { word: 'bat', chunks: ['b', 'a', 't'], zh: '蝙蝠／球棒', easyExample: 'I see a bat.', example: 'A bat sleeps upside down.' },
      { word: 'bet', chunks: ['b', 'e', 't'], zh: '打賭／猜測', easyExample: 'Yes, I bet!', example: 'I bet it will rain today.' },
      { word: 'pat', chunks: ['p', 'a', 't'], zh: '輕拍', easyExample: 'Pat the dog.', example: 'You can pat the dog gently.' },
      { word: 'pet', chunks: ['p', 'e', 't'], zh: '寵物', easyExample: 'My cute pet cat.', example: 'Our cat is a very calm pet.' },
      { word: 'man', chunks: ['m', 'a', 'n'], zh: '男人（單數）', easyExample: 'A tall man.', example: 'That tall man is my uncle.' },
      { word: 'men', chunks: ['m', 'e', 'n'], zh: '男人們（複數）', easyExample: 'I see two men.', example: 'Two men are fixing the bike.' },
      { word: 'bag', chunks: ['b', 'a', 'g'], zh: '袋子／書包', easyExample: 'In my red bag.', example: 'Check your bag before school.' },
      { word: 'red', chunks: ['r', 'e', 'd'], zh: '紅色的', easyExample: 'It is red.', example: 'I need a red pen for art class.' }
    ],
    earPairs: [
      { target: 'pan', options: ['pan', 'pen'], focusSound: 'a vs e', hint: '大嘴下巴往下的短 a：pan（平底鍋）' },
      { target: 'pen', options: ['pan', 'pen'], focusSound: 'a vs e', hint: '嘴角微笑短短的 e：pen（原子筆）' },
      { target: 'bed', options: ['bad', 'bed'], focusSound: 'a vs e', hint: '微笑短音 e：bed（床）' },
      { target: 'bad', options: ['bad', 'bed'], focusSound: 'a vs e', hint: '張大嘴的短 a：bad（壞的）' },
      { target: 'bat', options: ['bat', 'bet'], focusSound: 'a vs e', hint: '張大嘴的短 a：bat（蝙蝠）' },
      { target: 'pet', options: ['pat', 'pet'], focusSound: 'a vs e', hint: '微笑短音 e：pet（寵物）' },
      { target: 'men', options: ['man', 'men'], focusSound: 'a vs e', hint: '微笑短音 e：men（男人們）' },
      { target: 'bag', options: ['bag', 'bed', 'bat'], focusSound: 'a vs e', hint: '大嘴 a 且尾音是 g：bag' }
    ],
    speakItemsLv1: [
      { text: 'pan', zh: '平底鍋（張大嘴唸短 a）', focus: ['pan'] },
      { text: 'pen', zh: '原子筆（嘴角微笑唸短 e）', focus: ['pen'] },
      { text: 'a red pen', zh: '一支紅筆', focus: ['red', 'pen'] },
      { text: 'It is my bag.', zh: '這是我的書包。', focus: ['bag'] },
      { text: 'My pet is on the bed.', zh: '我的寵物在床上。', focus: ['pet', 'bed'] }
    ],
    speakItemsLv2: [
      { text: 'pan and pen', zh: '平底鍋與原子筆（a 與 e 對比）', focus: ['pan', 'pen'] },
      { text: 'I have a red pen.', zh: '我有一支紅筆。', focus: ['red', 'pen'] },
      { text: 'My bag is on the bed.', zh: '我的書包在床上。', focus: ['bag', 'bed'] },
      { text: 'The pan is very hot.', zh: '這個平底鍋很燙。', focus: ['pan'] },
      { text: 'I can pat my pet cat.', zh: '我可以輕拍我的寵物貓。', focus: ['pat', 'pet'] }
    ],
    speakItems: [
      { text: 'pan, pen', zh: '平底鍋、原子筆（對比大嘴 a 與微笑 e）', focus: ['pan', 'pen'] },
      { text: 'bad, bed', zh: '壞的、床（對比大嘴 a 與微笑 e）', focus: ['bad', 'bed'] },
      { text: 'Pass me the red pen, please.', zh: '請把那支紅筆遞給我。', focus: ['red', 'pen'] },
      { text: 'Put your bag next to the bed.', zh: '把你的書包放在床旁邊。', focus: ['bag', 'bed'] },
      { text: 'Do not touch the hot pan.', zh: '不要碰到那個燙平底鍋。', focus: ['pan'] },
      { text: 'I can pat my pet cat.', zh: '我可以輕拍我的寵物貓。', focus: ['pat', 'pet'] }
    ]
  },
  {
    id: 'u02-digraphs',
    code: 'Unit 02',
    stage: 'Stage 1｜核心發音與易混母音',
    priority: true,
    title: '特殊複合子音 sh / ch / th',
    subtitle: '掌握兩字母合成單一新音：ship, chip, thin, path, this, that',
    mouthCue: 'sh 雙唇微嘟連續吹氣；ch 短促噴氣；th 舌尖輕伸上下齒間吹氣（切忌唸成 s 或 z）。',
    parentTip: '練習 th（thin, path, this, that）時，提醒孩子用鏡子確認舌尖有輕輕探出來，這是克服台式發音最有效的方法。',
    words: [
      { word: 'ship', chunks: ['sh', 'i', 'p'], zh: '大船', easyExample: 'A big ship.', example: 'That big ship carries cars across the sea.' },
      { word: 'shop', chunks: ['sh', 'o', 'p'], zh: '商店', easyExample: 'Go to the shop.', example: 'We bought fresh bread at the shop.' },
      { word: 'fish', chunks: ['f', 'i', 'sh'], zh: '魚', easyExample: 'I see a fish.', example: 'Some deep-sea fish can glow in the dark.' },
      { word: 'dish', chunks: ['d', 'i', 'sh'], zh: '盤子／一道菜', easyExample: 'A clean dish.', example: 'Please put your dish in the sink.' },
      { word: 'shell', chunks: ['sh', 'e', 'll'], zh: '貝殼', easyExample: 'A pink shell.', example: 'I found a smooth white shell on the beach.' },
      { word: 'chip', chunks: ['ch', 'i', 'p'], zh: '洋芋片／晶片', easyExample: 'One potato chip.', example: 'Would you like a potato chip?' },
      { word: 'chat', chunks: ['ch', 'a', 't'], zh: '聊天', easyExample: 'We can chat.', example: 'Let us chat after dinner.' },
      { word: 'chest', chunks: ['ch', 'e', 's', 't'], zh: '胸口／大箱子', easyExample: 'A big chest.', example: 'He put the heavy box on the wooden chest.' },
      { word: 'thin', chunks: ['th', 'i', 'n'], zh: '薄的／細瘦的', easyExample: 'It is very thin.', example: 'Please cut a thin slice of apple.' },
      { word: 'path', chunks: ['p', 'a', 'th'], zh: '小徑／步道', easyExample: 'On the path.', example: 'Stay on the main park path.' },
      { word: 'math', chunks: ['m', 'a', 'th'], zh: '數學', easyExample: 'I like math.', example: 'We solved three math puzzles today.' },
      { word: 'this', chunks: ['th', 'i', 's'], zh: '這個', easyExample: 'Look at this.', example: 'This book is about ocean animals.' },
      { word: 'that', chunks: ['th', 'a', 't'], zh: '那個', easyExample: 'What is that?', example: 'Look at that tall ship out at sea.' }
    ],
    earPairs: [
      { target: 'ship', options: ['ship', 'chip', 'thin'], focusSound: 'sh / ch / th', hint: '連續「噓—」吹氣開頭是 sh：ship' },
      { target: 'chip', options: ['ship', 'chip', 'shop'], focusSound: 'sh / ch / th', hint: '短促噴氣開頭是 ch：chip' },
      { target: 'thin', options: ['thin', 'chin', 'ship'], focusSound: 'sh / ch / th', hint: '舌尖輕咬吹氣開頭是 th：thin' },
      { target: 'fish', options: ['fish', 'dish', 'chip'], focusSound: 'sh / ch / th', hint: 'f 開頭、sh 結尾：fish' },
      { target: 'path', options: ['path', 'math', 'pan'], focusSound: 'sh / ch / th', hint: 'p 開頭、th 咬舌結尾：path' },
      { target: 'that', options: ['that', 'chat', 'bat'], focusSound: 'sh / ch / th', hint: '有聲 th 開頭、短 a 中間：that' },
      { target: 'shell', options: ['shell', 'chest', 'shop'], focusSound: 'sh / ch / th', hint: 'sh 開頭加上微笑短 e：shell' }
    ],
    speakItemsLv1: [
      { text: 'ship', zh: '大船（sh 連續吹氣）', focus: ['ship'] },
      { text: 'thin', zh: '薄的（th 舌尖輕伸吹氣）', focus: ['thin'] },
      { text: 'a big fish', zh: '一條大魚', focus: ['fish'] },
      { text: 'Look at that ship.', zh: '看那艘大船。', focus: ['that', 'ship'] },
      { text: 'This shell is thin.', zh: '這個貝殼很薄。', focus: ['this', 'shell', 'thin'] }
    ],
    speakItemsLv2: [
      { text: 'ship and chip', zh: '大船與洋芋片（sh / ch 對比）', focus: ['ship', 'chip'] },
      { text: 'I see a big fish.', zh: '我看見一條大魚。', focus: ['fish'] },
      { text: 'Put the dish in the sink.', zh: '把盤子放進水槽。', focus: ['dish'] },
      { text: 'Walk on this park path.', zh: '走在這條公園步道上。', focus: ['this', 'path'] },
      { text: 'We can chat at the shop.', zh: '我們可以在店裡聊天。', focus: ['chat', 'shop'] }
    ],
    speakItems: [
      { text: 'ship, chip, thin', zh: '大船、洋芋片、薄的（一次對比 sh / ch / th）', focus: ['ship', 'chip', 'thin'] },
      { text: 'Look at that big ship on the sea.', zh: '看海面上那艘大船。', focus: ['that', 'ship'] },
      { text: 'Please wash this dish after lunch.', zh: '午餐後請洗這個盤子。', focus: ['this', 'dish'] },
      { text: 'Walk along this thin park path.', zh: '沿著這條窄公園步道走。', focus: ['this', 'thin', 'path'] },
      { text: 'We can chat at the book shop.', zh: '我們可以在書店聊聊天。', focus: ['chat', 'shop'] },
      { text: 'This math problem is not hard.', zh: '這題數學不會太難。', focus: ['this', 'math'] }
    ]
  },
  {
    id: 'u03-iou',
    code: 'Unit 03',
    stage: 'Stage 1｜核心發音與易混母音',
    priority: false,
    title: '短母音 i / o / u 與日常名詞',
    subtitle: '分清短音 i、圓嘴 o 與短促 u：big, box, hot, sun, cup, run',
    mouthCue: '短 i 嘴唇放鬆（big）；短 o 圓口往下（box, hot）；短 u 輕短收腹（cup, sun）。',
    parentTip: '把家裡桌上的東西（cup, box, pin）拿出來用英文指認，並刻意比較 hot / hat / hut 三個母音的差別。',
    words: [
      { word: 'big', chunks: ['b', 'i', 'g'], zh: '大的', easyExample: 'A big dog.', example: 'The sun is a very big star.' },
      { word: 'sit', chunks: ['s', 'i', 't'], zh: '坐下', easyExample: 'Sit by me.', example: 'Come sit at the dinner table.' },
      { word: 'pin', chunks: ['p', 'i', 'n'], zh: '大頭針／別針', easyExample: 'A small pin.', example: 'Use a pin to hold the map.' },
      { word: 'pig', chunks: ['p', 'i', 'g'], zh: '豬', easyExample: 'A pink pig.', example: 'A pig has a strong sense of smell.' },
      { word: 'box', chunks: ['b', 'o', 'x'], zh: '箱子／盒子', easyExample: 'In the box.', example: 'Keep your lego pieces in this box.' },
      { word: 'hot', chunks: ['h', 'o', 't'], zh: '熱的／燙的', easyExample: 'It is hot!', example: 'Be careful, the soup is hot.' },
      { word: 'dog', chunks: ['d', 'o', 'g'], zh: '狗', easyExample: 'My big dog.', example: 'The dog waits by the front door.' },
      { word: 'top', chunks: ['t', 'o', 'p'], zh: '頂部／上方', easyExample: 'On the top.', example: 'Put the lid on top of the jar.' },
      { word: 'sun', chunks: ['s', 'u', 'n'], zh: '太陽', easyExample: 'The hot sun.', example: 'The sun gives Earth light and heat.' },
      { word: 'cup', chunks: ['c', 'u', 'p'], zh: '杯子', easyExample: 'My red cup.', example: 'May I have a cup of warm water?' },
      { word: 'bug', chunks: ['b', 'u', 'g'], zh: '小昆蟲', easyExample: 'A tiny bug.', example: 'Look at that tiny green bug on the leaf.' },
      { word: 'run', chunks: ['r', 'u', 'n'], zh: '跑步', easyExample: 'I can run.', example: 'Let us run in the park after school.' }
    ],
    earPairs: [
      { target: 'big', options: ['big', 'bug', 'bag'], focusSound: 'i / u / a', hint: '中間是短促放鬆的 i：big' },
      { target: 'bug', options: ['big', 'bug', 'bag'], focusSound: 'i / u / a', hint: '中間是短短的 uh 音 u：bug' },
      { target: 'hot', options: ['hot', 'hat', 'hit'], focusSound: 'o / a / i', hint: '中間圓嘴打開的 o：hot' },
      { target: 'cup', options: ['cup', 'cap', 'cop'], focusSound: 'u / a / o', hint: '中間短促 u：cup（杯子）' },
      { target: 'pin', options: ['pin', 'pen', 'pan'], focusSound: 'i / e / a', hint: '比 e 更窄更短的 i：pin' },
      { target: 'box', options: ['box', 'bug', 'big'], focusSound: 'o / u / i', hint: '中間圓嘴 o，尾音 x：box' }
    ],
    speakItemsLv1: [
      { text: 'big', zh: '大的（短促 i）', focus: ['big'] },
      { text: 'cup', zh: '杯子（輕短 u）', focus: ['cup'] },
      { text: 'a hot cup', zh: '一個熱杯子', focus: ['hot', 'cup'] },
      { text: 'The dog can run.', zh: '小狗會跑步。', focus: ['dog', 'run'] },
      { text: 'A bug is on the box.', zh: '小蟲在箱子上。', focus: ['bug', 'box'] }
    ],
    speakItemsLv2: [
      { text: 'big and bug', zh: '大的與昆蟲（i 與 u 對比）', focus: ['big', 'bug'] },
      { text: 'The soup is very hot.', zh: '這碗湯很燙。', focus: ['hot'] },
      { text: 'Put it in the big box.', zh: '把它放進大箱子裡。', focus: ['big', 'box'] },
      { text: 'I have a cup of milk.', zh: '我有一杯牛奶。', focus: ['cup'] },
      { text: 'My dog likes to run.', zh: '我的狗喜歡跑步。', focus: ['dog', 'run'] }
    ],
    speakItems: [
      { text: 'big, bag, bug', zh: '大的、袋子、昆蟲（三母音對比）', focus: ['big', 'bug'] },
      { text: 'May I have a cup of water?', zh: '我可以要一杯水嗎？', focus: ['cup'] },
      { text: 'Be careful, the bowl is very hot.', zh: '小心，這個碗很燙。', focus: ['hot'] },
      { text: 'Put the heavy box on the floor.', zh: '把這個重箱子放在地板上。', focus: ['box'] },
      { text: 'The sun is very bright today.', zh: '今天的太陽非常明亮。', focus: ['sun'] }
    ]
  },

  // ================= STAGE 2 =================
  {
    id: 'u04-whckng',
    code: 'Unit 04',
    stage: 'Stage 2｜複合子音、子音群與基礎句構',
    priority: false,
    title: '複合子音進階 wh / ck / ng',
    subtitle: '精熟字首 wh、字尾短促 ck 與鼻音收尾 ng',
    mouthCue: 'ck 合體只發一個乾脆 /k/（duck, clock）；ng 舌根頂上帶出鼻音（king, wing），不是唸 n+g。',
    parentTip: '唸 king、ring、sing 時可以輕輕摸著鼻翼感受震動，幫孩子分辨 n 與 ng 的收尾位置。',
    words: [
      { word: 'whale', chunks: ['wh', 'a', 'l', 'e'], zh: '鯨魚', easyExample: 'A big whale.', example: 'A blue whale is the largest animal on Earth.' },
      { word: 'white', chunks: ['wh', 'i', 't', 'e'], zh: '白色的', easyExample: 'A white cat.', example: 'Polar bears have thick white fur.' },
      { word: 'wheel', chunks: ['wh', 'ee', 'l'], zh: '輪子', easyExample: 'A round wheel.', example: 'My bicycle wheel needs more air.' },
      { word: 'duck', chunks: ['d', 'u', 'ck'], zh: '鴨子', easyExample: 'I see a duck.', example: 'A duck has waterproof feathers.' },
      { word: 'black', chunks: ['b', 'l', 'a', 'ck'], zh: '黑色的', easyExample: 'A black bag.', example: 'Wear your black shoes today.' },
      { word: 'clock', chunks: ['c', 'l', 'o', 'ck'], zh: '時鐘', easyExample: 'Look at the clock.', example: 'Check the clock before we leave.' },
      { word: 'rock', chunks: ['r', 'o', 'ck'], zh: '岩石／石頭', easyExample: 'On a big rock.', example: 'This volcanic rock feels very rough.' },
      { word: 'neck', chunks: ['n', 'e', 'ck'], zh: '脖子', easyExample: 'A long neck.', example: 'A giraffe has a very long neck.' },
      { word: 'king', chunks: ['k', 'i', 'ng'], zh: '國王', easyExample: 'He is the king.', example: 'The lion is called the king of the savanna.' },
      { word: 'ring', chunks: ['r', 'i', 'ng'], zh: '戒指／響鈴', easyExample: 'A gold ring.', example: 'The school bell will ring soon.' },
      { word: 'wing', chunks: ['w', 'i', 'ng'], zh: '翅膀', easyExample: 'A white wing.', example: 'An owl spreads its silent wing.' },
      { word: 'sing', chunks: ['s', 'i', 'ng'], zh: '唱歌', easyExample: 'I can sing.', example: 'Whales can sing deep under the ocean.' }
    ],
    earPairs: [
      { target: 'duck', options: ['duck', 'rock', 'neck'], focusSound: 'ck', hint: 'd 開頭、短 u、ck 結尾：duck' },
      { target: 'neck', options: ['neck', 'black', 'rock'], focusSound: 'e + ck', hint: '微笑短 e 加上 ck：neck' },
      { target: 'wing', options: ['wing', 'ring', 'king'], focusSound: 'ng', hint: '圓唇 w 開頭、鼻音 ng 結尾：wing' },
      { target: 'clock', options: ['clock', 'black', 'rock'], focusSound: 'ck', hint: 'c+l 滑行開頭、短 o：clock' },
      { target: 'whale', options: ['whale', 'wheel', 'white'], focusSound: 'wh', hint: 'wh 加上長音 A：whale（鯨魚）' },
      { target: 'sing', options: ['sing', 'ring', 'king'], focusSound: 'ng', hint: 's 開頭、鼻音 ng 結尾：sing' }
    ],
    speakItemsLv1: [
      { text: 'duck', zh: '鴨子（俐落 ck 結尾）', focus: ['duck'] },
      { text: 'sing', zh: '唱歌（鼻音 ng 結尾）', focus: ['sing'] },
      { text: 'a white duck', zh: '一隻白鴨子', focus: ['white', 'duck'] },
      { text: 'I sit on a rock.', zh: '我坐在石頭上。', focus: ['rock'] },
      { text: 'The whale can sing.', zh: '鯨魚會唱歌。', focus: ['whale', 'sing'] }
    ],
    speakItemsLv2: [
      { text: 'duck and rock', zh: '鴨子與石頭（ck 收尾）', focus: ['duck', 'rock'] },
      { text: 'Look at the wall clock.', zh: '看牆上的時鐘。', focus: ['clock'] },
      { text: 'A white duck is on the pond.', zh: '白鴨子在池塘裡。', focus: ['white', 'duck'] },
      { text: 'I see a black rock.', zh: '我看見一顆黑石頭。', focus: ['black', 'rock'] },
      { text: 'That bird has a big wing.', zh: '那隻鳥有大翅膀。', focus: ['wing'] }
    ],
    speakItems: [
      { text: 'duck, rock, clock', zh: '鴨子、石頭、時鐘（俐落 ck 收尾）', focus: ['duck', 'rock', 'clock'] },
      { text: 'Check the clock on the wall.', zh: '看看牆上的時鐘。', focus: ['clock'] },
      { text: 'A blue whale can sing under water.', zh: '藍鯨可以在水下唱歌。', focus: ['whale', 'sing'] },
      { text: 'Put on your black jacket.', zh: '穿上你的黑色外套。', focus: ['black'] },
      { text: 'Look at the white wing of that bird.', zh: '看那隻鳥白色的翅膀。', focus: ['white', 'wing'] }
    ]
  },
  {
    id: 'u05-articles',
    code: 'Unit 05',
    stage: 'Stage 2｜複合子音、子音群與基礎句構',
    priority: false,
    title: '冠詞 a / an 與單複數日常應用',
    subtitle: '自然說出 an apple, an egg, two boxes, three dishes',
    mouthCue: '母音音素開頭的單數名詞前加 an（連讀更順口，如 an_egg）；複數記得唸出字尾 -s 或 -es。',
    parentTip: '不要死背規則，直接陪孩子連音唸 an apple、an egg、an owl，感受多了 n 念起來不會卡住。',
    words: [
      { word: 'apple', chunks: ['a', 'pp', 'l', 'e'], zh: '蘋果', easyExample: 'Eat an apple.', example: 'I eat an apple after lunch.' },
      { word: 'egg', chunks: ['e', 'g', 'g'], zh: '蛋', easyExample: 'It is an egg.', example: 'A dinosaur hatched from an egg.' },
      { word: 'owl', chunks: ['ow', 'l'], zh: '貓頭鷹', easyExample: 'I see an owl.', example: 'An owl can turn its head very far.' },
      { word: 'ant', chunks: ['a', 'n', 't'], zh: '螞蟻', easyExample: 'A tiny ant.', example: 'An ant can lift ten times its own weight.' },
      { word: 'orange', chunks: ['o', 'r', 'a', 'n', 'g', 'e'], zh: '柳橙', easyExample: 'Have an orange.', example: 'Would you like an orange or a banana?' },
      { word: 'nest', chunks: ['n', 'e', 's', 't'], zh: '巢／窩', easyExample: 'In the nest.', example: 'There are three eggs in the nest.' },
      { word: 'glass', chunks: ['g', 'l', 'a', 'ss'], zh: '玻璃杯', easyExample: 'A clean glass.', example: 'Please bring a glass of cold milk.' },
      { word: 'boxes', chunks: ['b', 'o', 'x', 'e', 's'], zh: '箱子（複數）', easyExample: 'Two big boxes.', example: 'We packed two boxes of books.' },
      { word: 'dishes', chunks: ['d', 'i', 'sh', 'e', 's'], zh: '盤子（複數）', easyExample: 'Two white dishes.', example: 'Let us help wash the dishes.' },
      { word: 'pens', chunks: ['p', 'e', 'n', 's'], zh: '筆（複數）', easyExample: 'Three red pens.', example: 'I have three blue pens in my case.' }
    ],
    earPairs: [
      { target: 'egg', options: ['egg', 'ant', 'owl'], focusSound: 'a / e', hint: '微笑短 e 開頭：egg' },
      { target: 'ant', options: ['ant', 'egg', 'nest'], focusSound: 'a / e', hint: '大嘴短 a 開頭：ant' },
      { target: 'boxes', options: ['box', 'boxes'], focusSound: '複數 -es', hint: '結尾多了 /ɪz/ 的音節：boxes' },
      { target: 'dishes', options: ['dish', 'dishes'], focusSound: '複數 -es', hint: '結尾多了 /ɪz/ 的音節：dishes' },
      { target: 'pens', options: ['pen', 'pens', 'pan'], focusSound: '複數 -s', hint: '微笑短 e 且字尾有 /z/ 音：pens' }
    ],
    speakItemsLv1: [
      { text: 'an egg', zh: '一顆蛋（an 連讀）', focus: ['egg'] },
      { text: 'an apple', zh: '一顆蘋果', focus: ['apple'] },
      { text: 'two boxes', zh: '兩個箱子（唸出 -es）', focus: ['boxes'] },
      { text: 'I see an owl.', zh: '我看見一隻貓頭鷹。', focus: ['owl'] },
      { text: 'I have two red pens.', zh: '我有兩支紅筆。', focus: ['pens'] }
    ],
    speakItemsLv2: [
      { text: 'an apple and an egg', zh: '一顆蘋果和一顆蛋', focus: ['apple', 'egg'] },
      { text: 'An ant is on the leaf.', zh: '一隻螞蟻在葉子上。', focus: ['ant'] },
      { text: 'Two eggs are in the nest.', zh: '巢裡有兩顆蛋。', focus: ['egg', 'nest'] },
      { text: 'Wash these two dishes.', zh: '洗這兩個盤子。', focus: ['dishes'] },
      { text: 'I have three pens.', zh: '我有三支筆。', focus: ['pens'] }
    ],
    speakItems: [
      { text: 'an apple, an egg, an owl', zh: '一顆蘋果、一顆蛋、一隻貓頭鷹（連讀練習）', focus: ['apple', 'egg', 'owl'] },
      { text: 'I would like an apple and an egg.', zh: '我想要一顆蘋果和一顆蛋。', focus: ['apple', 'egg'] },
      { text: 'There are three eggs in the nest.', zh: '巢裡有三顆蛋。', focus: ['egg', 'nest'] },
      { text: 'Please wash these two dishes.', zh: '請洗這兩個盤子。', focus: ['dishes'] },
      { text: 'I have two boxes and four pens.', zh: '我有兩個箱子和四支筆。', focus: ['boxes', 'pens'] }
    ]
  },
  {
    id: 'u06-blends',
    code: 'Unit 06',
    stage: 'Stage 2｜複合子音、子音群與基礎句構',
    priority: false,
    title: '子音群流暢滑行 bl / cr / dr / st / sw',
    subtitle: '不亂加母音「ㄜ」，順暢唸出 frog, crab, drum, stop, swim, fast',
    mouthCue: '兩個子音連在一起要像溜滑梯一樣緊貼滑過：stop 是 s-top，不是「斯-托-普」。',
    parentTip: '如果孩子把 frog 唸成「福-肉-格」，請他先把 f 的氣音吹出來、直接無縫接 rog。',
    words: [
      { word: 'clap', chunks: ['c', 'l', 'a', 'p'], zh: '拍手', easyExample: 'Clap your hands.', example: 'Everyone began to clap after the show.' },
      { word: 'flag', chunks: ['f', 'l', 'a', 'g'], zh: '旗幟', easyExample: 'A red flag.', example: 'The flag moves in the strong wind.' },
      { word: 'frog', chunks: ['f', 'r', 'o', 'g'], zh: '青蛙', easyExample: 'A green frog.', example: 'A small frog can jump very far.' },
      { word: 'crab', chunks: ['c', 'r', 'a', 'b'], zh: '螃蟹', easyExample: 'A red crab.', example: 'A crab walks sideways on the sand.' },
      { word: 'drum', chunks: ['d', 'r', 'u', 'm'], zh: '鼓', easyExample: 'Hit the drum.', example: 'Keep the steady beat on the drum.' },
      { word: 'stop', chunks: ['s', 't', 'o', 'p'], zh: '停止', easyExample: 'Stop right here.', example: 'Always stop and look both ways.' },
      { word: 'step', chunks: ['s', 't', 'e', 'p'], zh: '台階／腳步', easyExample: 'One big step.', example: 'Watch your step on the wet stairs.' },
      { word: 'swim', chunks: ['s', 'w', 'i', 'm'], zh: '游泳', easyExample: 'I can swim.', example: 'Sea turtles can swim for thousands of miles.' },
      { word: 'fast', chunks: ['f', 'a', 's', 't'], zh: '快速的', easyExample: 'Run very fast.', example: 'That high-speed train is very fast.' },
      { word: 'desk', chunks: ['d', 'e', 's', 'k'], zh: '書桌', easyExample: 'On my desk.', example: 'Please keep your desk neat and tidy.' }
    ],
    earPairs: [
      { target: 'frog', options: ['frog', 'flag', 'crab'], focusSound: 'fr / fl', hint: 'f+r 捲舌滑行：frog' },
      { target: 'stop', options: ['stop', 'step', 'shop'], focusSound: 'st / sh', hint: 's+t 開頭加上圓嘴 o：stop' },
      { target: 'step', options: ['stop', 'step', 'swim'], focusSound: 'o / e', hint: 's+t 開頭加上微笑短 e：step' },
      { target: 'clap', options: ['clap', 'crab', 'flag'], focusSound: 'cl / cr', hint: 'c+l 滑行，尾音 p：clap' },
      { target: 'desk', options: ['desk', 'fast', 'drum'], focusSound: 'e + sk', hint: '微笑短 e 加上 sk 收尾：desk' }
    ],
    speakItemsLv1: [
      { text: 'frog', zh: '青蛙（fr 緊貼滑過）', focus: ['frog'] },
      { text: 'swim', zh: '游泳（sw 滑行開頭）', focus: ['swim'] },
      { text: 'a red crab', zh: '一隻紅螃蟹', focus: ['crab'] },
      { text: 'The frog can swim.', zh: '青蛙會游泳。', focus: ['frog', 'swim'] },
      { text: 'It is on my desk.', zh: '它在我的書桌上。', focus: ['desk'] }
    ],
    speakItemsLv2: [
      { text: 'stop and step', zh: '停止與腳步（st 子音群）', focus: ['stop', 'step'] },
      { text: 'A frog can swim fast.', zh: '青蛙可以游得很快。', focus: ['frog', 'swim', 'fast'] },
      { text: 'I see a crab on the sand.', zh: '我看見沙上有隻螃蟹。', focus: ['crab'] },
      { text: 'My book is on the desk.', zh: '我的書在書桌上。', focus: ['desk'] },
      { text: 'He can play the drum.', zh: '他會打鼓。', focus: ['drum'] }
    ],
    speakItems: [
      { text: 'stop, step, swim', zh: '停止、腳步、游泳（俐落 s 子音群）', focus: ['stop', 'step', 'swim'] },
      { text: 'Watch your step on the stairs.', zh: '走樓梯時小心腳步。', focus: ['step'] },
      { text: 'A small frog can jump very fast.', zh: '一隻小青蛙能跳得非常快。', focus: ['frog', 'fast'] },
      { text: 'Put your pencil back on the desk.', zh: '把鉛筆放回書桌上。', focus: ['desk'] },
      { text: 'Stop and look before you cross.', zh: '過馬路前先停下來看一看。', focus: ['stop'] }
    ]
  },

  // ================= STAGE 3 =================
  {
    id: 'u07-magice',
    code: 'Unit 07',
    stage: 'Stage 3｜長母音、句型與日常表達',
    priority: false,
    title: '長母音規則（Magic E：a_e / i_e / o_e / u_e）',
    subtitle: '字尾不發音的 e 改變母音：cap→cape, kit→kite, hop→hope, bone',
    mouthCue: '看到字尾不發音 e，前面的母音會拉長唸出字母本名：cake /eɪ/、bike /aɪ/、bone /oʊ/、cube /juː/。',
    parentTip: '用成對字對照最有感：cap（帽子）vs cape（披風）、bit（一點）vs bite（咬），讓孩子親眼看見 e 的力量。',
    words: [
      { word: 'cake', chunks: ['c', 'a', 'k', 'e'], zh: '蛋糕', easyExample: 'A sweet cake.', example: 'We shared a chocolate cake for his birthday.' },
      { word: 'cape', chunks: ['c', 'a', 'p', 'e'], zh: '披風／海角', easyExample: 'A red cape.', example: 'The superhero wears a dark blue cape.' },
      { word: 'lake', chunks: ['l', 'a', 'k', 'e'], zh: '湖泊', easyExample: 'By the lake.', example: 'The water in the mountain lake is clear.' },
      { word: 'bike', chunks: ['b', 'i', 'k', 'e'], zh: '腳踏車', easyExample: 'My blue bike.', example: 'I ride my bike in the park on Sundays.' },
      { word: 'kite', chunks: ['k', 'i', 't', 'e'], zh: '風箏', easyExample: 'Fly a kite.', example: 'It is windy enough to fly a kite.' },
      { word: 'time', chunks: ['t', 'i', 'm', 'e'], zh: '時間', easyExample: 'It is time!', example: 'What time do we leave for dinner?' },
      { word: 'bone', chunks: ['b', 'o', 'n', 'e'], zh: '骨頭', easyExample: 'A big bone.', example: 'Scientists found a giant dinosaur bone.' },
      { word: 'home', chunks: ['h', 'o', 'm', 'e'], zh: '家', easyExample: 'Let us go home.', example: 'Let us walk home together.' },
      { word: 'nose', chunks: ['n', 'o', 's', 'e'], zh: '鼻子', easyExample: 'Touch your nose.', example: 'A shark uses its nose to smell far away.' },
      { word: 'cube', chunks: ['c', 'u', 'b', 'e'], zh: '立方體／冰塊', easyExample: 'An ice cube.', example: 'Add one ice cube to the juice.' }
    ],
    earPairs: [
      { target: 'cape', options: ['cape', 'cap', 'cake'], focusSound: '短 a vs 長 a', hint: '長音 A 且尾音是 p：cape' },
      { target: 'kite', options: ['kite', 'kit', 'bike'], focusSound: '短 i vs 長 i', hint: 'k 開頭加上長音 I：kite' },
      { target: 'bone', options: ['bone', 'box', 'home'], focusSound: '短 o vs 長 o', hint: 'b 開頭加上長音 O：bone' },
      { target: 'time', options: ['time', 'thin', 'lake'], focusSound: '長 i', hint: 't 開頭加上長音 I、m 收尾：time' },
      { target: 'cube', options: ['cube', 'cup', 'cake'], focusSound: '短 u vs 長 u', hint: '長音 /juː/ 加上 b 收尾：cube' }
    ],
    speakItemsLv1: [
      { text: 'cake', zh: '蛋糕（長音 A）', focus: ['cake'] },
      { text: 'bike', zh: '腳踏車（長音 I）', focus: ['bike'] },
      { text: 'fly a kite', zh: '放風箏', focus: ['kite'] },
      { text: 'I see a big lake.', zh: '我看見一座大湖。', focus: ['lake'] },
      { text: 'Let us go home.', zh: '我們回家吧。', focus: ['home'] }
    ],
    speakItemsLv2: [
      { text: 'cap and cape', zh: '鴨舌帽與披風（短 a vs 長 a）', focus: ['cape'] },
      { text: 'I ride my blue bike.', zh: '我騎我的藍色腳踏車。', focus: ['bike'] },
      { text: 'The dog has a bone.', zh: '小狗有一根骨頭。', focus: ['bone'] },
      { text: 'We can eat some cake.', zh: '我們可以吃點蛋糕。', focus: ['cake'] },
      { text: 'What time is it now?', zh: '現在幾點了？', focus: ['time'] }
    ],
    speakItems: [
      { text: 'cap and cape, cup and cube', zh: '短母音與長母音 Magic E 對比', focus: ['cape', 'cube'] },
      { text: 'What time do we go home?', zh: '我們幾點回家？', focus: ['time', 'home'] },
      { text: 'Let us ride our bikes near the lake.', zh: '我們去湖邊騎腳踏車吧。', focus: ['bike', 'lake'] },
      { text: 'That museum has a real dinosaur bone.', zh: '那間博物館有真正的恐龍骨頭。', focus: ['bone'] },
      { text: 'Put an ice cube in my water, please.', zh: '請幫我的水加一顆冰塊。', focus: ['cube'] }
    ]
  },
  {
    id: 'u08-be-adj',
    code: 'Unit 08',
    stage: 'Stage 3｜長母音、句型與日常表達',
    priority: false,
    title: 'Be 動詞、形容詞與 Yes / No 日常問答',
    subtitle: '精準描述狀態並流利問答：Is it cold? Are you ready? Yes, I am.',
    mouthCue: '形容詞放在名詞前或 Be 動詞後；一般問句把 Is / Are 移到句首，語調自然上揚。',
    parentTip: '出門前可以真的用英文問孩子 “Are you ready?” “Is your bag heavy?”，讓書上文法變成家裡對話。',
    words: [
      { word: 'tall', chunks: ['t', 'a', 'll'], zh: '高的', easyExample: 'A tall tree.', example: 'That pine tree is very tall.' },
      { word: 'small', chunks: ['s', 'm', 'a', 'll'], zh: '小的', easyExample: 'It is small.', example: 'Even a small seed can grow big.' },
      { word: 'cold', chunks: ['c', 'o', 'l', 'd'], zh: '冷的', easyExample: 'Cold water.', example: 'The wind feels cold tonight.' },
      { word: 'warm', chunks: ['w', 'ar', 'm'], zh: '溫暖的', easyExample: 'Warm soup.', example: 'This soup is nice and warm.' },
      { word: 'soft', chunks: ['s', 'o', 'f', 't'], zh: '柔軟的', easyExample: 'A soft bed.', example: 'Owl feathers are soft and quiet.' },
      { word: 'hard', chunks: ['h', 'ar', 'd'], zh: '堅硬的／困難的', easyExample: 'A hard rock.', example: 'Turtle shells are very hard.' },
      { word: 'clean', chunks: ['c', 'l', 'ea', 'n'], zh: '乾淨的', easyExample: 'Clean hands.', example: 'Wash your hands so they are clean.' },
      { word: 'loud', chunks: ['l', 'ou', 'd'], zh: '大聲的', easyExample: 'Too loud!', example: 'Thunder can be very loud.' },
      { word: 'quiet', chunks: ['q', 'u', 'i', 'e', 't'], zh: '安靜的', easyExample: 'Please be quiet.', example: 'Please stay quiet in the library.' },
      { word: 'ready', chunks: ['r', 'ea', 'd', 'y'], zh: '準備好的', easyExample: 'I am ready!', example: 'Are you ready to go out?' }
    ],
    earPairs: [
      { target: 'cold', options: ['cold', 'warm', 'loud'], focusSound: '形容詞聽辨', hint: 'c 開頭長音 o：cold（冷的）' },
      { target: 'soft', options: ['soft', 'hard', 'small'], focusSound: '形容詞聽辨', hint: 's 開頭短 o、ft 收尾：soft' },
      { target: 'clean', options: ['clean', 'cold', 'quiet'], focusSound: 'cl + ea', hint: 'c+l 滑行加上長音 ee：clean' },
      { target: 'tall', options: ['tall', 'small', 'warm'], focusSound: 'all', hint: 't 開頭：tall（高的）' },
      { target: 'loud', options: ['loud', 'hard', 'soft'], focusSound: 'ou', hint: 'l 開頭加上 ou：loud' }
    ],
    speakItemsLv1: [
      { text: 'cold', zh: '冷的', focus: ['cold'] },
      { text: 'soft', zh: '柔軟的', focus: ['soft'] },
      { text: 'I am ready.', zh: '我準備好了。', focus: ['ready'] },
      { text: 'Is it cold?', zh: '會冷嗎？', focus: ['cold'] },
      { text: 'My bed is soft.', zh: '我的床很軟。', focus: ['soft'] }
    ],
    speakItemsLv2: [
      { text: 'Are you ready?', zh: '你準備好了嗎？', focus: ['ready'] },
      { text: 'Yes, I am ready!', zh: '是的，我準備好了！', focus: ['ready'] },
      { text: 'The soup is nice and warm.', zh: '這碗湯很溫暖。', focus: ['warm'] },
      { text: 'This rock is very hard.', zh: '這顆石頭很硬。', focus: ['hard'] },
      { text: 'My hands are clean now.', zh: '我的手現在乾淨了。', focus: ['clean'] }
    ],
    speakItems: [
      { text: 'Are you ready to go? Yes, I am!', zh: '你準備好出門了嗎？是的，我準備好了！', focus: ['ready'] },
      { text: 'Is it cold outside today?', zh: '今天外面冷嗎？', focus: ['cold'] },
      { text: 'No, it is not cold. It is warm.', zh: '不，不會冷。天氣很溫暖。', focus: ['cold', 'warm'] },
      { text: 'An owl is very quiet at night.', zh: '貓頭鷹在夜晚非常安靜。', focus: ['quiet'] },
      { text: 'My hands are clean now.', zh: '我的手現在乾淨了。', focus: ['clean'] }
    ]
  },
  {
    id: 'u09-teams',
    code: 'Unit 09',
    stage: 'Stage 3｜長母音、句型與日常表達',
    priority: false,
    title: '母音組合 ai / ay / ee / ea / oa / ow',
    subtitle: '兩個母音走在一起發長音：rain, train, teeth, leaf, boat, snow',
    mouthCue: 'ai/ay 唸長音 A（rain, play）；ee/ea 唸長音 E（tree, leaf）；oa/ow 唸長音 O（boat, snow）。',
    parentTip: '唸 teeth 時同時練到雙長音 ee 和咬舌音 th，是這階段非常棒的綜合發音字！',
    words: [
      { word: 'rain', chunks: ['r', 'ai', 'n'], zh: '雨／下雨', easyExample: 'I see rain.', example: 'Take an umbrella in case of rain.' },
      { word: 'train', chunks: ['t', 'r', 'ai', 'n'], zh: '火車', easyExample: 'A fast train.', example: 'The train arrives in five minutes.' },
      { word: 'play', chunks: ['p', 'l', 'ay'], zh: '玩耍／演奏', easyExample: 'Let us play.', example: 'We play board games on weekends.' },
      { word: 'tree', chunks: ['t', 'r', 'ee'], zh: '樹', easyExample: 'A tall tree.', example: 'A giant redwood tree can live for 2,000 years.' },
      { word: 'teeth', chunks: ['t', 'ee', 'th'], zh: '牙齒（複數）', easyExample: 'Clean white teeth.', example: 'Brush your teeth before bed.' },
      { word: 'leaf', chunks: ['l', 'ea', 'f'], zh: '樹葉', easyExample: 'A green leaf.', example: 'Every green leaf makes food from sunlight.' },
      { word: 'sea', chunks: ['s', 'ea'], zh: '大海', easyExample: 'The blue sea.', example: 'Heavy steel boats can float on the sea.' },
      { word: 'boat', chunks: ['b', 'oa', 't'], zh: '小船', easyExample: 'A small boat.', example: 'We took a ferry boat across the bay.' },
      { word: 'coat', chunks: ['c', 'oa', 't'], zh: '大衣／外套', easyExample: 'My warm coat.', example: 'Hang your coat on the hook.' },
      { word: 'snow', chunks: ['s', 'n', 'ow'], zh: '雪', easyExample: 'Cold white snow.', example: 'High mountains have snow in winter.' }
    ],
    earPairs: [
      { target: 'rain', options: ['rain', 'train', 'play'], focusSound: 'ai', hint: '單純 r 開頭：rain' },
      { target: 'boat', options: ['boat', 'coat', 'bat'], focusSound: 'oa', hint: 'b 開頭加上長音 O：boat' },
      { target: 'teeth', options: ['teeth', 'tree', 'leaf'], focusSound: 'ee + th', hint: '長音 ee 加上咬舌 th 收尾：teeth' },
      { target: 'leaf', options: ['leaf', 'sea', 'tree'], focusSound: 'ea', hint: 'l 開頭、f 收尾：leaf' },
      { target: 'coat', options: ['coat', 'boat', 'snow'], focusSound: 'oa', hint: 'c 開頭加上長音 O：coat' }
    ],
    speakItemsLv1: [
      { text: 'rain', zh: '雨（長音 ai）', focus: ['rain'] },
      { text: 'teeth', zh: '牙齒（ee 加咬舌 th）', focus: ['teeth'] },
      { text: 'a green leaf', zh: '一片綠葉', focus: ['leaf'] },
      { text: 'A boat is on the sea.', zh: '小船在海上。', focus: ['boat', 'sea'] },
      { text: 'I see a tall tree.', zh: '我看見一棵大樹。', focus: ['tree'] }
    ],
    speakItemsLv2: [
      { text: 'boat and coat', zh: '小船與外套（長音 oa）', focus: ['boat', 'coat'] },
      { text: 'Put on your warm coat.', zh: '穿上你的保暖外套。', focus: ['coat'] },
      { text: 'The train is very fast.', zh: '這班火車非常快。', focus: ['train'] },
      { text: 'Look at the white snow.', zh: '看那片白雪。', focus: ['snow'] },
      { text: 'We can play in the park.', zh: '我們可以在公園玩。', focus: ['play'] }
    ],
    speakItems: [
      { text: 'rain, train, boat, coat', zh: '長母音組合 ai / oa 清晰對照', focus: ['rain', 'train', 'boat', 'coat'] },
      { text: 'Remember to brush your teeth.', zh: '記得刷牙喔。', focus: ['teeth'] },
      { text: 'Wear a warm coat in the rain.', zh: '下雨天要穿暖和的外套。', focus: ['coat', 'rain'] },
      { text: 'How does a heavy boat float on the sea?', zh: '重重的船怎麼會浮在海上？', focus: ['boat', 'sea'] },
      { text: 'Let us play outside before it rains.', zh: '趁還沒下雨我們去外面玩吧。', focus: ['play', 'rain'] }
    ]
  },

  // ================= STAGE 4 =================
  {
    id: 'u10-can',
    code: 'Unit 10',
    stage: 'Stage 4｜進階發音與自然日常表達',
    priority: false,
    title: '動作動詞與能力句型（can / can’t）',
    subtitle: '流利表達會與不會做的事：I can swim. Can penguins fly?',
    mouthCue: 'can 後面直接接原形動詞（I can jump，不要說 I can jumping）；can’t 尾音 t 要收清楚。',
    parentTip: '可以和孩子玩 1 分鐘「動物超能力快問快答」：“Can a penguin swim? Yes! Can it fly? No, it can’t!”',
    words: [
      { word: 'jump', chunks: ['j', 'u', 'm', 'p'], zh: '跳躍', easyExample: 'I can jump.', example: 'A kangaroo can jump over a car.' },
      { word: 'climb', chunks: ['c', 'l', 'i', 'm', 'b'], zh: '攀爬', easyExample: 'Cats can climb.', example: 'Cats can climb tall trees easily.' },
      { word: 'fly', chunks: ['f', 'l', 'y'], zh: '飛翔', easyExample: 'Birds can fly.', example: 'Penguins are birds, but they cannot fly.' },
      { word: 'cook', chunks: ['c', 'oo', 'k'], zh: '煮飯／料理', easyExample: 'Dad can cook.', example: 'I can help cook eggs for breakfast.' },
      { word: 'draw', chunks: ['d', 'r', 'a', 'w'], zh: '畫畫', easyExample: 'I can draw.', example: 'Can you draw a map of our street?' },
      { word: 'build', chunks: ['b', 'u', 'i', 'l', 'd'], zh: '建造／拼裝', easyExample: 'Build a box.', example: 'Let us build a tall bridge with blocks.' },
      { word: 'carry', chunks: ['c', 'a', 'rr', 'y'], zh: '搬運／攜帶', easyExample: 'Carry my bag.', example: 'Can you help me carry this bag?' },
      { word: 'hear', chunks: ['h', 'ea', 'r'], zh: '聽見', easyExample: 'I can hear you.', example: 'Owls can hear a mouse under the snow.' },
      { word: 'see', chunks: ['s', 'ee'], zh: '看見', easyExample: 'I see a star.', example: 'We can see bright stars tonight.' },
      { word: 'share', chunks: ['sh', 'ar', 'e'], zh: '分享', easyExample: 'We can share.', example: 'We can share the snacks together.' }
    ],
    earPairs: [
      { target: 'climb', options: ['climb', 'clap', 'cook'], focusSound: 'cl + 長 i', hint: 'c+l 加上長音 I，字尾 b 不發音：climb' },
      { target: 'hear', options: ['hear', 'see', 'share'], focusSound: 'ear', hint: 'h 開頭：hear（聽見）' },
      { target: 'share', options: ['share', 'hear', 'draw'], focusSound: 'sh', hint: 'sh 噓氣開頭：share（分享）' },
      { target: 'cook', options: ['cook', 'jump', 'climb'], focusSound: '短 oo', hint: 'c 開頭短 oo：cook' },
      { target: 'draw', options: ['draw', 'fly', 'build'], focusSound: 'dr', hint: 'd+r 開頭：draw' }
    ],
    speakItemsLv1: [
      { text: 'jump', zh: '跳躍', focus: ['jump'] },
      { text: 'fly', zh: '飛翔', focus: ['fly'] },
      { text: 'I can draw.', zh: '我會畫畫。', focus: ['draw'] },
      { text: 'Birds can fly.', zh: '鳥會飛。', focus: ['fly'] },
      { text: 'We can share it.', zh: '我們可以一起分享。', focus: ['share'] }
    ],
    speakItemsLv2: [
      { text: 'I can jump very high.', zh: '我可以跳得很高。', focus: ['jump'] },
      { text: 'A cat can climb trees.', zh: '貓咪會爬樹。', focus: ['climb'] },
      { text: 'Dad can cook good food.', zh: '爸爸會煮好吃的食物。', focus: ['cook'] },
      { text: 'Can you hear that sound?', zh: '你有聽見那個聲音嗎？', focus: ['hear'] },
      { text: 'Help me carry this bag.', zh: '幫我提這個袋子。', focus: ['carry'] }
    ],
    speakItems: [
      { text: 'Can you help me carry this bag?', zh: '你可以幫我提這個袋子嗎？', focus: ['carry'] },
      { text: 'A cheetah can run faster than a car.', zh: '獵豹跑得比汽車還快。', focus: [] },
      { text: 'Penguins can swim fast, but they cannot fly.', zh: '企鵝游得很快，但牠們不會飛。', focus: ['fly'] },
      { text: 'I can draw and build cool models.', zh: '我會畫畫也會組裝很酷的模型。', focus: ['draw', 'build'] },
      { text: 'Can we share this dish together?', zh: '我們可以一起分吃這道菜嗎？', focus: ['share'] }
    ]
  },
  {
    id: 'u11-rcontrol',
    code: 'Unit 11',
    stage: 'Stage 4｜進階發音與自然日常表達',
    priority: false,
    title: 'R 控母音（ar / er / ir / or / ur）',
    subtitle: '母音遇見 r 的捲舌變化：star, sharp, bird, first, storm, earth',
    mouthCue: '看到母音緊接 r，舌頭自然微捲：ar（star）、or（storm）、ir/er/ur 皆發放鬆捲舌音（bird, earth）。',
    parentTip: 'sharp 同時練到 sh 和 ar；earth 同時練到 ear 和 th，非常適合拿來驗收前面的累積！',
    words: [
      { word: 'star', chunks: ['s', 't', 'ar'], zh: '星星／恆星', easyExample: 'A bright star.', example: 'Our sun is the closest star to Earth.' },
      { word: 'car', chunks: ['c', 'ar'], zh: '汽車', easyExample: 'A red car.', example: 'Buckle your seatbelt in the car.' },
      { word: 'dark', chunks: ['d', 'ar', 'k'], zh: '黑暗的', easyExample: 'It is dark.', example: 'It gets dark early in winter.' },
      { word: 'sharp', chunks: ['sh', 'ar', 'p'], zh: '鋒利的', easyExample: 'Sharp teeth.', example: 'A T-Rex had sixty sharp teeth.' },
      { word: 'bird', chunks: ['b', 'ir', 'd'], zh: '鳥', easyExample: 'A small bird.', example: 'Scientists believe birds are cousins of dinosaurs.' },
      { word: 'first', chunks: ['f', 'ir', 's', 't'], zh: '第一／首先', easyExample: 'Go first.', example: 'Wash your hands first before eating.' },
      { word: 'fork', chunks: ['f', 'or', 'k'], zh: '叉子', easyExample: 'Use a fork.', example: 'Please pass me a clean fork.' },
      { word: 'storm', chunks: ['s', 't', 'or', 'm'], zh: '暴風雨', easyExample: 'A big storm.', example: 'We stayed indoors during the storm.' },
      { word: 'north', chunks: ['n', 'or', 'th'], zh: '北方', easyExample: 'Go north.', example: 'A compass needle points north.' },
      { word: 'earth', chunks: ['ea', 'r', 'th'], zh: '地球／土地', easyExample: 'We love Earth.', example: 'Earth spins once every twenty-four hours.' }
    ],
    earPairs: [
      { target: 'sharp', options: ['sharp', 'star', 'dark'], focusSound: 'sh + ar', hint: 'sh 吹氣開頭、p 收尾：sharp' },
      { target: 'bird', options: ['bird', 'first', 'fork'], focusSound: 'ir', hint: 'b 開頭、d 收尾：bird' },
      { target: 'storm', options: ['storm', 'star', 'north'], focusSound: 'st + or', hint: 'st 開頭加上圓嘴捲舌 or：storm' },
      { target: 'north', options: ['north', 'earth', 'fork'], focusSound: 'or + th', hint: 'n 開頭、咬舌 th 收尾：north' },
      { target: 'earth', options: ['earth', 'north', 'bird'], focusSound: 'er + th', hint: '捲舌音開頭、咬舌 th 收尾：earth' }
    ],
    speakItemsLv1: [
      { text: 'star', zh: '星星（捲舌 ar）', focus: ['star'] },
      { text: 'bird', zh: '鳥（捲舌 ir）', focus: ['bird'] },
      { text: 'a red car', zh: '一輛紅車', focus: ['car'] },
      { text: 'I see a star.', zh: '我看見一顆星星。', focus: ['star'] },
      { text: 'Pass me a fork.', zh: '遞給我一支叉子。', focus: ['fork'] }
    ],
    speakItemsLv2: [
      { text: 'star and car', zh: '星星與汽車（ar 捲舌音）', focus: ['star', 'car'] },
      { text: 'A bird is in the tree.', zh: '樹上有一隻小鳥。', focus: ['bird'] },
      { text: 'It is very dark outside.', zh: '外面非常暗。', focus: ['dark'] },
      { text: 'Wash your hands first.', zh: '請先洗手。', focus: ['first'] },
      { text: 'We live on planet Earth.', zh: '我們住在地球上。', focus: ['earth'] }
    ],
    speakItems: [
      { text: 'star, sharp, storm, north, earth', zh: 'R 控母音與 sh / th 綜合唸讀', focus: ['star', 'sharp', 'storm', 'north', 'earth'] },
      { text: 'A T-Rex had very sharp teeth.', zh: '暴龍有非常鋒利的牙齒。', focus: ['sharp'] },
      { text: 'Please wash your hands first.', zh: '請先洗手。', focus: ['first'] },
      { text: 'Can you pass me a clean fork?', zh: '可以遞給我一支乾淨的叉子嗎？', focus: ['fork'] },
      { text: 'The sun is the closest star to Earth.', zh: '太陽是離地球最近的恆星。', focus: ['star', 'earth'] }
    ]
  },
  {
    id: 'u12-diphthongs',
    code: 'Unit 12',
    stage: 'Stage 4｜進階發音與自然日常表達',
    priority: false,
    title: '雙母音 oo / ou / oi 與現在進行式',
    subtitle: '掌握滑動母音並描述眼前發生的事：moon, cloud, sound, coin, pointing',
    mouthCue: 'oo 分長音（moon）與短音（book）；ou 由大嘴滑向圓嘴（cloud, sound）；oi 由圓嘴滑向微笑（coin, point）。',
    parentTip: '用這單元的字和孩子做現場實況轉播：“I am reading a book.” “The clouds are moving fast!”',
    words: [
      { word: 'moon', chunks: ['m', 'oo', 'n'], zh: '月亮', easyExample: 'A round moon.', example: 'There is no wind or rain on the moon.' },
      { word: 'food', chunks: ['f', 'oo', 'd'], zh: '食物', easyExample: 'Good hot food.', example: 'What kind of food do you feel like tonight?' },
      { word: 'book', chunks: ['b', 'oo', 'k'], zh: '書本', easyExample: 'Read a book.', example: 'I am reading a book about space.' },
      { word: 'wood', chunks: ['w', 'oo', 'd'], zh: '木頭', easyExample: 'Hard wood.', example: 'This sturdy table is made of wood.' },
      { word: 'house', chunks: ['h', 'ou', 's', 'e'], zh: '房子', easyExample: 'My big house.', example: 'Our house feels cozy when it rains.' },
      { word: 'cloud', chunks: ['c', 'l', 'ou', 'd'], zh: '雲朵', easyExample: 'A white cloud.', example: 'That big cloud looks like a whale.' },
      { word: 'sound', chunks: ['s', 'ou', 'n', 'd'], zh: '聲音', easyExample: 'A loud sound.', example: 'Sound cannot travel through empty space.' },
      { word: 'coin', chunks: ['c', 'oi', 'n'], zh: '硬幣', easyExample: 'One gold coin.', example: 'I found a shiny coin on the sidewalk.' },
      { word: 'noise', chunks: ['n', 'oi', 's', 'e'], zh: '噪音／聲響', easyExample: 'A big noise.', example: 'Did you hear that strange noise outside?' },
      { word: 'point', chunks: ['p', 'oi', 'n', 't'], zh: '指向／重點', easyExample: 'Point up!', example: 'Point to the north star in the sky.' }
    ],
    earPairs: [
      { target: 'moon', options: ['moon', 'book', 'wood'], focusSound: '長 oo vs 短 oo', hint: '拉長圓唇「嗚—」：moon' },
      { target: 'book', options: ['moon', 'book', 'food'], focusSound: '長 oo vs 短 oo', hint: '較短放鬆的 oo：book' },
      { target: 'cloud', options: ['cloud', 'sound', 'house'], focusSound: 'ou', hint: 'c+l 滑行開頭加上 ou：cloud' },
      { target: 'coin', options: ['coin', 'point', 'noise'], focusSound: 'oi', hint: 'c 開頭加上滑動 oi：coin' },
      { target: 'sound', options: ['sound', 'cloud', 'moon'], focusSound: 'ou', hint: 's 開頭、nd 收尾：sound' }
    ],
    speakItemsLv1: [
      { text: 'moon', zh: '月亮（長音 oo）', focus: ['moon'] },
      { text: 'book', zh: '書本（短音 oo）', focus: ['book'] },
      { text: 'a white cloud', zh: '一朵白雲', focus: ['cloud'] },
      { text: 'I read a book.', zh: '我看一本書。', focus: ['book'] },
      { text: 'Look at the moon.', zh: '看看月亮。', focus: ['moon'] }
    ],
    speakItemsLv2: [
      { text: 'moon and book', zh: '月亮與書本（長短 oo 對比）', focus: ['moon', 'book'] },
      { text: 'I see a big white cloud.', zh: '我看見一朵大白雲。', focus: ['cloud'] },
      { text: 'I found a shiny coin.', zh: '我撿到一枚亮晶晶的硬幣。', focus: ['coin'] },
      { text: 'Point to the bright moon.', zh: '指向明亮的月亮。', focus: ['point', 'moon'] },
      { text: 'Our house is nice and warm.', zh: '我們的家溫暖又舒適。', focus: ['house'] }
    ],
    speakItems: [
      { text: 'moon, book, cloud, coin', zh: '長短 oo、ou、oi 一次分清', focus: ['moon', 'book', 'cloud', 'coin'] },
      { text: 'I am reading a book about the moon.', zh: '我正在看一本關於月亮的書。', focus: ['book', 'moon'] },
      { text: 'Look! That white cloud is moving fast.', zh: '看！那朵白雲正在快速移動。', focus: ['cloud'] },
      { text: 'There is no sound in outer space.', zh: '外太空中沒有聲音。', focus: ['sound'] },
      { text: 'What is making that loud noise?', zh: '是什麼在發出那麼大的聲音？', focus: ['noise'] }
    ]
  }
];

export function getUnitById(id) {
  return UNITS.find((u) => u.id === id) || UNITS[0];
}

export function getUnitSpeakItems(unit, level = 'lv1') {
  if (!unit) return [];
  if (level === 'lv1' && Array.isArray(unit.speakItemsLv1)) return unit.speakItemsLv1;
  if (level === 'lv2' && Array.isArray(unit.speakItemsLv2)) return unit.speakItemsLv2;
  return unit.speakItems || unit.speakItemsLv1 || [];
}

export function buildUnitWordMap() {
  const map = {};
  for (const unit of UNITS) {
    for (const w of unit.words) {
      map[w.word.toLowerCase()] = w;
    }
  }
  return map;
}
