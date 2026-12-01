// =========================================================
// Everyday English Studio V4 — Triple-Layer Persistent Storage & Star Time Vault
// - Per-Unit, Per-Level Independent 15★ Scoring (Lv.1 / Lv.2 / Lv.3 never overwrite each other!)
// - Saved AI 12-Word Batches + Anti-Repeat Exclusion Memory per Unit & Level
// - Warmup Heard-Word Checkmarks & Gentle Tricky-Word Badges
// - Romantic "星星時光金庫" (Star Time Vault): lifetime passbook, stamps & wish notes (100% preserved!)
// =========================================================

const STATE_KEY_V3 = 'english_studio_v3'; // Keep same primary storage key so V3 iPad data upgrades in-place seamlessly!
const LEGACY_STATE_KEY_V2 = 'english_studio_v2';
const LEGACY_STATE_KEY_V1 = 'storyquest_state_v1';
const PERSIST_CACHE_NAME = 'english-studio-persist-state-v3';
const PERSIST_CACHE_URL = '/__english_studio_persisted_state_v3__.json';
const DB_NAME = 'EnglishStudioMediaDB';
const DB_VERSION = 5;

export const CHAT_MODEL_OPTIONS = [
  { id: 'google/gemini-3.7-flash', label: 'Gemini 3.7 Flash（推薦・口說辨音最準）' },
  { id: 'google/gemini-3.6-flash', label: 'Gemini 3.6 Flash（標準備援）' },
  { id: 'google/gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash Lite（極速輕量）' }
];

export const DEFAULT_CHAT_MODEL = 'google/gemini-3.7-flash';
const DEPRECATED_CHAT_MODELS = new Set(['google/gemini-2.5-flash', 'google/gemini-2.0-flash-001', 'google/gemini-2.0-flash']);

export function normalizeChatModel(rawModel) {
  const m = String(rawModel || '').trim();
  if (!m || DEPRECATED_CHAT_MODELS.has(m)) return DEFAULT_CHAT_MODEL;
  return m;
}

export const VOICE_PROFILES = [
  {
    id: 'coral',
    name: 'Ava',
    label: 'Ava・溫潤女老師',
    shortLabel: 'Ava 女聲',
    desc: '自然溫暖的美式女聲，母音開口度清晰好模仿',
    sample: 'Hi! Let us learn English together.'
  },
  {
    id: 'sage',
    name: 'Aria',
    label: 'Aria・清亮女老師',
    shortLabel: 'Aria 清亮',
    desc: '字正腔圓的美式女聲，字尾子音細節非常清楚',
    sample: 'Listen closely to every clear sound.'
  },
  {
    id: 'ash',
    name: 'Andrew',
    label: 'Andrew・沉穩男老師',
    shortLabel: 'Andrew 男聲',
    desc: '厚實清晰的美式男聲，幫助耳朵熟悉不同聲線',
    sample: 'Great job! Keep up the steady practice.'
  }
];

export const VAULT_MILESTONES = [
  { id: 'm10', stars: 10, title: '初心星光銅章', desc: '踏出認真開口與聽辨的第一步' },
  { id: 'm30', stars: 30, title: '清亮耳朵銀章', desc: '累積 30 顆星，辨音越來越敏銳' },
  { id: 'm60', stars: 60, title: '拼讀小職人金章', desc: '累積 60 顆星，能靠自然發音讀出短句' },
  { id: 'm100', stars: 100, title: '百星收藏家徽章', desc: '突破 100 顆星的重要里程碑！' },
  { id: 'm180', stars: 180, title: '雙語故事探險章', desc: '累積 180 顆星，聽說讀寫穩定成長' },
  { id: 'm300', stars: 300, title: '時光金庫榮譽勳章', desc: '累積 300 顆星，把每一次認真都變成了實力' }
];

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function nowTimestampLabel() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(
    d.getHours()
  ).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function readJsonLocal(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function createDefaultVault() {
  return {
    lifetimeStars: 0,
    spentStars: 0,
    totalSessions: 0,
    ledger: [],
    wishes: []
  };
}

function emptyThreeStepScore() {
  return { sound: 0, spell: 0, speak: 0 };
}

function createDefaultKid(id, name, defaultKeyboard, defaultVoice) {
  return {
    id,
    name,
    theme: id,
    level: 'lv1', // Fallback / last active level
    readingLevel: 'lv1', // Dedicated Reading Studio level ('lv1' | 'lv2' | 'lv3' | 'all')
    voice: defaultVoice, // 'coral' | 'sage' | 'ash'
    defaultKeyboard,
    currentUnitId: 'u01-ae',
    unitLevels: {}, // { [unitId]: 'lv1' | 'lv2' | 'lv3' }
    unitLevelScores: {}, // { [unitId]: { lv1: {sound,spell,speak}, lv2: {...}, lv3: {...} } }
    unitScores: {}, // Legacy V3 map kept synced for backwards compatibility
    aiWordBatches: {}, // { ["unitId:level"]: [ { id, index, createdAt, level, words, earPairs, speakItems } ] }
    activeWordBatch: {}, // { ["unitId:level"]: 'builtin' | batchId }
    heardWords: {}, // { [word]: true }
    trickyWords: {}, // { [word]: count }
    readingScores: {},
    savedAiReadings: [],
    trickyItems: {},
    practiceDays: [],
    starVault: createDefaultVault()
  };
}

export function createDefaultState() {
  const v2 = readJsonLocal(LEGACY_STATE_KEY_V2);
  const v1 = readJsonLocal(LEGACY_STATE_KEY_V1);
  const legacyOr = v2?.openrouter || v1?.openrouter || {};

  return {
    version: 4,
    deviceDefaultKid: v2?.deviceDefaultKid || null,
    coPlayTips: v2?.coPlayTips !== undefined ? v2.coPlayTips : true,
    customPinHash: '',
    openrouter: {
      apiKey: legacyOr?.apiKey || '',
      chatModel: normalizeChatModel(legacyOr?.chatModel),
      ttsModel: 'openai/gpt-audio',
      ttsVoice: ['coral', 'sage', 'ash'].includes(legacyOr?.ttsVoice) ? legacyOr.ttsVoice : 'coral',
      dailyLimit: Math.max(300, legacyOr?.dailyLimit || 300),
      usageDate: todayKey(),
      usageCount: 0
    },
    kids: {
      sean: createDefaultKid('sean', 'Sean', 'guided', 'coral'),
      kadrian: createDefaultKid('kadrian', 'Kadrian', 'qwerty', 'sage')
    }
  };
}

function normalizeKid(defKid, rawKid) {
  const merged = {
    ...defKid,
    ...(rawKid || {}),
    level: ['lv1', 'lv2', 'lv3'].includes(rawKid?.level) ? rawKid.level : defKid.level,
    readingLevel: ['lv1', 'lv2', 'lv3', 'all'].includes(rawKid?.readingLevel)
      ? rawKid.readingLevel
      : ['lv1', 'lv2', 'lv3'].includes(rawKid?.level)
      ? rawKid.level
      : 'lv1',
    voice: ['coral', 'sage', 'ash'].includes(rawKid?.voice) ? rawKid.voice : defKid.voice,
    unitLevels: rawKid?.unitLevels && typeof rawKid.unitLevels === 'object' ? { ...rawKid.unitLevels } : {},
    unitLevelScores:
      rawKid?.unitLevelScores && typeof rawKid.unitLevelScores === 'object' ? { ...rawKid.unitLevelScores } : {},
    aiWordBatches:
      rawKid?.aiWordBatches && typeof rawKid.aiWordBatches === 'object' ? { ...rawKid.aiWordBatches } : {},
    activeWordBatch:
      rawKid?.activeWordBatch && typeof rawKid.activeWordBatch === 'object' ? { ...rawKid.activeWordBatch } : {},
    heardWords: rawKid?.heardWords && typeof rawKid.heardWords === 'object' ? { ...rawKid.heardWords } : {},
    trickyWords: rawKid?.trickyWords && typeof rawKid.trickyWords === 'object' ? { ...rawKid.trickyWords } : {},
    starVault: {
      ...createDefaultVault(),
      ...(rawKid?.starVault || {})
    }
  };
  if (!Array.isArray(merged.starVault.ledger)) merged.starVault.ledger = [];
  if (!Array.isArray(merged.starVault.wishes)) merged.starVault.wishes = [];

  // Migrate any V3 flat `unitScores` into `unitLevelScores` once without losing a single star!
  const legacyScores = merged.unitScores || {};
  const fallbackLvl = merged.level || 'lv1';
  for (const [uId, sc] of Object.entries(legacyScores)) {
    if (!sc || typeof sc !== 'object') continue;
    if (!merged.unitLevelScores[uId]) {
      merged.unitLevelScores[uId] = {
        lv1: emptyThreeStepScore(),
        lv2: emptyThreeStepScore(),
        lv3: emptyThreeStepScore()
      };
      const targetSlot = merged.unitLevelScores[uId][fallbackLvl] || merged.unitLevelScores[uId].lv1;
      targetSlot.sound = Math.max(targetSlot.sound || 0, sc.sound || 0);
      targetSlot.spell = Math.max(targetSlot.spell || 0, sc.spell || 0);
      targetSlot.speak = Math.max(targetSlot.speak || 0, sc.speak || 0);
      if (!merged.unitLevels[uId]) merged.unitLevels[uId] = fallbackLvl;
    }
  }

  // Migrate pre-existing V2/V3 stars into Star Time Vault if vault was empty
  const mapSum = getKidMapStars(merged);
  if (merged.starVault.lifetimeStars === 0 && mapSum > 0 && merged.starVault.ledger.length === 0) {
    merged.starVault.lifetimeStars = mapSum;
    merged.starVault.totalSessions = Math.max(1, Object.keys(merged.unitLevelScores || {}).length);
    merged.starVault.ledger.unshift({
      id: `mig-${Date.now()}-${merged.id}`,
      ts: nowTimestampLabel(),
      unitCode: '歷史紀錄',
      label: '先前練習累積星數自動轉入時光金庫',
      stars: mapSum,
      kind: 'earn'
    });
  }
  return merged;
}

function mergeWithDefaults(parsed) {
  const def = createDefaultState();
  if (!parsed || typeof parsed !== 'object') return def;

  const merged = {
    ...def,
    ...parsed,
    version: 4,
    openrouter: {
      ...def.openrouter,
      ...(parsed.openrouter || {}),
      chatModel: normalizeChatModel(parsed.openrouter?.chatModel),
      ttsModel: 'openai/gpt-audio',
      dailyLimit: Math.max(300, parsed.openrouter?.dailyLimit || 300)
    },
    kids: {
      sean: normalizeKid(def.kids.sean, parsed.kids?.sean),
      kadrian: normalizeKid(def.kids.kadrian, parsed.kids?.kadrian)
    }
  };
  if (!['coral', 'sage', 'ash'].includes(merged.openrouter.ttsVoice)) {
    merged.openrouter.ttsVoice = 'coral';
  }
  return merged;
}

export function loadState() {
  const v3 = readJsonLocal(STATE_KEY_V3);
  if (v3) return mergeWithDefaults(v3);
  const v2 = readJsonLocal(LEGACY_STATE_KEY_V2);
  if (v2) {
    const migrated = mergeWithDefaults(v2);
    saveState(migrated);
    return migrated;
  }
  return createDefaultState();
}

export function requestPersistentStorage() {
  try {
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      navigator.storage.persist().catch(() => {});
    }
  } catch {}
}

export function saveState(state) {
  const json = JSON.stringify(state);
  try {
    localStorage.setItem(STATE_KEY_V3, json);
  } catch (e) {
    console.warn('localStorage saveState warning:', e);
  }
  saveMetaToIDB('persistedStateV3', state).catch(() => {});
  saveToCacheStorage(json).catch(() => {});
}

async function saveToCacheStorage(jsonStr) {
  if (!('caches' in window)) return;
  try {
    const cache = await caches.open(PERSIST_CACHE_NAME);
    const resp = new Response(jsonStr, { headers: { 'Content-Type': 'application/json' } });
    await cache.put(PERSIST_CACHE_URL, resp);
  } catch {}
}

async function readFromCacheStorage() {
  if (!('caches' in window)) return null;
  try {
    const cache = await caches.open(PERSIST_CACHE_NAME);
    const resp = await cache.match(PERSIST_CACHE_URL);
    if (!resp) return null;
    return await resp.json();
  } catch {
    return null;
  }
}

export async function hydratePersistentState(state) {
  requestPersistentStorage();
  const [idbState, cacheState] = await Promise.all([
    getMetaFromIDB('persistedStateV3'),
    readFromCacheStorage()
  ]);

  let changed = false;
  for (const backup of [idbState, cacheState]) {
    if (!backup || typeof backup !== 'object') continue;
    if (!state.openrouter.apiKey && backup.openrouter?.apiKey) {
      state.openrouter.apiKey = backup.openrouter.apiKey;
      changed = true;
    }
    for (const kidId of ['sean', 'kadrian']) {
      const curVault = state.kids[kidId]?.starVault;
      const bakVault = backup.kids?.[kidId]?.starVault;
      if (curVault && bakVault && (bakVault.lifetimeStars || 0) > (curVault.lifetimeStars || 0)) {
        state.kids[kidId].starVault = {
          ...createDefaultVault(),
          ...bakVault
        };
        changed = true;
      }
      const normalizedBakKid = backup.kids?.[kidId]
        ? normalizeKid(createDefaultKid(kidId, kidId === 'sean' ? 'Sean' : 'Kadrian', 'guided', 'coral'), backup.kids[kidId])
        : null;
      const curMap = getKidMapStars(state.kids[kidId]);
      const bakMap = normalizedBakKid ? getKidMapStars(normalizedBakKid) : 0;
      if (curMap === 0 && bakMap > 0 && normalizedBakKid) {
        state.kids[kidId].unitLevelScores = normalizedBakKid.unitLevelScores || {};
        state.kids[kidId].unitLevels = normalizedBakKid.unitLevels || {};
        state.kids[kidId].aiWordBatches = normalizedBakKid.aiWordBatches || {};
        state.kids[kidId].activeWordBatch = normalizedBakKid.activeWordBatch || {};
        state.kids[kidId].readingScores = normalizedBakKid.readingScores || {};
        state.kids[kidId].savedAiReadings = normalizedBakKid.savedAiReadings || [];
        changed = true;
      }
    }
  }

  if (changed) saveState(state);
  return changed;
}

// =========================================================
// V4 Per-Unit Level State, 3-Step 15★ Scoring & AI Word Batches
// =========================================================

export function getUnitActiveLevel(kid, unitId) {
  const lvl = kid?.unitLevels?.[unitId];
  return ['lv1', 'lv2', 'lv3'].includes(lvl) ? lvl : 'lv1';
}

export function setUnitActiveLevel(state, kidId, unitId, level) {
  const kid = state.kids[kidId];
  if (!kid || !['lv1', 'lv2', 'lv3'].includes(level)) return;
  if (!kid.unitLevels) kid.unitLevels = {};
  kid.unitLevels[unitId] = level;
  kid.level = level;
  saveState(state);
}

export function getUnitLevelScores(kid, unitId, level = null) {
  const targetLvl = level || getUnitActiveLevel(kid, unitId);
  const entry = kid?.unitLevelScores?.[unitId]?.[targetLvl];
  return {
    sound: entry?.sound || 0,
    spell: entry?.spell || 0,
    speak: entry?.speak || 0
  };
}

export function getUnitAllLevelsSummary(kid, unitId) {
  const lv1 = getUnitLevelScores(kid, unitId, 'lv1');
  const lv2 = getUnitLevelScores(kid, unitId, 'lv2');
  const lv3 = getUnitLevelScores(kid, unitId, 'lv3');
  const sum = (s) => (s.sound || 0) + (s.spell || 0) + (s.speak || 0);
  return {
    lv1: { ...lv1, total: sum(lv1) },
    lv2: { ...lv2, total: sum(lv2) },
    lv3: { ...lv3, total: sum(lv3) },
    grandTotal: sum(lv1) + sum(lv2) + sum(lv3) // out of 45 ★
  };
}

// Backwards-compatible helper returning current active level's 3-step scores
export function getUnitScores(kid, unitId, level = null) {
  return getUnitLevelScores(kid, unitId, level);
}

// Current cycle stars across all 12 units (Lv.1..Lv.3) + standalone reading quizzes
export function getKidMapStars(kid) {
  let total = 0;
  for (const perLvl of Object.values(kid?.unitLevelScores || {})) {
    for (const lvl of ['lv1', 'lv2', 'lv3']) {
      const sc = perLvl?.[lvl];
      if (sc) {
        total += (sc.sound || 0) + (sc.spell || 0) + (sc.speak || 0);
      }
    }
  }
  for (const rStars of Object.values(kid?.readingScores || {})) {
    total += Number(rStars) || 0;
  }
  return total;
}

export function getKidTotalStars(kid) {
  return getKidMapStars(kid);
}

// AI 12-Word Batch helpers per (unitId, level)
export function getUnitAiBatches(kid, unitId, level) {
  const key = `${unitId}:${level}`;
  return Array.isArray(kid?.aiWordBatches?.[key]) ? kid.aiWordBatches[key] : [];
}

export function getActiveBatchId(kid, unitId, level) {
  const key = `${unitId}:${level}`;
  const chosen = kid?.activeWordBatch?.[key] || 'builtin';
  if (chosen === 'builtin') return 'builtin';
  const batches = getUnitAiBatches(kid, unitId, level);
  return batches.some((b) => b.id === chosen) ? chosen : 'builtin';
}

export function setActiveBatchId(state, kidId, unitId, level, batchId) {
  const kid = state.kids[kidId];
  if (!kid) return;
  if (!kid.activeWordBatch) kid.activeWordBatch = {};
  kid.activeWordBatch[`${unitId}:${level}`] = batchId || 'builtin';
  saveState(state);
}

export function saveUnitAiBatch(state, kidId, unitId, level, pack) {
  const kid = state.kids[kidId];
  if (!kid) return null;
  if (!kid.aiWordBatches) kid.aiWordBatches = {};
  if (!kid.activeWordBatch) kid.activeWordBatch = {};
  const key = `${unitId}:${level}`;
  const existing = Array.isArray(kid.aiWordBatches[key]) ? kid.aiWordBatches[key] : [];
  const nextIndex = existing.reduce((mx, b) => Math.max(mx, b.index || 0), 0) + 1;
  const batch = {
    id: `aibatch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    index: nextIndex,
    createdAt: nowTimestampLabel(),
    level,
    words: pack.words || [],
    earPairs: pack.earPairs || [],
    speakItems: pack.speakItems || []
  };
  kid.aiWordBatches[key] = [...existing, batch].slice(-12); // Keep up to 12 batches per unit+level!
  kid.activeWordBatch[key] = batch.id;
  saveState(state);
  return batch;
}

export function getAllSeenWordsForUnit(kid, unit, builtInWordsList = []) {
  const seen = new Set(builtInWordsList.map((w) => String(w).toLowerCase()));
  for (const lvl of ['lv1', 'lv2', 'lv3']) {
    for (const batch of getUnitAiBatches(kid, unit.id, lvl)) {
      for (const item of batch.words || []) {
        if (item?.word) seen.add(item.word.toLowerCase());
      }
    }
  }
  return Array.from(seen);
}

export function markWordHeard(state, kidId, word) {
  const clean = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
  const kid = state.kids[kidId];
  if (!clean || !kid) return;
  if (!kid.heardWords) kid.heardWords = {};
  if (!kid.heardWords[clean]) {
    kid.heardWords[clean] = true;
    saveState(state);
  }
}

export function markWordTricky(state, kidId, word, isMissed = true) {
  const clean = String(word || '').toLowerCase().replace(/[^a-z]/g, '');
  const kid = state.kids[kidId];
  if (!clean || !kid) return;
  if (!kid.trickyWords) kid.trickyWords = {};
  if (isMissed) {
    kid.trickyWords[clean] = (kid.trickyWords[clean] || 0) + 1;
  } else if (kid.trickyWords[clean]) {
    kid.trickyWords[clean] = Math.max(0, kid.trickyWords[clean] - 1);
    if (kid.trickyWords[clean] === 0) delete kid.trickyWords[clean];
  }
  saveState(state);
}

export function getKidVaultStats(kid) {
  const vault = kid?.starVault || createDefaultVault();
  const lifetime = Math.max(0, Number(vault.lifetimeStars) || 0);
  const spent = Math.max(0, Number(vault.spentStars) || 0);
  const available = Math.max(0, lifetime - spent);
  const unlockedMilestones = VAULT_MILESTONES.filter((m) => lifetime >= m.stars);
  const nextMilestone = VAULT_MILESTONES.find((m) => lifetime < m.stars) || null;
  return {
    lifetime,
    spent,
    available,
    totalSessions: vault.totalSessions || 0,
    ledger: vault.ledger || [],
    wishes: vault.wishes || [],
    unlockedMilestones,
    nextMilestone
  };
}

function touchPracticeDay(kid) {
  const t = todayKey();
  if (!Array.isArray(kid.practiceDays)) kid.practiceDays = [];
  if (!kid.practiceDays.includes(t)) {
    kid.practiceDays.push(t);
    if (kid.practiceDays.length > 180) kid.practiceDays.shift();
  }
}

export function depositToStarVault(state, kidId, { stars, unitCode = '', label = '完成練習', kind = 'earn' }) {
  const kid = state.kids[kidId];
  if (!kid) return null;
  const amount = Math.max(1, Math.round(Number(stars) || 0));
  if (!kid.starVault) kid.starVault = createDefaultVault();

  const beforeLifetime = kid.starVault.lifetimeStars || 0;
  const afterLifetime = beforeLifetime + amount;
  kid.starVault.lifetimeStars = afterLifetime;
  if (kind === 'earn') {
    kid.starVault.totalSessions = (kid.starVault.totalSessions || 0) + 1;
  }

  const entry = {
    id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ts: nowTimestampLabel(),
    unitCode,
    label,
    stars: amount,
    kind
  };
  kid.starVault.ledger.unshift(entry);
  if (kid.starVault.ledger.length > 200) kid.starVault.ledger.length = 200;

  const newlyUnlocked = VAULT_MILESTONES.filter((m) => beforeLifetime < m.stars && afterLifetime >= m.stars);
  saveState(state);

  return {
    deposited: amount,
    lifetime: afterLifetime,
    available: Math.max(0, afterLifetime - (kid.starVault.spentStars || 0)),
    newlyUnlocked
  };
}

export function redeemStarWish(state, kidId, { title, cost }) {
  const kid = state.kids[kidId];
  if (!kid) throw new Error('找不到學習者');
  const stats = getKidVaultStats(kid);
  const cleanCost = Math.max(1, Math.round(Number(cost) || 0));
  if (cleanCost > stats.available) {
    throw new Error(`目前可用兌換星數為 ${stats.available} ★，還差 ${cleanCost - stats.available} ★ 喔！`);
  }
  kid.starVault.spentStars = (kid.starVault.spentStars || 0) + cleanCost;
  const wish = {
    id: `wish-${Date.now()}`,
    ts: nowTimestampLabel(),
    title: title.trim(),
    cost: cleanCost
  };
  kid.starVault.wishes.unshift(wish);
  kid.starVault.ledger.unshift({
    id: wish.id,
    ts: wish.ts,
    unitCode: '心願紀念',
    label: `兌換家庭心願：${wish.title}（歷史總星數永久保留！）`,
    stars: cleanCost,
    kind: 'wish'
  });
  saveState(state);
  return wish;
}

const SKILL_NAMES_ZH = {
  sound: '聽音拼讀',
  spell: '單字拼寫',
  speak: '開口挑戰',
  read: '故事閱讀'
};

export function recordUnitSkillScore(state, kidId, unitId, skillKey, stars, meta = {}) {
  const kid = state.kids[kidId];
  const clamped = Math.max(1, Math.min(5, Math.round(stars)));
  const level = ['lv1', 'lv2', 'lv3'].includes(meta.level) ? meta.level : getUnitActiveLevel(kid, unitId);

  if (!kid.unitLevelScores) kid.unitLevelScores = {};
  if (!kid.unitLevelScores[unitId]) {
    kid.unitLevelScores[unitId] = {
      lv1: emptyThreeStepScore(),
      lv2: emptyThreeStepScore(),
      lv3: emptyThreeStepScore()
    };
  }
  if (!kid.unitLevelScores[unitId][level]) {
    kid.unitLevelScores[unitId][level] = emptyThreeStepScore();
  }

  const prev = kid.unitLevelScores[unitId][level][skillKey] || 0;
  const improved = clamped > prev;
  kid.unitLevelScores[unitId][level][skillKey] = Math.max(prev, clamped);
  kid.currentUnitId = unitId;
  touchPracticeDay(kid);

  const unitCode = meta.unitCode || unitId.slice(0, 3).toUpperCase();
  const lvlTag = level.toUpperCase();
  const batchSuffix = meta.batchLabel ? `・${meta.batchLabel}` : '';
  const vaultReceipt = depositToStarVault(state, kidId, {
    stars: clamped,
    unitCode,
    label: `${SKILL_NAMES_ZH[skillKey] || skillKey}（${lvlTag}${batchSuffix}）`,
    kind: 'earn'
  });

  return {
    best: kid.unitLevelScores[unitId][level][skillKey],
    improved,
    earned: clamped,
    level,
    vaultReceipt
  };
}

export function recordReadingScore(state, kidId, readingId, unitId, stars, meta = {}) {
  const kid = state.kids[kidId];
  const clamped = Math.max(1, Math.min(5, Math.round(stars)));
  if (!kid.readingScores) kid.readingScores = {};
  const prev = kid.readingScores[readingId] || 0;
  const improved = clamped > prev;
  kid.readingScores[readingId] = Math.max(prev, clamped);
  touchPracticeDay(kid);

  const lvlTag = (meta.level || 'lv1').toUpperCase();
  const vaultReceipt = depositToStarVault(state, kidId, {
    stars: clamped,
    unitCode: `故事館 ${lvlTag}`,
    label: meta.titleZh ? `閱讀：${meta.titleZh}` : '故事理解測驗',
    kind: 'earn'
  });
  return {
    best: kid.readingScores[readingId],
    improved,
    earned: clamped,
    vaultReceipt
  };
}

export function recordTrickyItem(state, kidId, label, delta = 1) {
  if (!label) return;
  const kid = state.kids[kidId];
  if (!kid.trickyItems) kid.trickyItems = {};
  const next = Math.max(0, (kid.trickyItems[label] || 0) + delta);
  if (next === 0) delete kid.trickyItems[label];
  else kid.trickyItems[label] = next;
  saveState(state);
}

export function checkApiQuota(state) {
  const t = todayKey();
  if (state.openrouter.usageDate !== t) {
    state.openrouter.usageDate = t;
    state.openrouter.usageCount = 0;
  }
  const limit = state.openrouter.dailyLimit || 300;
  return {
    allowed: state.openrouter.usageCount < limit,
    count: state.openrouter.usageCount,
    limit
  };
}

export function incrementApiUsage(state) {
  const t = todayKey();
  if (state.openrouter.usageDate !== t) {
    state.openrouter.usageDate = t;
    state.openrouter.usageCount = 0;
  }
  state.openrouter.usageCount += 1;
  saveState(state);
}

export function checkAndIncrementApiUsage(state) {
  const q = checkApiQuota(state);
  if (!q.allowed) return q;
  incrementApiUsage(state);
  return { allowed: true, count: state.openrouter.usageCount, limit: q.limit };
}

// Resets ONLY current unit map cycle; Star Time Vault stays 100% preserved unless resetVault=true!
export function resetKidProgress(state, kidId, { clearAiReadings = false, resetVault = false } = {}) {
  const kid = state.kids[kidId];
  if (!kid) return;
  kid.unitScores = {};
  kid.unitLevelScores = {};
  kid.readingScores = {};
  kid.trickyItems = {};
  kid.trickyWords = {};
  kid.heardWords = {};
  kid.currentUnitId = 'u01-ae';
  if (clearAiReadings) {
    kid.savedAiReadings = [];
    kid.aiWordBatches = {};
    kid.activeWordBatch = {};
  }
  if (resetVault) {
    kid.practiceDays = [];
    kid.starVault = createDefaultVault();
  }
  saveState(state);
}

export function resetAllProgress(state, opts = {}) {
  resetKidProgress(state, 'sean', opts);
  resetKidProgress(state, 'kadrian', opts);
}

export function saveAiReading(state, kidId, passage) {
  const kid = state.kids[kidId];
  if (!Array.isArray(kid.savedAiReadings)) kid.savedAiReadings = [];
  if (!kid.savedAiReadings.find((r) => r.id === passage.id)) {
    kid.savedAiReadings.unshift(passage);
    if (kid.savedAiReadings.length > 80) kid.savedAiReadings.length = 80;
    saveState(state);
  }
}

export function exportVaultCode(kid) {
  const v = kid.starVault || createDefaultVault();
  const payload = {
    k: kid.id,
    l: v.lifetimeStars || 0,
    s: v.spentStars || 0,
    n: v.totalSessions || 0,
    d: todayKey()
  };
  return 'ESV3-' + btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/=+$/, '');
}

export function importVaultCode(state, code) {
  const cleaned = String(code || '').trim();
  if (!cleaned.startsWith('ESV3-')) throw new Error('金庫保存碼格式不正確（應以 ESV3- 開頭）');
  const jsonStr = decodeURIComponent(escape(atob(cleaned.slice(5))));
  const parsed = JSON.parse(jsonStr);
  if (!parsed || !state.kids[parsed.k]) throw new Error('找不到對應的孩子帳戶');
  const kid = state.kids[parsed.k];
  if (!kid.starVault) kid.starVault = createDefaultVault();
  if ((parsed.l || 0) > (kid.starVault.lifetimeStars || 0)) {
    const diff = parsed.l - (kid.starVault.lifetimeStars || 0);
    kid.starVault.lifetimeStars = parsed.l;
    kid.starVault.spentStars = Math.max(kid.starVault.spentStars || 0, parsed.s || 0);
    kid.starVault.totalSessions = Math.max(kid.starVault.totalSessions || 0, parsed.n || 0);
    kid.starVault.ledger.unshift({
      id: `sync-${Date.now()}`,
      ts: nowTimestampLabel(),
      unitCode: '跨機同步',
      label: `從另一台 iPad 同步匯入金庫星數 (+${diff} ★)`,
      stars: diff,
      kind: 'bonus'
    });
    saveState(state);
  }
  return { kidName: kid.name, lifetime: kid.starVault.lifetimeStars };
}

// =========================================================
// IndexedDB Audio Cache & Persistent App Meta Store
// =========================================================

let dbPromise = null;

function withTimeout(promise, ms = 1200, fallback = null) {
  let timer;
  return Promise.race([
    promise,
    new Promise((resolve) => {
      timer = setTimeout(() => resolve(fallback), ms);
    })
  ]).finally(() => clearTimeout(timer));
}

function openMediaDB() {
  if (dbPromise) return dbPromise;
  dbPromise = withTimeout(
    new Promise((resolve) => {
      if (!('indexedDB' in window)) return resolve(null);
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('audioCache')) {
            db.createObjectStore('audioCache', { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains('appMeta')) {
            db.createObjectStore('appMeta', { keyPath: 'key' });
          }
        };
        req.onblocked = () => resolve(null);
        req.onsuccess = () => {
          const db = req.result;
          db.onversionchange = () => {
            try {
              db.close();
            } catch {}
            dbPromise = null;
          };
          resolve(db);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    }),
    1500,
    null
  );
  return dbPromise;
}

async function getMetaFromIDB(key) {
  const db = await openMediaDB();
  if (!db || !db.objectStoreNames.contains('appMeta')) return null;
  return withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('appMeta', 'readonly');
        const req = tx.objectStore('appMeta').get(key);
        req.onsuccess = () => resolve(req.result ? req.result.value : null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    }),
    1000,
    null
  );
}

async function saveMetaToIDB(key, value) {
  const db = await openMediaDB();
  if (!db || !db.objectStoreNames.contains('appMeta')) return false;
  return withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('appMeta', 'readwrite');
        tx.objectStore('appMeta').put({ key, value, updatedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    }),
    1000,
    false
  );
}

export async function getCachedAudio(key) {
  const db = await openMediaDB();
  if (!db) return null;
  return withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('audioCache', 'readonly');
        const req = tx.objectStore('audioCache').get(key);
        req.onsuccess = () => resolve(req.result ? req.result.value : null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    }),
    1000,
    null
  );
}

export async function setCachedAudio(key, value) {
  const db = await openMediaDB();
  if (!db) return false;
  return withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('audioCache', 'readwrite');
        tx.objectStore('audioCache').put({ key, value, updatedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch {
        resolve(false);
      }
    }),
    1200,
    false
  );
}

export async function getAudioCacheCount() {
  const db = await openMediaDB();
  if (!db) return 0;
  return withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('audioCache', 'readonly');
        const req = tx.objectStore('audioCache').count();
        req.onsuccess = () => resolve(req.result || 0);
        req.onerror = () => resolve(0);
      } catch {
        resolve(0);
      }
    }),
    1000,
    0
  );
}

export async function clearAudioCache() {
  const db = await openMediaDB();
  if (!db) return;
  await withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('audioCache', 'readwrite');
        tx.objectStore('audioCache').clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    }),
    1200,
    undefined
  );
}
