// =========================================================
// Everyday English Studio V2.4 — 30 Real-World Reading Passages
// Unified across 5 Genres: daily, animals, science, world, mystery
// =========================================================

export const READING_GENRES = [
  {
    id: 'daily',
    label: '日常對話',
    prompt: 'a natural, practical everyday-life 2-person conversation (home, school, meals, weekend, shopping) suitable for 7-9 year olds'
  },
  {
    id: 'animals',
    label: '動物與恐龍',
    prompt: 'a 100% factually accurate, genuinely surprising real-world fact about dinosaurs, ocean creatures, insects, or wild animals suitable for curious 7-9 year olds'
  },
  {
    id: 'science',
    label: '太空與科學',
    prompt: 'a 100% factually accurate, cool everyday science, weather, physics, human body, or outer space explanation suitable for 7-9 year olds'
  },
  {
    id: 'world',
    label: '世界與歷史',
    prompt: 'a 100% factually accurate, intriguing real-world geography, culture, invention history, or world landmark fact suitable for 7-9 year olds'
  },
  {
    id: 'mystery',
    label: '生活小謎題',
    prompt: 'a clever real-life mini observation riddle or logic puzzle (4 clear English clue sentences where the reader uses logic to figure out an everyday object, animal, or place—NOT fantasy magic!) suitable for 7-9 year olds'
  }
];

export function getGenreLabel(genreId) {
  return READING_GENRES.find((g) => g.id === genreId)?.label || '生活日常';
}

export const READINGS = [
  // ---------- UNIT 1 (a vs e) ----------
  {
    id: 'r01-daily',
    unitId: 'u01-ae',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '出門前找紅筆與書包',
    titleEn: 'Looking for a Red Pen',
    focusWords: ['pen', 'pan', 'bag', 'bed', 'red'],
    lines: [
      { en: 'Sean needs a red pen for school today.', zh: 'Sean 今天去學校需要一支紅筆。' },
      { en: 'He checks his school bag next to the bed.', zh: '他檢查了床旁邊的書包。' },
      { en: 'Oh, there is only a pencil in the bag.', zh: '喔，書包裡只有一支鉛筆。' },
      { en: 'Mom says, "Look on the desk. Your red pen is right there!"', zh: '媽媽說：「看書桌上，你的紅筆就在那裡！」' }
    ],
    questions: [
      { q: 'What does Sean need for school today?', qZh: 'Sean 今天去學校需要什麼？', options: ['A hot pan', 'A red pen', 'A new bed'], answer: 'A red pen' },
      { q: 'Where is Sean’s school bag?', qZh: 'Sean 的書包在哪裡？', options: ['Next to the bed', 'In the kitchen', 'Under the car'], answer: 'Next to the bed' },
      { q: 'Where does Mom find the red pen?', qZh: '媽媽在哪裡找到紅筆？', options: ['In the bag', 'On the desk', 'In a pan'], answer: 'On the desk' }
    ]
  },
  {
    id: 'r01-fact',
    unitId: 'u01-ae',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '為什麼蝙蝠要倒掛著睡覺？',
    titleEn: 'Why Bats Sleep Upside Down',
    focusWords: ['bat', 'bed', 'bad'],
    lines: [
      { en: 'A bat does not sleep on a soft bed like us.', zh: '蝙蝠不像我們一樣睡在軟床上。' },
      { en: 'Bats hang upside down in dark caves during the day.', zh: '蝙蝠白天會倒掛在黑暗的洞穴裡。' },
      { en: 'Their legs are thin, so they cannot run to take off.', zh: '牠們的腿很細，沒辦法助跑起飛。' },
      { en: 'Hanging high lets a bat drop and fly away very fast!', zh: '倒掛在高處讓蝙蝠只要一放手就能迅速飛走！' }
    ],
    questions: [
      { q: 'Where do bats hang during the day?', qZh: '蝙蝠白天都倒掛在哪裡？', options: ['In dark caves', 'On soft beds', 'In hot pans'], answer: 'In dark caves' },
      { q: 'Why cannot bats run to take off?', qZh: '為什麼蝙蝠沒辦法助跑起飛？', options: ['Their legs are thin', 'They are too heavy', 'They have no wings'], answer: 'Their legs are thin' },
      { q: 'How does hanging high help a bat?', qZh: '倒掛在高處對蝙蝠有什麼幫助？', options: ['It helps them cook food', 'It lets them drop and fly fast', 'It keeps their fur red'], answer: 'It lets them drop and fly fast' }
    ]
  },
  {
    id: 'r01-mystery',
    unitId: 'u01-ae',
    genreId: 'mystery',
    topicTag: '生活小謎題',
    titleZh: '廚房裡的神秘猜謎：我是誰？',
    titleEn: 'Kitchen Mystery: What Am I?',
    focusWords: ['pan', 'pen', 'red', 'hot', 'egg'],
    lines: [
      { en: 'I am round and flat, and I live in the kitchen.', zh: '我又圓又平，平常住在廚房裡。' },
      { en: 'I get very hot on the stove, so do not touch me!', zh: '我在爐子上會變得很燙，千萬別摸我！' },
      { en: 'You cannot write with me like a red pen.', zh: '你不能像用紅筆一樣拿我寫字。' },
      { en: 'Dad puts an egg in me every morning to make breakfast.', zh: '爸爸每天早上都會放一顆蛋在我裡面做早餐。' }
    ],
    questions: [
      { q: 'What is the mystery object?', qZh: '這道謎題的答案是什麼物品？', options: ['A frying pan', 'A school bag', 'A soft bed'], answer: 'A frying pan' },
      { q: 'Why should you not touch it on the stove?', qZh: '為什麼在爐子上不要摸它？', options: ['It gets very hot', 'It is too tiny', 'It flies away'], answer: 'It gets very hot' },
      { q: 'What does Dad cook inside it every morning?', qZh: '爸爸每天早上在裡面煮什麼？', options: ['An egg', 'A pencil', 'A red hat'], answer: 'An egg' }
    ]
  },

  // ---------- UNIT 2 (sh / ch / th) ----------
  {
    id: 'r02-daily',
    unitId: 'u02-digraphs',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '海邊小店與貝殼步道',
    titleEn: 'At the Beach Shop',
    focusWords: ['ship', 'shop', 'shell', 'path', 'that', 'this'],
    lines: [
      { en: 'We walk along a thin path to the beach.', zh: '我們沿著一條窄小徑走到海邊。' },
      { en: 'Look! That big ship is moving slowly out at sea.', zh: '看！那艘大船正在海面上慢慢移動。' },
      { en: 'At the small shop, we see a smooth white shell and a fish dish.', zh: '在小商店裡，我們看到一個光滑的白貝殼和一個魚造型盤子。' },
      { en: 'Then we sit, eat a snack, and chat in the cool breeze.', zh: '然後我們坐下來吃點心，在涼爽的微風中聊天。' }
    ],
    questions: [
      { q: 'What is moving slowly out at sea?', qZh: '海面上正在慢慢移動的是什麼？', options: ['A big ship', 'A red bus', 'A math book'], answer: 'A big ship' },
      { q: 'What do they see at the small shop?', qZh: '他們在小商店裡看到什麼？', options: ['A white shell and a fish dish', 'A hot pan', 'A black cat'], answer: 'A white shell and a fish dish' },
      { q: 'How do they get to the beach?', qZh: '他們怎麼走到海邊的？', options: ['Along a thin path', 'By a big train', 'Under a bed'], answer: 'Along a thin path' }
    ]
  },
  {
    id: 'r02-fact',
    unitId: 'u02-digraphs',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '深海裡自己會發光的魚',
    titleEn: 'Fish That Glow in the Dark',
    focusWords: ['fish', 'that', 'this', 'thin'],
    lines: [
      { en: 'Deep down in the ocean, sunlight cannot reach the water.', zh: '在海洋最深處，陽光完全照不到水裡。' },
      { en: 'Some deep-sea fish make their own light to see in the dark.', zh: '有些深海魚會自己發出光芒來在黑暗中看東西。' },
      { en: 'The anglerfish has a thin rod on its head that glows like a lamp.', zh: '鮟鱇魚頭上有一根細長的釣竿，會像小燈一樣發光。' },
      { en: 'This glowing light helps the fish find food far below every ship.', zh: '這道光芒幫助牠在所有大船遠遠下方的深海裡找到食物。' }
    ],
    questions: [
      { q: 'Why is the deep ocean completely dark?', qZh: '為什麼深海完全漆黑？', options: ['Sunlight cannot reach down there', 'Fish turn off the lights', 'Ships block the moon'], answer: 'Sunlight cannot reach down there' },
      { q: 'What glows on the anglerfish’s head?', qZh: '鮟鱇魚頭上發光的是什麼？', options: ['A thin rod like a lamp', 'A white shell', 'A potato chip'], answer: 'A thin rod like a lamp' },
      { q: 'How does the light help the fish?', qZh: '這道光如何幫助深海魚？', options: ['It helps it read math', 'It helps it find food', 'It helps it jump on land'], answer: 'It helps it find food' }
    ]
  },
  {
    id: 'r02-world',
    unitId: 'u02-digraphs',
    genreId: 'world',
    topicTag: '世界與歷史',
    titleZh: '洋芋片竟然是廚師生氣發明的？',
    titleEn: 'How Potato Chips Were Invented',
    focusWords: ['chip', 'thin', 'dish', 'shop', 'that'],
    lines: [
      { en: 'Over 170 years ago in New York, a guest sent back a potato dish.', zh: '一百七十多年前在紐約，一位客人把一盤馬鈴薯料理退回廚房。' },
      { en: 'He said the fried potatoes were too thick, not thin enough.', zh: '他說炸馬鈴薯太厚了，不夠薄。' },
      { en: 'So the chef sliced a potato paper-thin, fried it crisp, and added salt!', zh: '於是廚師把馬鈴薯切得像紙一樣薄，炸到酥脆再撒上鹽！' },
      { en: 'The guest loved that crunchy chip—and potato chips spread to every shop!', zh: '客人愛死那片脆脆的洋芋片——從此洋芋片風靡每一間商店！' }
    ],
    questions: [
      { q: 'Why did the guest send the potato dish back?', qZh: '客人為什麼把馬鈴薯退回廚房？', options: ['It was too thick', 'It was too cold', 'It was blue'], answer: 'It was too thick' },
      { q: 'How did the chef slice the next potato?', qZh: '廚師接著怎麼切馬鈴薯？', options: ['Paper-thin', 'In huge squares', 'With a shell'], answer: 'Paper-thin' },
      { q: 'Did the guest like the crispy chip?', qZh: '客人喜歡酥脆的洋芋片嗎？', options: ['Yes, he loved it', 'No, he left the shop', 'No, he gave it to a fish'], answer: 'Yes, he loved it' }
    ]
  },
  {
    id: 'r02-mystery',
    unitId: 'u02-digraphs',
    genreId: 'mystery',
    topicTag: '生活小謎題',
    titleZh: '沙灘上的線索：誰住在裡面？',
    titleEn: 'Beach Clue: What Lives Inside?',
    focusWords: ['shell', 'this', 'that', 'path', 'fish'],
    lines: [
      { en: 'I walk along the sandy path near the sea, carrying my house on my back.', zh: '我沿著海邊沙地小徑走，背上揹著自己的房子。' },
      { en: 'I am not a fish, and I do not build my own hard shell.', zh: '我不是魚，而且我自己不會長出堅硬的殼。' },
      { en: 'When I grow bigger, I shop for a larger empty shell on the sand!', zh: '當我長大時，我會在沙灘上尋找一個更大的空貝殼搬家！' },
      { en: 'I have ten legs and two little claws—can you guess who I am?', zh: '我有十隻腳和兩支小螯——你猜得到我是誰嗎？' }
    ],
    questions: [
      { q: 'Which sea animal is this riddle about?', qZh: '這道謎題描述的是哪種海邊動物？', options: ['A hermit crab (寄居蟹)', 'A giant whale', 'A red bat'], answer: 'A hermit crab (寄居蟹)' },
      { q: 'What does it do when it grows bigger?', qZh: '牠長大時會做什麼？', options: ['Finds a larger empty shell', 'Buys a big ship', 'Flies up a tree'], answer: 'Finds a larger empty shell' },
      { q: 'Does it build its own shell?', qZh: '牠會自己長出貝殼嗎？', options: ['No, it uses an empty shell', 'Yes, out of wood', 'Yes, out of paper'], answer: 'No, it uses an empty shell' }
    ]
  },

  // ---------- UNIT 3 (i / o / u) ----------
  {
    id: 'r03-daily',
    unitId: 'u03-iou',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '小心熱湯與溫開水',
    titleEn: 'Warm Soup on a Cool Day',
    focusWords: ['hot', 'cup', 'sit', 'box', 'dog'],
    lines: [
      { en: 'Come sit at the table. Dinner is ready!', zh: '快來餐桌坐下，晚餐準備好了！' },
      { en: 'Dad puts a big pot of hot soup in the middle.', zh: '爸爸把一大鍋熱湯放在中間。' },
      { en: 'May I have a cup of water, please?', zh: '請問我可以要一杯水嗎？' },
      { en: 'Our dog waits quietly near the toy box until we finish.', zh: '我們的狗狗在玩具箱旁安靜等我們吃完。' }
    ],
    questions: [
      { q: 'What does Dad put in the middle of the table?', qZh: '爸爸把什麼放在餐桌中間？', options: ['A big pot of hot soup', 'A green bug', 'A pin'], answer: 'A big pot of hot soup' },
      { q: 'What does the child ask for?', qZh: '孩子跟大人要了什麼？', options: ['A cup of water', 'A new hat', 'A heavy box'], answer: 'A cup of water' },
      { q: 'Where does the dog wait?', qZh: '狗狗在哪裡等待？', options: ['Near the toy box', 'On top of the bed', 'In the sun'], answer: 'Near the toy box' }
    ]
  },
  {
    id: 'r03-fact',
    unitId: 'u03-iou',
    genreId: 'science',
    topicTag: '太空與科學',
    titleZh: '太陽為什麼這麼熱？',
    titleEn: 'Why the Sun Feels So Hot',
    focusWords: ['sun', 'hot', 'big'],
    lines: [
      { en: 'The sun looks like a warm yellow ball in the sky, but it is a huge star.', zh: '太陽在天空看起來像顆溫暖的黃球，但其實它是一顆巨大的恆星。' },
      { en: 'The sun is so big that over one million Earths could fit inside it.', zh: '太陽大到裡面可以塞進超過一百萬個地球。' },
      { en: 'Its center is super hot and sends light all the way to Earth.', zh: '它的核心超級炙熱，把光線一路送到地球。' },
      { en: 'Sunlight takes about eight minutes to reach us!', zh: '陽光大約需要花八分鐘才會抵達我們這裡！' }
    ],
    questions: [
      { q: 'What really is the sun?', qZh: '太陽其實是什麼？', options: ['A huge star', 'A cold planet', 'A big cloud'], answer: 'A huge star' },
      { q: 'About how many Earths could fit inside the sun?', qZh: '太陽裡面大約能裝下幾個地球？', options: ['Ten', 'One hundred', 'Over one million'], answer: 'Over one million' },
      { q: 'How long does sunlight take to reach Earth?', qZh: '陽光抵達地球需要多久？', options: ['About eight minutes', 'About eight days', 'About one second'], answer: 'About eight minutes' }
    ]
  },

  // ---------- UNIT 4 (wh / ck / ng) ----------
  {
    id: 'r04-daily',
    unitId: 'u04-whckng',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '看時鐘準備出門',
    titleEn: 'Check the Clock',
    focusWords: ['clock', 'black', 'white', 'wheel', 'ring'],
    lines: [
      { en: 'Look at the clock! It is seven thirty already.', zh: '看看時鐘！已經七點半了。' },
      { en: 'Please put on your white shirt and black shoes.', zh: '請穿上你的白襯衫和黑鞋子。' },
      { en: 'Wait—my bike wheel looks a little flat.', zh: '等等——我的腳踏車輪子看起來有點扁。' },
      { en: 'Let us walk to school today before the morning bell rings!', zh: '今天我們走路去學校吧，趕在早上的鐘聲響之前！' }
    ],
    questions: [
      { q: 'What time does the clock show?', qZh: '時鐘顯示幾點了？', options: ['Seven thirty', 'Twelve o’clock', 'Nine fifteen'], answer: 'Seven thirty' },
      { q: 'What color are the shoes?', qZh: '鞋子是什麼顏色的？', options: ['Black', 'Red', 'Yellow'], answer: 'Black' },
      { q: 'Why do they walk to school today?', qZh: '為什麼他們今天改走路去學校？', options: ['The bike wheel looks flat', 'It is snowing', 'The duck ate the map'], answer: 'The bike wheel looks flat' }
    ]
  },
  {
    id: 'r04-fact',
    unitId: 'u04-whckng',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '比恐龍還巨大的藍鯨',
    titleEn: 'Giant Blue Whales',
    focusWords: ['whale', 'sing', 'big', 'black'],
    lines: [
      { en: 'A blue whale is bigger than the biggest dinosaur that ever lived.', zh: '藍鯨比歷史上活過的最大恐龍還要巨大。' },
      { en: 'Its tongue alone can weigh as much as an elephant!', zh: '光牠的舌頭就跟一頭大象一樣重！' },
      { en: 'Even though it is huge, a blue whale eats tiny ocean shrimp called krill.', zh: '雖然體型巨大，藍鯨吃的卻是叫做磷蝦的迷你海蝦。' },
      { en: 'Whales can also sing deep songs that travel for miles under the sea.', zh: '鯨魚還能唱出低沉的歌聲，在海底傳播好幾英里遠。' }
    ],
    questions: [
      { q: 'Which is bigger: a blue whale or the biggest dinosaur?', qZh: '藍鯨和史上最大的恐龍，誰比較大？', options: ['A blue whale', 'A duck', 'A small cat'], answer: 'A blue whale' },
      { q: 'What does a blue whale eat?', qZh: '藍鯨吃什麼食物？', options: ['Tiny shrimp called krill', 'Giant rocks', 'Tall trees'], answer: 'Tiny shrimp called krill' },
      { q: 'How far can whale songs travel?', qZh: '鯨魚的歌聲可以傳多遠？', options: ['For miles under the sea', 'Only one step', 'Only inside a box'], answer: 'For miles under the sea' }
    ]
  },
  {
    id: 'r04-world',
    unitId: 'u04-whckng',
    genreId: 'world',
    topicTag: '世界與歷史',
    titleZh: '倫敦大笨鐘其實不是鐘塔的名字？',
    titleEn: 'The Secret of Big Ben',
    focusWords: ['clock', 'ring', 'king', 'rock'],
    lines: [
      { en: 'In London, a famous tall clock tower stands beside the river.', zh: '在倫敦，一座著名的高大鐘塔矗立在河畔。' },
      { en: 'Most people call the whole tower "Big Ben," yet that is actually the giant bell inside!', zh: '大多數人把整座塔叫做「大笨鐘」，但那其實是裡面巨大銅鐘的名字！' },
      { en: 'That giant bell weighs as much as two school buses and rings every hour.', zh: '那口大鐘跟兩輛校車一樣重，每個整點都會敲響。' },
      { en: 'Today the tower itself is officially named Elizabeth Tower.', zh: '如今這座塔本身的正式名稱其實是伊莉莎白塔。' }
    ],
    questions: [
      { q: 'What is "Big Ben" actually the name of?', qZh: '「大笨鐘」原本其實是什麼的名字？', options: ['The giant bell inside the tower', 'A red ship', 'A famous whale'], answer: 'The giant bell inside the tower' },
      { q: 'How heavy is the giant bell?', qZh: '這口大鐘大約有多重？', options: ['As heavy as two school buses', 'As light as a feather', 'As heavy as one apple'], answer: 'As heavy as two school buses' },
      { q: 'Where does this famous clock tower stand?', qZh: '這座著名的鐘塔位於哪裡？', options: ['In London', 'On the moon', 'In a cave'], answer: 'In London' }
    ]
  },

  // ---------- UNIT 5 (a / an & plurals) ----------
  {
    id: 'r05-daily',
    unitId: 'u05-articles',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '幫忙收拾與準備水果',
    titleEn: 'Snack Time at Home',
    focusWords: ['apple', 'orange', 'egg', 'dishes', 'glass'],
    lines: [
      { en: 'After school, Kadrian wants an apple and a glass of milk.', zh: '放學後，Kadrian 想要一顆蘋果和一杯牛奶。' },
      { en: 'Sean chooses an orange and a boiled egg.', zh: 'Sean 選了一顆柳橙和一顆水煮蛋。' },
      { en: 'When they finish, they carry two dishes and two glasses to the sink.', zh: '吃完後，他們把兩個盤子和兩個杯子拿到水槽。' },
      { en: 'Helping at home makes snack time easy for everyone.', zh: '在家裡互相幫忙，讓點心時間對每個人都很輕鬆。' }
    ],
    questions: [
      { q: 'What does Kadrian want after school?', qZh: 'Kadrian 放學後想要吃喝什麼？', options: ['An apple and a glass of milk', 'Three boxes', 'A hot pan'], answer: 'An apple and a glass of milk' },
      { q: 'What does Sean choose?', qZh: 'Sean 選了什麼？', options: ['An orange and a boiled egg', 'Two pens', 'A white shell'], answer: 'An orange and a boiled egg' },
      { q: 'Where do they put the dishes after eating?', qZh: '吃完後他們把盤子拿到哪裡？', options: ['To the sink', 'Next to the bed', 'On a nest'], answer: 'To the sink' }
    ]
  },
  {
    id: 'r05-fact',
    unitId: 'u05-articles',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '恐龍蛋與恐龍寶寶的巢',
    titleEn: 'Dinosaur Eggs and Nests',
    focusWords: ['egg', 'nest', 'big', 'small'],
    lines: [
      { en: 'Every dinosaur started its life inside an egg, just like birds today.', zh: '每一隻恐龍都像今天的鳥類一樣，是從一顆蛋裡開始生命的。' },
      { en: 'Some giant dinosaurs laid twenty eggs in one round nest on the ground.', zh: '有些巨型恐龍會在地面的一個圓巢裡產下二十顆蛋。' },
      { en: 'Scientists found fossil nests showing that some dinosaur moms guarded their eggs.', zh: '科學家發現的化石巢穴顯示，有些恐龍媽媽會守護牠們的蛋。' },
      { en: 'Even a giant dinosaur hatched as a small baby at first!', zh: '就連巨型恐龍剛破殼時，也只是小小一隻寶寶！' }
    ],
    questions: [
      { q: 'How did every dinosaur start its life?', qZh: '每隻恐龍的生命是怎麼開始的？', options: ['Inside an egg', 'Inside a box', 'On a ship'], answer: 'Inside an egg' },
      { q: 'How many eggs could some dinosaurs lay in one nest?', qZh: '有些恐龍在一個巢裡最多能產下幾顆蛋？', options: ['Twenty eggs', 'One egg only', 'Two hundred eggs'], answer: 'Twenty eggs' },
      { q: 'What did fossil nests show about some dinosaur moms?', qZh: '化石巢穴顯示有些恐龍媽媽會做什麼？', options: ['They guarded their eggs', 'They flew away forever', 'They built houses'], answer: 'They guarded their eggs' }
    ]
  },

  // ---------- UNIT 6 (blends) ----------
  {
    id: 'r06-daily',
    unitId: 'u06-blends',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '過馬路與整理書桌',
    titleEn: 'Smart Daily Habits',
    focusWords: ['stop', 'step', 'fast', 'desk', 'clap'],
    lines: [
      { en: 'Before we cross the street, we always stop and look left and right.', zh: '過馬路之前，我們總是先停下來左右張望。' },
      { en: 'Cars move fast, so watching every step keeps us safe.', zh: '汽車開得很快，注意每一步能保護我們的安全。' },
      { en: 'Back at home, we clear our desk before starting homework.', zh: '回到家後，我們在寫功課前會先把書桌收乾淨。' },
      { en: 'Good habits take just one minute, and they help all day!', zh: '好習慣只需要一分鐘，卻能幫我們一整天！' }
    ],
    questions: [
      { q: 'What should we do before crossing the street?', qZh: '過馬路前我們應該做什麼？', options: ['Stop and look left and right', 'Run as fast as we can', 'Clap our hands'], answer: 'Stop and look left and right' },
      { q: 'What do they do before starting homework?', qZh: '他們寫功課前會做什麼？', options: ['Clear the desk', 'Play the drum', 'Catch a crab'], answer: 'Clear the desk' },
      { q: 'How long do good habits take?', qZh: '養成這些好習慣只需要多久？', options: ['Just one minute', 'Five hours', 'Three weeks'], answer: 'Just one minute' }
    ]
  },
  {
    id: 'r06-fact',
    unitId: 'u06-blends',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '小小青蛙為什麼能跳那麼遠？',
    titleEn: 'How Frogs Jump So Far',
    focusWords: ['frog', 'fast', 'swim', 'crab'],
    lines: [
      { en: 'A tiny tree frog can jump more than twenty times its own body length.', zh: '一隻小小樹蛙能跳出超過自己身長二十倍的距離。' },
      { en: 'That is like a child jumping across a whole swimming pool in one leap!', zh: '那就像一個小孩一步直接跳過一整座游泳池！' },
      { en: 'Frogs have long, strong back legs that work like coiled springs.', zh: '青蛙修長強壯的後腿就像壓緊的彈簧一樣。' },
      { en: 'Webbed feet also help frogs swim fast when they dive into water.', zh: '帶蹼的腳也讓青蛙潛入水中時游得飛快。' }
    ],
    questions: [
      { q: 'How far can a tiny tree frog jump?', qZh: '小小樹蛙能跳多遠？', options: ['Over twenty times its body length', 'Only one step', 'Up to the moon'], answer: 'Over twenty times its body length' },
      { q: 'What do a frog’s back legs work like?', qZh: '青蛙的後腿運作起來像什麼？', options: ['Coiled springs', 'Heavy drums', 'Flat flags'], answer: 'Coiled springs' },
      { q: 'What helps frogs swim fast in water?', qZh: '什麼幫青蛙在水裡游得很快？', options: ['Webbed feet', 'Big shells', 'Black shoes'], answer: 'Webbed feet' }
    ]
  },

  // ---------- UNIT 7 (Magic E) ----------
  {
    id: 'r07-daily',
    unitId: 'u07-magice',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '週末湖邊騎車與放風箏',
    titleEn: 'A Windy Sunday by the Lake',
    focusWords: ['bike', 'lake', 'kite', 'time', 'home', 'cake'],
    lines: [
      { en: 'On Sunday morning, we ride our bikes along the quiet lake.', zh: '週日早上，我們沿著安靜的湖邊騎腳踏車。' },
      { en: 'The breeze picks up, so it is a great time to fly a kite.', zh: '微風吹起來了，正好是放風箏的好時機。' },
      { en: 'Before sunset, we pack up and ride home together.', zh: '日落前，我們收拾好一起騎車回家。' },
      { en: 'At home, Mom cuts warm lemon cake for everyone!', zh: '回到家，媽媽為大家切了溫熱的檸檬蛋糕！' }
    ],
    questions: [
      { q: 'Where do they ride their bikes?', qZh: '他們在哪裡騎腳踏車？', options: ['Along the quiet lake', 'Inside the shop', 'On a ship'], answer: 'Along the quiet lake' },
      { q: 'What do they do when the breeze picks up?', qZh: '微風吹起來時他們做了什麼？', options: ['Fly a kite', 'Wash dishes', 'Sleep in a cave'], answer: 'Fly a kite' },
      { q: 'What treat awaits them at home?', qZh: '回到家有什麼點心等著他們？', options: ['Warm lemon cake', 'An ice cube', 'A fish dish'], answer: 'Warm lemon cake' }
    ]
  },
  {
    id: 'r07-fact',
    unitId: 'u07-magice',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '恐龍骨頭怎麼變成化石？',
    titleEn: 'How Dinosaur Bones Turn to Stone',
    focusWords: ['bone', 'time', 'lake', 'rock'],
    lines: [
      { en: 'A dinosaur fossil in a museum is no longer a soft bone—it is solid rock!', zh: '博物館裡的恐龍化石已經不再是原本的骨頭，而是堅硬的石頭！' },
      { en: 'Millions of years ago, a bone got buried under mud near a river or lake.', zh: '數百萬年前，骨頭被河邊或湖邊的泥沙深深埋起來。' },
      { en: 'Slowly over time, mineral water filled every tiny hole inside the bone.', zh: '隨著時間慢慢流逝，含有礦物質的水填滿骨頭裡的微小孔洞。' },
      { en: 'That is how nature kept the exact shape of a dinosaur bone for us to study today!', zh: '大自然就是這樣把恐龍骨頭的精確形狀保存至今，讓我們研究！' }
    ],
    questions: [
      { q: 'What is a dinosaur fossil actually made of today?', qZh: '今天的恐龍化石其實是什麼材質？', options: ['Solid rock', 'Soft wood', 'Melting ice'], answer: 'Solid rock' },
      { q: 'What buried the dinosaur bone millions of years ago?', qZh: '數百萬年前是什麼把恐龍骨頭埋起來的？', options: ['Mud near a river or lake', 'A school bag', 'Paper boxes'], answer: 'Mud near a river or lake' },
      { q: 'What filled the tiny holes inside the bone over time?', qZh: '隨著時間過去，是什麼填滿了骨頭裡的孔洞？', options: ['Mineral water', 'Lemon cake', 'Warm milk'], answer: 'Mineral water' }
    ]
  },

  // ---------- UNIT 8 (Be + Adj) ----------
  {
    id: 'r08-daily',
    unitId: 'u08-be-adj',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '出門前看天氣選衣服',
    titleEn: 'Checking the Weather',
    focusWords: ['cold', 'warm', 'ready', 'clean', 'quiet'],
    lines: [
      { en: '"Are you ready to go?" asks Dad near the door.', zh: '「你準備好出門了嗎？」爸爸在門邊問。' },
      { en: '"Is it cold outside today?" asks Sean.', zh: '「今天外面冷嗎？」Sean 問。' },
      { en: '"No, it is not cold. The sun is out and the air is warm," says Dad.', zh: '「不，不會冷。太陽出來了，空氣很溫暖，」爸爸說。' },
      { en: '"Great! My hands are clean and my sneakers are on. I am ready!"', zh: '「太好了！我的手乾淨了、球鞋也穿好了。我準備好了！」' }
    ],
    questions: [
      { q: 'Is it cold outside today?', qZh: '今天外面冷嗎？', options: ['No, the air is warm', 'Yes, it is freezing', 'It is snowing heavily'], answer: 'No, the air is warm' },
      { q: 'What is Sean wearing on his feet?', qZh: 'Sean 腳上穿了什麼？', options: ['His sneakers', 'Big boots', 'Nothing yet'], answer: 'His sneakers' },
      { q: 'Is Sean ready to go?', qZh: 'Sean 準備好出門了嗎？', options: ['Yes, he is ready', 'No, he is still in bed', 'No, he lost his pen'], answer: 'Yes, he is ready' }
    ]
  },
  {
    id: 'r08-fact',
    unitId: 'u08-be-adj',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '貓頭鷹為什麼飛起來完全無聲？',
    titleEn: 'Why Owls Fly Without a Sound',
    focusWords: ['soft', 'quiet', 'loud', 'small'],
    lines: [
      { en: 'Most birds make a loud flapping sound when they fly through the air.', zh: '大多數鳥類在空中飛行時都會發出很大的拍翅聲。' },
      { en: 'An owl is different—it is almost completely quiet in the dark sky.', zh: '貓頭鷹不一樣——牠在夜空中幾乎完全無聲。' },
      { en: 'Its wing feathers have soft, comb-like edges that break up rushing wind.', zh: '牠翅膀羽毛邊緣柔軟如梳子，能打散高速氣流。' },
      { en: 'Because it is so quiet, an owl can hear tiny movements on the ground below!', zh: '因為飛得如此安靜，貓頭鷹能清楚聽見下方地面的細微動靜！' }
    ],
    questions: [
      { q: 'How does an owl sound when it flies?', qZh: '貓頭鷹飛行時聽起來怎樣？', options: ['Almost completely quiet', 'Very loud like thunder', 'Like a fast train'], answer: 'Almost completely quiet' },
      { q: 'What is special about an owl’s wing feathers?', qZh: '貓頭鷹的翅膀羽毛有什麼特別？', options: ['They have soft comb-like edges', 'They are made of hard steel', 'They glow bright red'], answer: 'They have soft comb-like edges' },
      { q: 'Why does flying quietly help an owl?', qZh: '安靜飛行對貓頭鷹有什麼幫助？', options: ['It can hear tiny movements below', 'It can swim deeper', 'It can stay warm in summer'], answer: 'It can hear tiny movements below' }
    ]
  },

  // ---------- UNIT 9 (Vowel Teams) ----------
  {
    id: 'r09-daily',
    unitId: 'u09-teams',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '雨天搭火車與刷牙睡覺',
    titleEn: 'A Rainy Train Ride',
    focusWords: ['rain', 'train', 'coat', 'play', 'teeth'],
    lines: [
      { en: 'Rain drops tap on the window while we ride the fast train.', zh: '我們搭快車時，雨滴敲打著車窗。' },
      { en: 'We wear our dry rain coats when we step off the platform.', zh: '走下月台時，我們穿上乾爽的雨衣外套。' },
      { en: 'Inside the house, we play a quick card game before bedtime.', zh: '進屋後，我們在睡前玩了一場小紙牌遊戲。' },
      { en: 'Then we brush our teeth well and read for ten minutes.', zh: '接著我們好好刷牙，再看十分鐘書。' }
    ],
    questions: [
      { q: 'How are they traveling in the rain?', qZh: '下雨天他們搭什麼交通工具？', options: ['On a fast train', 'On a small boat', 'On a bicycle'], answer: 'On a fast train' },
      { q: 'What do they wear when they step off the train?', qZh: '下火車時他們穿了什麼？', options: ['Rain coats', 'Super capes', 'Swim shorts'], answer: 'Rain coats' },
      { q: 'What do they do before reading at bedtime?', qZh: '睡前看書之前他們做了什麼？', options: ['Brush their teeth', 'Wash a car', 'Fly a kite'], answer: 'Brush their teeth' }
    ]
  },
  {
    id: 'r09-fact',
    unitId: 'u09-teams',
    genreId: 'science',
    topicTag: '太空與科學',
    titleZh: '那麼重的鋼鐵大船為什麼不會沉？',
    titleEn: 'How Heavy Steel Ships Float',
    focusWords: ['boat', 'sea', 'ship', 'heavy'],
    lines: [
      { en: 'If you drop a solid steel nail into water, it sinks right away.', zh: '如果你把一根實心鋼釘丟進水裡，它會立刻沉下去。' },
      { en: 'So why does a giant steel ship float easily on the sea?', zh: '那為什麼巨大的鋼鐵大船卻能輕鬆浮在海面上？' },
      { en: 'A big boat is hollow and filled with tons of light air inside.', zh: '大船內部是中空的，裡面裝滿了大量很輕的空氣。' },
      { en: 'Its wide shape pushes away a huge amount of water, and the water pushes back up!', zh: '寬大的船身排開大量海水，海水也會給它一股強大的向上浮力！' }
    ],
    questions: [
      { q: 'What happens if you drop a solid steel nail in water?', qZh: '把實心鋼釘丟進水裡會怎樣？', options: ['It sinks right away', 'It flies into the sky', 'It turns into ice'], answer: 'It sinks right away' },
      { q: 'What fills the inside of a giant hollow ship?', qZh: '中空大船裡面充滿了什麼？', options: ['Tons of light air', 'Solid rocks', 'Only snow'], answer: 'Tons of light air' },
      { q: 'What pushes the wide boat back up?', qZh: '是什麼把寬大的船往上撐住？', options: ['The water it pushes away', 'The wind on a tree', 'Giant fish underneath'], answer: 'The water it pushes away' }
    ]
  },
  {
    id: 'r09-world',
    unitId: 'u09-teams',
    genreId: 'world',
    topicTag: '世界與歷史',
    titleZh: '日本子彈列車與鳥嘴的秘密',
    titleEn: 'Bullet Trains Inspired by a Bird',
    focusWords: ['train', 'fast', 'bird', 'noise'],
    lines: [
      { en: 'Japan’s bullet train is one of the fastest trains in the world.', zh: '日本新幹線是世界上最快的列車之一。' },
      { en: 'Years ago, the train made a loud boom every time it rushed out of a tunnel.', zh: '多年前，列車每次衝出隧道時都會發出巨大的音爆聲。' },
      { en: 'An engineer studied the kingfisher bird, which dives into water without a splash.', zh: '一位工程師研究了翠鳥，發現牠俯衝進水裡幾乎不濺水花。' },
      { en: 'He shaped the train’s nose like a kingfisher beak—making it quieter and even faster!', zh: '他把車頭設計成翠鳥的尖嘴形狀——結果列車更安靜、也跑得更快！' }
    ],
    questions: [
      { q: 'What problem did the early bullet train have?', qZh: '早期新幹線有什麼問題？', options: ['It made a loud boom leaving tunnels', 'It moved too slowly', 'It floated on the sea'], answer: 'It made a loud boom leaving tunnels' },
      { q: 'Which bird inspired the new train nose?', qZh: '哪種鳥啟發了新車頭的設計？', options: ['The kingfisher bird', 'A penguin', 'A chicken'], answer: 'The kingfisher bird' },
      { q: 'What happened after changing the train’s nose shape?', qZh: '改變車頭形狀後發生什麼事？', options: ['It became quieter and faster', 'It turned bright green', 'It stopped running'], answer: 'It became quieter and faster' }
    ]
  },

  // ---------- UNIT 10 (can / can't) ----------
  {
    id: 'r10-daily',
    unitId: 'u10-can',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '週末我們一起幫忙做什麼？',
    titleEn: 'Helping Together on Saturday',
    focusWords: ['cook', 'carry', 'draw', 'build', 'share'],
    lines: [
      { en: 'On Saturday morning, everyone helps get ready for our picnic.', zh: '週六早上，大家一起幫忙準備野餐。' },
      { en: 'Dad can cook sandwiches, and Sean can carry the fruit basket.', zh: '爸爸會做三明治，Sean 可以幫忙提水果籃。' },
      { en: 'Kadrian can draw a neat checklist so we do not forget cups or forks.', zh: 'Kadrian 可以畫一張整齊的清單，才不會忘記杯子或叉子。' },
      { en: 'At the park, we share lunch and build a mini fort with sticks.', zh: '到公園後，我們一起分享午餐，還用樹枝搭了迷你小基地。' }
    ],
    questions: [
      { q: 'What can Sean carry for the picnic?', qZh: 'Sean 可以幫忙提什麼去野餐？', options: ['The fruit basket', 'A giant whale', 'A heavy clock'], answer: 'The fruit basket' },
      { q: 'Why does Kadrian draw a checklist?', qZh: '為什麼 Kadrian 要畫一張清單？', options: ['So they do not forget cups or forks', 'To play a drum', 'To catch a frog'], answer: 'So they do not forget cups or forks' },
      { q: 'What do they build at the park?', qZh: '他們在公園裡搭了什麼？', options: ['A mini fort with sticks', 'A steel train', 'A brick shop'], answer: 'A mini fort with sticks' }
    ]
  },
  {
    id: 'r10-fact',
    unitId: 'u10-can',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '獵豹與企鵝的超能力對決',
    titleEn: 'What Cheetahs and Penguins Can Do',
    focusWords: ['fly', 'jump', 'climb', 'swim'],
    lines: [
      { en: 'Every animal has special skills that help it survive.', zh: '每種動物都有幫助自己生存的特殊本領。' },
      { en: 'A cheetah can run faster than a highway car—up to 110 kilometers per hour!', zh: '獵豹跑得比高速公路上的汽車還快——時速高達 110 公里！' },
      { en: 'Penguins are birds, yet they cannot fly in the sky at all.', zh: '企鵝是鳥類，但牠們完全不會在天空飛。' },
      { en: 'Instead, penguins can swim underwater like rockets to catch fish!', zh: '相反地，企鵝能在水下像火箭一樣飛速游泳抓魚！' }
    ],
    questions: [
      { q: 'How fast can a cheetah run?', qZh: '獵豹能跑多快？', options: ['Up to 110 km per hour', 'Slower than a crab', 'Only one step a minute'], answer: 'Up to 110 km per hour' },
      { q: 'Can penguins fly in the sky?', qZh: '企鵝會不會在天上飛？', options: ['No, they cannot fly', 'Yes, higher than owls', 'Only in summer'], answer: 'No, they cannot fly' },
      { q: 'What can penguins do like rockets?', qZh: '企鵝能像火箭一樣做什麼？', options: ['Swim underwater to catch fish', 'Climb tall trees', 'Jump over houses'], answer: 'Swim underwater to catch fish' }
    ]
  },

  // ---------- UNIT 11 (R-controlled) ----------
  {
    id: 'r11-daily',
    unitId: 'u11-rcontrol',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '暴風雨過後的星空',
    titleEn: 'After the Evening Storm',
    focusWords: ['storm', 'dark', 'star', 'north', 'first'],
    lines: [
      { en: 'First, a loud summer storm brought heavy rain for twenty minutes.', zh: '首先，一場大聲的夏季雷陣雨下了二十分鐘的大雨。' },
      { en: 'Then the clouds cleared away and the night sky turned dark and crisp.', zh: '接著雲層散開，夜空變得漆黑而清澈。' },
      { en: 'We stepped onto the balcony and spotted a bright star to the north.', zh: '我們走上陽台，在北方發現一顆明亮的星星。' },
      { en: 'Cool fresh air after a storm feels wonderful!', zh: '暴風雨過後涼爽清新的空氣感覺真棒！' }
    ],
    questions: [
      { q: 'How long did the summer storm last?', qZh: '這場夏季暴風雨下了多久？', options: ['Twenty minutes', 'Two whole days', 'Three seconds'], answer: 'Twenty minutes' },
      { q: 'Where did they spot a bright star?', qZh: '他們在哪個方向看到一顆亮星？', options: ['To the north', 'Inside the car', 'Under the fork'], answer: 'To the north' },
      { q: 'How did the air feel after the storm?', qZh: '暴風雨過後的空氣感覺如何？', options: ['Cool and fresh', 'Dry and dusty', 'Super hot'], answer: 'Cool and fresh' }
    ]
  },
  {
    id: 'r11-fact',
    unitId: 'u11-rcontrol',
    genreId: 'animals',
    topicTag: '動物與恐龍',
    titleZh: '暴龍的鋒利牙齒與現代鳥類',
    titleEn: 'T-Rex Teeth and Modern Birds',
    focusWords: ['sharp', 'bird', 'earth', 'first'],
    lines: [
      { en: 'A T-Rex walked on Earth around sixty-six million years ago.', zh: '暴龍大約在六千六百萬年前生活在地球上。' },
      { en: 'It had about sixty sharp teeth, each as big as a ripe banana!', zh: '牠大約有六十顆鋒利的牙齒，每一顆都跟一根熟香蕉一樣大！' },
      { en: 'When an old tooth broke, a brand-new sharp tooth grew in its place.', zh: '舊牙齒斷掉時，原位還會長出一顆全新的利牙。' },
      { en: 'Even cooler: scientists know that every modern bird is a living cousin of dinosaurs!', zh: '更酷的是：科學家證實，現代每一隻鳥類都是恐龍的活表親！' }
    ],
    questions: [
      { q: 'About how big was each T-Rex tooth?', qZh: '暴龍的每顆牙齒大約有多大？', options: ['As big as a banana', 'As tiny as an ant', 'As wide as a car'], answer: 'As big as a banana' },
      { q: 'What happened when a T-Rex broke a tooth?', qZh: '暴龍的牙齒斷掉時會發生什麼事？', options: ['A new sharp tooth grew back', 'It could never eat again', 'It visited a shop'], answer: 'A new sharp tooth grew back' },
      { q: 'Which living animals are cousins of dinosaurs?', qZh: '現在活著的哪種動物是恐龍的表親？', options: ['Modern birds', 'Ocean whales', 'Tree frogs'], answer: 'Modern birds' }
    ]
  },
  {
    id: 'r11-mystery',
    unitId: 'u11-rcontrol',
    genreId: 'mystery',
    topicTag: '生活小謎題',
    titleZh: '探險家的神奇指針：它是什麼？',
    titleEn: 'Explorer Riddle: What Guides You?',
    focusWords: ['north', 'star', 'dark', 'earth'],
    lines: [
      { en: 'I fit right in your hand and I never need a battery.', zh: '我剛好可以握在你的手裡，而且永遠不需要電池。' },
      { en: 'Even on a dark, cloudy night with zero stars, I know which way to go.', zh: '就算在漆黑、烏雲密布看不到星星的夜晚，我也知道方向。' },
      { en: 'Earth acts like a giant magnet, and my tiny needle always points north.', zh: '地球就像一塊巨大的磁鐵，我的小指針永遠指向北方。' },
      { en: 'Hikers and ship captains carry me—can you name this clever tool?', zh: '登山客和船長都會帶著我——你能說出這個聰明工具的名字嗎？' }
    ],
    questions: [
      { q: 'What tool is described in this riddle?', qZh: '這道謎題描述的是哪個工具？', options: ['A compass (指南針)', 'A fork', 'A drum'], answer: 'A compass (指南針)' },
      { q: 'Which direction does its needle always point?', qZh: '它的指針永遠指向哪個方向？', options: ['North', 'Down into water', 'Toward a car'], answer: 'North' },
      { q: 'Does it need a battery to work?', qZh: '它需要電池才能運作嗎？', options: ['No, Earth’s magnet moves it', 'Yes, ten batteries', 'Only in winter'], answer: 'No, Earth’s magnet moves it' }
    ]
  },

  // ---------- UNIT 12 (oo / ou / oi) ----------
  {
    id: 'r12-daily',
    unitId: 'u12-diphthongs',
    genreId: 'daily',
    topicTag: '日常對話',
    titleZh: '看書、雲朵與窗外聲響',
    titleEn: 'A Quiet Reading Afternoon',
    focusWords: ['book', 'cloud', 'house', 'sound', 'noise', 'food'],
    lines: [
      { en: 'I am sitting in our cozy house reading a space book.', zh: '我正坐在舒適的家裡看一本太空書。' },
      { en: 'Outside the window, a giant white cloud is drifting slowly past.', zh: '窗外一朵巨大的白雲正慢慢飄過。' },
      { en: 'Suddenly I hear a friendly sound from the kitchen—dinner food is simmering!', zh: '突然我聽到廚房傳來親切的聲響——晚餐正在小火慢燉！' },
      { en: 'Reading for fifteen minutes every day makes English feel natural.', zh: '每天閱讀十五分鐘，讓英文感覺越來越自然。' }
    ],
    questions: [
      { q: 'What kind of book is the child reading?', qZh: '孩子正在看哪一類的書？', options: ['A space book', 'A math test', 'A car manual'], answer: 'A space book' },
      { q: 'What is drifting past the window?', qZh: '窗外有什麼正慢慢飄過？', options: ['A giant white cloud', 'A red ship', 'A shiny coin'], answer: 'A giant white cloud' },
      { q: 'Where is the friendly sound coming from?', qZh: '親切的聲音是從哪裡傳來的？', options: ['The kitchen', 'The moon', 'The park path'], answer: 'The kitchen' }
    ]
  },
  {
    id: 'r12-fact',
    unitId: 'u12-diphthongs',
    genreId: 'science',
    topicTag: '太空與科學',
    titleZh: '月球上的腳印為什麼永遠不會消失？',
    titleEn: 'Footprints on the Moon',
    focusWords: ['moon', 'sound', 'cloud', 'point'],
    lines: [
      { en: 'In 1969, astronauts walked on the dusty ground of the moon.', zh: '1969 年，太空人踏上了佈滿塵土的月球表面。' },
      { en: 'Amazingly, their boot footprints are still right there today!', zh: '驚人的是，他們的靴子腳印直到今天都還留在原地！' },
      { en: 'The moon has no air, no clouds, no wind, and no rain to blow dust away.', zh: '月球上沒有空氣、沒有雲、沒有風，也沒有雨可以把灰塵吹散。' },
      { en: 'Without air, there is also zero sound on the moon—everything is completely silent!', zh: '因為沒有空氣，月球上也沒有任何聲音——一切都是完全寂靜的！' }
    ],
    questions: [
      { q: 'Are the 1969 astronaut footprints still on the moon?', qZh: '1969 年太空人的腳印現在還在月球上嗎？', options: ['Yes, they are still there', 'No, rain washed them away', 'No, birds covered them'], answer: 'Yes, they are still there' },
      { q: 'Why do footprints stay on the moon for so long?', qZh: '為什麼腳印能在月球上保留這麼久？', options: ['There is no wind or rain on the moon', 'The moon is made of solid wood', 'Robots paint them daily'], answer: 'There is no wind or rain on the moon' },
      { q: 'Why is there zero sound on the moon?', qZh: '為什麼月球上完全沒有聲音？', options: ['Because there is no air', 'Because it is too dark', 'Because it is too cold'], answer: 'Because there is no air' }
    ]
  }
];

export function getReadingsForUnit(unitId) {
  return READINGS.filter((r) => r.unitId === unitId);
}

export function getReadingById(id) {
  return READINGS.find((r) => r.id === id) || READINGS[0];
}
