// =========================================================
// Everyday English Studio V4 — Kid-Friendly Phonics Coach, Glossary & Matcher
// - 100% Kid-readable physical mouth/tongue cues (ZERO adult IPA symbols!)
// - Color-coded phonics word renderer for the 12-Word Tactile Wall
// - Homophone equivalence & minimal-pair confusion coaching
// =========================================================

export const PHONEME_HINTS = {
  a: {
    type: 'va',
    cue: '🍎 大嘴巴短 a：像要咬一大口蘋果，嘴巴張到最大、下巴往下掉！（試唸：pan, bat）'
  },
  e: {
    type: 've',
    cue: '😊 微笑嘴短 e：嘴巴只開一點點，嘴角往兩邊微微笑，短短唸一聲！（試唸：pen, bed）'
  },
  i: {
    type: 'v',
    cue: '🐭 小短音 i：嘴唇放鬆扁扁的，像小老鼠短促唸一聲「ㄧ」！（試唸：pig, sit）'
  },
  o: {
    type: 'v',
    cue: '😮 圓嘴巴短 o：像看牙醫張圓嘴巴「ㄚ—」，下巴往下打開！（試唸：box, hot）'
  },
  u: {
    type: 'v',
    cue: '😮‍💨 輕短音 u：肚子輕輕推一下，從喉嚨短短發出「ㄜ」！（試唸：sun, cup）'
  },
  sh: {
    type: 'd',
    cue: '🤫 安靜音 sh：嘴唇微微往前嘟，像請大家安靜一樣長長吹氣「噓——」（試唸：ship, fish）'
  },
  ch: {
    type: 'd',
    cue: '🚂 小火車 ch：舌尖頂住上顎再短促噴一口氣「ㄑㄩ！」不能拖長喔（試唸：chip, lunch）'
  },
  th: {
    type: 'd',
    cue: '👅 小舌頭 th：把舌頭尖尖輕輕夾在上下牙齒中間吹氣，千萬別縮回去唸成 s 喔！（試唸：thin, bath）'
  },
  wh: {
    type: 'd',
    cue: '🕯️ 吹蠟燭 wh：嘴唇嘟成小圓圈，輕輕吹氣滑出去（試唸：whale, white）'
  },
  ck: {
    type: 'd',
    cue: '🥁 俐落音 ck：c 跟 k 合體只發一次乾脆的「ㄎ」音，不要唸兩次喔！（試唸：duck, clock）'
  },
  ng: {
    type: 'd',
    cue: '🔔 鼻音鐘 ng：嘴巴微開、舌根抬起來，讓鼻子嗡嗡震動收尾（試唸：king, sing）'
  },
  ph: {
    type: 'd',
    cue: '💨 變身音 ph：p 跟 h 手牽手，變身成上牙輕碰下唇吹氣的 f 音！（試唸：photo, dolphin）'
  },
  ai: {
    type: 'm',
    cue: '🅰️ 長音組 ai：兩個母音走在一起，前面帶頭大聲唸字母 A 的名字！（試唸：rain, train）'
  },
  ay: {
    type: 'm',
    cue: '🅰️ 字尾長音 ay：排在單字尾巴，一樣拉長唸字母 A 的名字！（試唸：play, day）'
  },
  ee: {
    type: 'm',
    cue: '😁 微笑長音 ee：兩個 e 手牽手，嘴角拉開長長唸字母 E 的名字！（試唸：tree, teeth）'
  },
  ea: {
    type: 'm',
    cue: '🍵 長音組 ea：e 跟 a 在一起，通常拉長唸字母 E 的名字！（試唸：leaf, sea）'
  },
  oa: {
    type: 'm',
    cue: '⭕ 圓圈長音 oa：嘴巴嘟成圓圈圈，拉長唸字母 O 的名字！（試唸：boat, coat）'
  },
  ow: {
    type: 'm',
    cue: '❄️ 雙變音 ow：有時唸圓圓的長音 O（snow），有時唸大嘴變圓嘴「ㄠ」（cow, owl）！'
  },
  ar: {
    type: 'm',
    cue: '🏴‍☠️ 海盜捲舌 ar：先張大嘴再把舌頭捲起來，像海盜喊 Arrr！（試唸：star, car）'
  },
  er: {
    type: 'm',
    cue: '🌀 輕捲舌 er：嘴巴放鬆微開，把舌頭輕輕捲起來收尾（試唸：water, winter）'
  },
  ir: {
    type: 'm',
    cue: '🐦 小鳥捲舌 ir：跟 er 發音一模一樣，把舌頭捲起來唸！（試唸：bird, girl）'
  },
  or: {
    type: 'm',
    cue: '🎺 小喇叭 or：嘴巴嘟圓加上捲舌頭！（試唸：fork, storm）'
  },
  ur: {
    type: 'm',
    cue: '🐢 烏龜捲舌 ur：也跟 er 同音，嘴巴放鬆捲起舌頭唸！（試唸：turn, turtle）'
  },
  oo: {
    type: 'm',
    cue: '🌙 雙胞胎 oo：有拉長嘟嘴的「嗚——」（moon），也有短促放鬆的「ㄨ」（book）！'
  },
  ou: {
    type: 'm',
    cue: '😮 滑動音 ou：嘴巴從大大的「ㄚ」滑到圓圓的「ㄨ」，像喊痛 Ouch！（試唸：cloud, house）'
  },
  oi: {
    type: 'm',
    cue: '🪙 滑動音 oi：嘴巴從圓圓的「ㄛ」滑向微笑「ㄧ」（試唸：coin, point）'
  },
  oy: {
    type: 'm',
    cue: '🧸 字尾滑音 oy：排在字尾跟 oi 同音，圓嘴滑向微笑「ㄛㄧ」（試唸：boy, toy）'
  },
  au: {
    type: 'm',
    cue: '😮 圓口音 au / aw：下巴往下張圓嘴巴唸「ㄛ—」（試唸：draw, sauce）'
  },
  aw: {
    type: 'm',
    cue: '😮 圓口音 aw：嘴巴圓圓打開唸「ㄛ—」（試唸：draw, straw）'
  },
  es: {
    type: 'd',
    cue: '➕ 複數尾巴 -es：遇到 s / sh / ch / x 結尾時，多唸一拍輕輕的「ɪz」（試唸：boxes, dishes）'
  }
};

export const EXTRA_GLOSSARY = {
  i: { zh: '我' },
  you: { zh: '你／你們' },
  he: { zh: '他' },
  she: { zh: '她' },
  it: { zh: '它' },
  we: { zh: '我們' },
  they: { zh: '他們／牠們' },
  my: { zh: '我的' },
  your: { zh: '你的' },
  his: { zh: '他的' },
  her: { zh: '她的' },
  our: { zh: '我們的' },
  is: { zh: '是' },
  am: { zh: '是（搭配 I）' },
  are: { zh: '是（搭配 you/複數）' },
  can: { zh: '會／能夠' },
  cannot: { zh: '不會／不能' },
  has: { zh: '有（單數）' },
  have: { zh: '有' },
  do: { zh: '做／助動詞' },
  does: { zh: '做／助動詞' },
  not: { zh: '不／沒有' },
  yes: { zh: '是的' },
  no: { zh: '不／沒有' },
  a: { zh: '一個' },
  an: { zh: '一個（母音前）' },
  the: { zh: '這個／那個' },
  in: { zh: '在⋯裡面' },
  on: { zh: '在⋯上面' },
  at: { zh: '在' },
  to: { zh: '往／到' },
  up: { zh: '向上' },
  go: { zh: '去／走' },
  by: { zh: '在⋯旁邊' },
  and: { zh: '和' },
  or: { zh: '或者' },
  but: { zh: '但是' },
  with: { zh: '和⋯一起／用' },
  from: { zh: '從' },
  into: { zh: '進入' },
  some: { zh: '一些' },
  many: { zh: '許多' },
  very: { zh: '非常' },
  under: { zh: '在⋯下面' },
  over: { zh: '在⋯上方／超過' },
  about: { zh: '關於／大約' },
  after: { zh: '在⋯之後' },
  before: { zh: '在⋯之前' },
  near: { zh: '靠近' },
  here: { zh: '這裡' },
  there: { zh: '那裡' },
  where: { zh: '哪裡' },
  what: { zh: '什麼' },
  who: { zh: '誰' },
  how: { zh: '如何／多麼' },
  why: { zh: '為什麼' },
  mom: { zh: '媽媽' },
  dad: { zh: '爸爸' },
  cat: { zh: '貓咪' },
  cats: { zh: '貓咪（複數）' },
  dogs: { zh: '小狗（複數）' },
  hen: { zh: '母雞' },
  fox: { zh: '狐狸' },
  wet: { zh: '濕的' },
  ten: { zh: '十' },
  six: { zh: '六' },
  one: { zh: '一' },
  two: { zh: '二' },
  three: { zh: '三' },
  four: { zh: '四' },
  five: { zh: '五' },
  bus: { zh: '公車' },
  mud: { zh: '泥巴' },
  hug: { zh: '擁抱' },
  mug: { zh: '馬克杯' },
  cap: { zh: '鴨舌帽' },
  hat: { zh: '帽子' },
  map: { zh: '地圖' },
  jam: { zh: '果醬' },
  sad: { zh: '難過的' },
  glad: { zh: '開心的' },
  happy: { zh: '快樂的' },
  good: { zh: '好的' },
  nice: { zh: '美好的' },
  blue: { zh: '藍色的' },
  green: { zh: '綠色的' },
  pink: { zh: '粉紅色的' },
  milk: { zh: '牛奶' },
  soup: { zh: '湯' },
  rice: { zh: '米飯' },
  sky: { zh: '天空' },
  park: { zh: '公園' },
  sand: { zh: '沙子' },
  pond: { zh: '池塘' },
  zoo: { zh: '動物園' },
  water: { zh: '水' },
  ocean: { zh: '海洋' },
  deep: { zh: '深的' },
  light: { zh: '光／輕的' },
  glow: { zh: '發光' },
  night: { zh: '夜晚' },
  sleep: { zh: '睡覺' },
  cave: { zh: '洞穴' },
  hang: { zh: '倒掛／懸掛' },
  upside: { zh: '倒立的' },
  down: { zh: '向下' },
  dinosaur: { zh: '恐龍' },
  fossil: { zh: '化石' },
  stone: { zh: '石頭' },
  museum: { zh: '博物館' },
  steel: { zh: '鋼鐵' },
  heavy: { zh: '重的' },
  float: { zh: '漂浮' },
  hollow: { zh: '中空的' },
  inside: { zh: '裡面' },
  cheetah: { zh: '獵豹' },
  penguin: { zh: '企鵝' },
  feather: { zh: '羽毛' },
  feathers: { zh: '羽毛（複數）' },
  silent: { zh: '無聲的' },
  hunter: { zh: '獵手' },
  wind: { zh: '風' },
  astronaut: { zh: '太空人' },
  astronauts: { zh: '太空人（複數）' },
  footprint: { zh: '腳印' },
  footprints: { zh: '腳印（複數）' },
  million: { zh: '百萬' },
  planet: { zh: '行星' },
  space: { zh: '太空' },
  kitchen: { zh: '廚房' },
  table: { zh: '桌子' },
  dinner: { zh: '晚餐' },
  lunch: { zh: '午餐' },
  breakfast: { zh: '早餐' },
  school: { zh: '學校' },
  pencil: { zh: '鉛筆' },
  beach: { zh: '海灘' },
  jacket: { zh: '外套' },
  please: { zh: '請' },
  thank: { zh: '謝謝' },
  thanks: { zh: '謝謝' },
  need: { zh: '需要' },
  want: { zh: '想要' },
  look: { zh: '看' },
  find: { zh: '找到' },
  help: { zh: '幫忙' },
  open: { zh: '打開' },
  close: { zh: '關上' },
  pass: { zh: '遞給' },
  hungry: { zh: '肚子餓的' },
  thirsty: { zh: '口渴的' },
  strong: { zh: '強壯的' },
  giant: { zh: '巨大的' },
  length: { zh: '長度' },
  mouth: { zh: '嘴巴' },
  wings: { zh: '翅膀（複數）' },
  hands: { zh: '雙手' },
  feet: { zh: '雙腳' },
  years: { zh: '年' },
  today: { zh: '今天' },
  outside: { zh: '外面' }
};

// True spoken homophones in American English (identical IPA in blind listening!)
export const HOMOPHONE_GROUPS = [
  ['sea', 'see', 'c'],
  ['sun', 'son'],
  ['two', 'to', 'too', '2'],
  ['one', 'won', '1'],
  ['three', '3'],
  ['four', 'for', '4'],
  ['eight', 'ate', '8'],
  ['eye', 'i'],
  ['red', 'read'],
  ['hear', 'here'],
  ['meat', 'meet'],
  ['wood', 'would'],
  ['no', 'know'],
  ['right', 'write'],
  ['hour', 'our'],
  ['night', 'knight'],
  ['sail', 'sale'],
  ['tail', 'tale'],
  ['mail', 'male'],
  ['week', 'weak'],
  ['blue', 'blew'],
  ['new', 'knew'],
  ['by', 'buy', 'bye'],
  ['there', 'their', 'theyre'],
  ['wear', 'where'],
  ['be', 'bee', 'b'],
  ['in', 'inn'],
  ['ant', 'aunt'],
  ['road', 'rode'],
  ['hole', 'whole'],
  ['pair', 'pear'],
  ['flour', 'flower']
];

const HOMOPHONE_MAP = (() => {
  const m = new Map();
  for (const grp of HOMOPHONE_GROUPS) {
    for (const w of grp) m.set(w, grp);
  }
  return m;
})();

export function areWordsPhoneticMatch(expectedRaw, heardRaw) {
  const exp = (expectedRaw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const got = (heardRaw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!exp || !got) return false;
  if (exp === got) return true;
  const grp = HOMOPHONE_MAP.get(exp);
  if (grp && grp.includes(got)) return true;
  return false;
}

// Pinpoint exact phonetic confusion when blind AI hears a near-miss minimal pair!
export function diagnosePhoneticConfusion(expectedRaw, heardWords = []) {
  const exp = (expectedRaw || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!exp || !heardWords.length) return '';

  const candidates = heardWords
    .map((w) => (w || '').toLowerCase().replace(/[^a-z]/g, ''))
    .filter((w) => w && !areWordsPhoneticMatch(exp, w));

  for (const got of candidates) {
    if (exp.includes('a') && exp.replace('a', 'e') === got) {
      return `把「${exp}」唸得像「${got}」囉！記得大嘴巴短 a 要像咬大蘋果一樣，把下巴往下張大喔。`;
    }
    if (exp.includes('e') && exp.replace('e', 'a') === got) {
      return `把「${exp}」唸得像「${got}」囉！微笑嘴短 e 嘴巴只要開一點點、嘴角微微笑就好。`;
    }
    if (exp.includes('i') && (exp.replace('i', 'e') === got || exp.replace('i', 'a') === got)) {
      return `「${exp}」中間是短短扁扁的短 i，剛剛聽起來偏向「${got}」了。`;
    }

    if (exp.includes('th')) {
      const thSubs = ['s', 'z', 'f', 't', 'd', 'ss'];
      if (thSubs.some((sub) => exp.replace('th', sub) === got)) {
        return `「${exp}」有探頭音 th（系統聽成了「${got}」），記得把舌頭尖尖輕夾在牙齒中間吹氣喔！`;
      }
    }

    if (exp.includes('sh') && (exp.replace('sh', 'ch') === got || exp.replace('sh', 's') === got)) {
      return `「${exp}」是 sh 嘟嘴長長吹氣「噓——」，不要唸成短促的「${got}」喔！`;
    }
    if (exp.includes('ch') && (exp.replace('ch', 'sh') === got || exp.replace('ch', 'c') === got)) {
      return `「${exp}」是小火車 ch 短促噴一口氣，不要拖長變成「${got}」喔！`;
    }

    if (exp.endsWith('e') && exp.slice(0, -1) === got) {
      return `「${exp}」字尾有不發音的魔法 e，前面的母音要拉長唸字母本來的名字，不然會聽成短音「${got}」喔！`;
    }

    if (exp.length >= 3 && exp.startsWith(got) && exp.length - got.length <= 2) {
      return `「${exp}」尾巴的收音（-${exp.slice(got.length)}）要輕輕唸出來，不然聽起來像「${got}」喔！`;
    }
  }
  return '';
}

export function classifyChunk(chunk) {
  const c = (chunk || '').toLowerCase();
  if (c === 'a') return 'va';
  if (c === 'e') return 've';
  if (['i', 'o', 'u'].includes(c)) return 'v';
  if (['sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph', 'es'].includes(c)) return 'd';
  if (['ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'ar', 'er', 'ir', 'or', 'ur', 'oo', 'ou', 'oi', 'oy', 'au', 'aw'].includes(c)) {
    return 'm';
  }
  return 'c';
}

function isConsonantLeEnding(chunks, idx) {
  if (idx !== chunks.length - 1 || chunks[idx] !== 'e' || idx < 2) return false;
  if (chunks[idx - 1] !== 'l') return false;
  const beforeL = chunks[idx - 2] || '';
  return beforeL.length >= 2 || !['a', 'e', 'i', 'o', 'u'].includes(beforeL);
}

export function autoChunkWord(cleanWord) {
  const patterns = [
    'sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph',
    'ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'oo', 'ou', 'oi', 'oy', 'au', 'aw',
    'ar', 'er', 'ir', 'or', 'ur', 'll', 'ss', 'ff', 'tt', 'pp', 'bb', 'dd', 'gg', 'rr', 'mm', 'nn'
  ];
  const rawChunks = [];
  let i = 0;
  while (i < cleanWord.length) {
    const pair = cleanWord.slice(i, i + 2);
    if (patterns.includes(pair)) {
      rawChunks.push(pair);
      i += 2;
    } else {
      rawChunks.push(cleanWord[i]);
      i += 1;
    }
  }

  return rawChunks.map((text, idx) => {
    const isLe = isConsonantLeEnding(rawChunks, idx);
    const isSilentMagicE =
      !isLe &&
      text === 'e' &&
      idx === rawChunks.length - 1 &&
      cleanWord.length >= 4 &&
      !['a', 'e', 'i', 'o', 'u'].includes(rawChunks[idx - 1]) &&
      /[aeiou]/.test(cleanWord.slice(0, -1));

    if (isLe) {
      return {
        text,
        type: 'c',
        hint: '✨ 字尾 -le：e 不單獨發音，只要輕輕把舌尖頂上去唸出 l 尾音就可以囉！'
      };
    }
    if (isSilentMagicE) {
      return {
        text,
        type: 'm',
        hint: '🪄 魔法安靜 e：自己在字尾不發聲音，但會施魔法讓前面的母音大聲唸出字母本名！'
      };
    }
    return {
      text,
      type: classifyChunk(text),
      hint: PHONEME_HINTS[text]?.cue || ''
    };
  });
}

export function analyzeWordPhonics(rawWord, unitWordMap = {}, level = 'lv1') {
  const clean = (rawWord || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return null;

  const known = unitWordMap[clean];
  const extra = EXTRA_GLOSSARY[clean];

  let chunks;
  if (known && Array.isArray(known.chunks) && known.chunks.length) {
    chunks = known.chunks.map((text, idx) => {
      const isLe = isConsonantLeEnding(known.chunks, idx);
      const isSilentE =
        !isLe &&
        text === 'e' &&
        idx === known.chunks.length - 1 &&
        known.chunks.length >= 4 &&
        !['a', 'e', 'i', 'o', 'u'].includes(known.chunks[idx - 1]);
      if (isLe) {
        return {
          text,
          type: 'c',
          hint: '✨ 字尾 -le：e 不單獨發音，只要輕輕把舌尖頂上去唸出 l 尾音就可以囉！'
        };
      }
      if (isSilentE) {
        return {
          text,
          type: 'm',
          hint: '🪄 魔法安靜 e：自己在字尾不發聲音，但會施魔法讓前面的母音大聲唸出字母本名！'
        };
      }
      return {
        text,
        type: classifyChunk(text),
        hint: PHONEME_HINTS[text]?.cue || ''
      };
    });
  } else {
    chunks = autoChunkWord(clean);
  }

  const mainHint =
    chunks.find((c) => c.hint)?.hint ||
    '點點看上面的彩色音素積木看發音動作，再點下方 0.75x 或 0.5x 慢速聽老師怎麼連起來唸！';

  const exampleText =
    level === 'lv1' ? known?.easyExample || known?.example || '' : known?.example || known?.easyExample || '';

  return {
    word: clean,
    zh: known?.zh || extra?.zh || '',
    example: exampleText,
    chunks,
    mainHint
  };
}

// Render color-coded phonics chunks directly inside word cards (Youth Studio visual aid!)
export function renderColoredWordHtml(wordObj) {
  const raw = typeof wordObj === 'string' ? wordObj : wordObj?.word || '';
  const chunks =
    Array.isArray(wordObj?.chunks) && wordObj.chunks.length
      ? wordObj.chunks
      : autoChunkWord(raw.toLowerCase()).map((c) => c.text);

  return chunks
    .map((ch, idx) => {
      const isLe = isConsonantLeEnding(chunks, idx);
      const isSilentE =
        !isLe &&
        ch === 'e' &&
        idx === chunks.length - 1 &&
        chunks.length >= 4 &&
        !['a', 'e', 'i', 'o', 'u'].includes(chunks[idx - 1]);
      const t = isSilentE ? 'm' : isLe ? 'c' : classifyChunk(ch);
      if (t === 'c') return `<span class="wc-seg wc-c">${ch}</span>`;
      return `<span class="wc-seg wc-${t}">${ch}</span>`;
    })
    .join('');
}
