// =========================================================
// Everyday English Studio V2 — Phonics Decoder & Word Glossary
// Supports Word X-Ray breakdown for every built-in or AI word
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
  // Common everyday & science-fact words beyond the 12 units
  the: { zh: '這個／那個' },
  and: { zh: '和' },
  with: { zh: '和⋯一起／用' },
  from: { zh: '從' },
  into: { zh: '進入／變成' },
  some: { zh: '一些' },
  many: { zh: '許多' },
  very: { zh: '非常' },
  under: { zh: '在⋯下面' },
  over: { zh: '在⋯上方／超過' },
  about: { zh: '關於／大約' },
  after: { zh: '在⋯之後' },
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
  quiet: { zh: '安靜的' },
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
  desk: { zh: '書桌' },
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
  share: { zh: '分享' },
  ready: { zh: '準備好的' },
  hungry: { zh: '肚子餓的' },
  thirsty: { zh: '口渴的' },
  strong: { zh: '強壯的' },
  giant: { zh: '巨大的' },
  length: { zh: '長度' },
  teeth: { zh: '牙齒（複數）' },
  mouth: { zh: '嘴巴' },
  wings: { zh: '翅膀（複數）' },
  hands: { zh: '雙手' },
  feet: { zh: '雙腳' },
  years: { zh: '年' },
  today: { zh: '今天' },
  outside: { zh: '外面' }
};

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

export function analyzeWordPhonics(rawWord, unitWordMap = {}) {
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
    '由左到右依序點按色塊聽音素，再連成完整單字朗讀。';

  return {
    word: clean,
    zh: known?.zh || extra?.zh || '',
    example: known?.example || '',
    chunks,
    mainHint
  };
}
