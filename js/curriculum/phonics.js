// =========================================================
// Everyday English Studio V3 — Phonics Decoder, Glossary & Phonetic Matcher
// Supports Word X-Ray breakdown, Homophone Equivalence & Minimal-Pair Coaching
// =========================================================

export const PHONEME_HINTS = {
  a: { type: 'va', cue: '短 a：嘴巴張大、下巴往下，發出響亮的 /æ/（如 pan, bat）。', tts: 'a, as in apple' },
  e: { type: 've', cue: '短 e：嘴角微往兩側拉開，半開短短發出 /ɛ/（如 pen, bed）。', tts: 'eh, as in egg' },
  i: { type: 'v', cue: '短 i：嘴唇放鬆，短促唸出 /ɪ/（如 pig, sit）。', tts: 'ih, as in igloo' },
  o: { type: 'v', cue: '短 o：嘴巴圓圓打開，發出 /ɑ/（如 box, hot）。', tts: 'aw, as in octopus' },
  u: { type: 'v', cue: '短 u：放鬆由喉部輕發 /ʌ/（如 sun, cup）。', tts: 'uh, as in umbrella' },
  sh: { type: 'd', cue: 'sh：雙唇微微往前嘟，連續吹氣「噓—」（如 ship, fish）。', tts: 'shhh, as in ship' },
  ch: { type: 'd', cue: 'ch：舌尖頂上顎再短促爆出氣音（如 chip, chest）。', tts: 'ch, as in chip' },
  th: { type: 'd', cue: 'th：舌尖輕輕伸到上下齒間吹氣，不要唸成 s 或 z（如 thin, this）。', tts: 'th, as in thin' },
  wh: { type: 'd', cue: 'wh：雙唇圓起輕輕送氣的 w（如 whale, white）。', tts: 'wh, as in whale' },
  ck: { type: 'd', cue: 'ck：兩個字母合起來只發一個短促 /k/（如 duck, rock）。', tts: 'k, as in duck' },
  ng: { type: 'd', cue: 'ng：舌根上抬帶出鼻音收尾（如 king, wing）。', tts: 'ng, as in king' },
  ai: { type: 'm', cue: 'ai：母音組合唸長音 /eɪ/（如 rain, train）。', tts: 'ay, as in rain' },
  ay: { type: 'm', cue: 'ay：在字尾唸長音 /eɪ/（如 play, day）。', tts: 'ay, as in play' },
  ee: { type: 'm', cue: 'ee：雙唇微微笑拉長唸 /iː/（如 tree, teeth）。', tts: 'ee, as in tree' },
  ea: { type: 'm', cue: 'ea：常見長母音 /iː/（如 leaf, sea）。', tts: 'ee, as in leaf' },
  oa: { type: 'm', cue: 'oa：雙唇圓起拉長唸 /oʊ/（如 boat, coat）。', tts: 'oh, as in boat' },
  ow: { type: 'm', cue: 'ow：可唸長音 /oʊ/（snow）或雙母音 /aʊ/（owl）。', tts: 'oh, as in snow' },
  ar: { type: 'm', cue: 'ar：開口加上捲舌 /ɑːr/（如 star, sharp）。', tts: 'ar, as in star' },
  er: { type: 'm', cue: 'er：放鬆捲舌 /ɜːr/（如 water, faster）。', tts: 'er, as in her' },
  ir: { type: 'm', cue: 'ir：與 er 同音 /ɜːr/（如 bird, first）。', tts: 'er, as in bird' },
  or: { type: 'm', cue: 'or：圓唇捲舌 /ɔːr/（如 fork, storm）。', tts: 'or, as in fork' },
  ur: { type: 'm', cue: 'ur：與 er 同音 /ɜːr/（如 turn, burn）。', tts: 'er, as in turn' },
  oo: { type: 'm', cue: 'oo：雙唇嘟圓唸長音 /uː/（moon）或短音 /ʊ/（book）。', tts: 'oo, as in moon' },
  ou: { type: 'm', cue: 'ou：雙母音由大嘴滑向圓嘴 /aʊ/（如 house, cloud）。', tts: 'ow, as in house' },
  oi: { type: 'm', cue: 'oi：圓嘴滑向微笑 /ɔɪ/（如 coin, point）。', tts: 'oy, as in coin' }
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
  ['week', 'weak'],
  ['blue', 'blew'],
  ['by', 'buy', 'bye'],
  ['there', 'their', 'theyre'],
  ['wear', 'where'],
  ['be', 'bee', 'b'],
  ['in', 'inn'],
  ['ant', 'aunt'],
  ['road', 'rode'],
  ['hole', 'whole'],
  ['pair', 'pear']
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
    // 1. Short 'a' vs Short 'e' minimal pairs (pan/pen, bad/bed, bat/bet, pat/pet, man/men, bag/beg)
    if (exp.includes('a') && exp.replace('a', 'e') === got) {
      return `把「${exp}」唸得像「${got}」囉！短母音 a 嘴巴要張得更大、下巴往下壓。`;
    }
    if (exp.includes('e') && exp.replace('e', 'a') === got) {
      return `把「${exp}」唸得像「${got}」囉！短母音 e 嘴角微拉微笑即可，嘴巴別張太大。`;
    }
    if (exp.includes('i') && (exp.replace('i', 'e') === got || exp.replace('i', 'a') === got)) {
      return `「${exp}」中間是短促放鬆的短 i，剛剛聽起來偏向「${got}」了。`;
    }

    // 2. 'th' substituted with s / z / f / t / d (thin->sin/fin/tin, path->pass, that->sat/dat)
    if (exp.includes('th')) {
      const thSubs = ['s', 'z', 'f', 't', 'd', 'ss'];
      if (thSubs.some((sub) => exp.replace('th', sub) === got)) {
        return `「${exp}」有咬舌音 th（盲聽聽成了「${got}」），記得把舌尖輕伸到上下牙齒間吹氣喔！`;
      }
    }

    // 3. 'sh' vs 'ch' vs 's' (ship<->chip/sip, shop<->chop, dish<->ditch)
    if (exp.includes('sh') && (exp.replace('sh', 'ch') === got || exp.replace('sh', 's') === got)) {
      return `「${exp}」是 sh 雙唇微嘟連續吹氣「噓—」，不要唸成短促的「${got}」喔！`;
    }
    if (exp.includes('ch') && (exp.replace('ch', 'sh') === got || exp.replace('ch', 'c') === got)) {
      return `「${exp}」是 ch 舌尖頂上顎短促噴氣，不要拖長變成「${got}」喔！`;
    }

    // 4. Magic E vs short vowel (cape<->cap, kite<->kit, cube<->cup, bone<->bon)
    if (exp.endsWith('e') && exp.slice(0, -1) === got) {
      return `「${exp}」字尾有魔法 e，前面的母音要拉長唸字母本音，不然會聽成短音「${got}」喔！`;
    }

    // 5. Missing final consonant or plural -s/-es (bed->be, pens->pen, boxes->box, fast->fas)
    if (exp.length >= 3 && exp.startsWith(got) && exp.length - got.length <= 2) {
      return `「${exp}」的字尾收音（-${exp.slice(got.length)}）要清楚帶出來，不然聽起來像「${got}」喔！`;
    }
  }
  return '';
}

export function classifyChunk(chunk) {
  const c = (chunk || '').toLowerCase();
  if (c === 'a') return 'va';
  if (c === 'e') return 've';
  if (['i', 'o', 'u'].includes(c)) return 'v';
  if (['sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph'].includes(c)) return 'd';
  if (['ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'ar', 'er', 'ir', 'or', 'ur', 'oo', 'ou', 'oi', 'oy'].includes(c)) return 'm';
  return 'c';
}

export function autoChunkWord(cleanWord) {
  const patterns = [
    'sh', 'ch', 'th', 'wh', 'ck', 'ng', 'ph',
    'ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'oo', 'ou', 'oi', 'oy',
    'ar', 'er', 'ir', 'or', 'ur', 'll', 'ss', 'ff', 'tt', 'pp'
  ];
  const chunks = [];
  let i = 0;
  while (i < cleanWord.length) {
    const pair = cleanWord.slice(i, i + 2);
    if (patterns.includes(pair)) {
      chunks.push({
        text: pair,
        type: classifyChunk(pair),
        hint: PHONEME_HINTS[pair]?.cue || ''
      });
      i += 2;
    } else {
      const ch = cleanWord[i];
      const isSilentMagicE =
        ch === 'e' &&
        i === cleanWord.length - 1 &&
        cleanWord.length >= 4 &&
        !/[aeiou]/.test(cleanWord[i - 1]) &&
        /[aeiou]/.test(cleanWord.slice(0, i - 1));
      chunks.push({
        text: ch,
        type: isSilentMagicE ? 'm' : classifyChunk(ch),
        hint: isSilentMagicE
          ? '字尾不發音的魔法 e，讓前面的母音拉長唸出字母本音。'
          : PHONEME_HINTS[ch]?.cue || ''
      });
      i += 1;
    }
  }
  return chunks;
}

export function analyzeWordPhonics(rawWord, unitWordMap = {}, level = 'lv1') {
  const clean = (rawWord || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return null;

  const known = unitWordMap[clean];
  const extra = EXTRA_GLOSSARY[clean];

  let chunks;
  if (known && Array.isArray(known.chunks)) {
    chunks = known.chunks.map((text, idx) => {
      const isSilentE =
        text === 'e' &&
        idx === known.chunks.length - 1 &&
        known.chunks.length >= 4 &&
        !['a', 'e', 'i', 'o', 'u'].includes(known.chunks[idx - 1]);
      return {
        text,
        type: isSilentE ? 'm' : classifyChunk(text),
        hint: isSilentE
          ? '字尾不發音的魔法 e，讓前面的母音唸長音。'
          : PHONEME_HINTS[text]?.cue || ''
      };
    });
  } else {
    chunks = autoChunkWord(clean);
  }

  const mainHint =
    chunks.find((c) => c.hint)?.hint ||
    '點擊上方音素方塊查看規則，並搭配下方 0.75x / 0.5x 聽完整連讀發音。';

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
