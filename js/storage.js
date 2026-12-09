// =========================================================
// Everyday English Studio V5 — Triple-Layer Persistent Storage,
// Anti-Farming Star System v2 & Cross-iPad Cloud Sync Foundation
// - One-time STAR_SYSTEM_EPOCH = 2 clean slate reset (preserves API Key, voices & AI story texts)
// - Progress-Delta Star Deposits + One-Time Unit+Level Mastery Bonus (+2★)
// - DB_VERSION = 6 auto-purges legacy corrupted v5 audioCache on upgrade
// =========================================================

const STATE_KEY_V3 = 'english_studio_v3'; // Keep same primary key for seamless in-place iPad upgrades
const LEGACY_STATE_KEY_V2 = 'english_studio_v2';
const LEGACY_STATE_KEY_V1 = 'storyquest_state_v1';
const PERSIST_CACHE_NAME = 'english-studio-persist-state-v3';
const PERSIST_CACHE_URL = '/__english_studio_persisted_state_v3__.json';
const DB_NAME = 'EnglishStudioMediaDB';
const DB_VERSION = 6;

export const STAR_SYSTEM_EPOCH = 2;

export const CHAT_MODEL_OPTIONS = [
  { id: 'google/gemini-3.8-flash', label: 'Gemini 3.8 Flash（推薦・最新口說辨音與出題）' },
  { id: 'google/gemini-3.7-flash', label: 'Gemini 3.7 Flash（穩定主力）' },
  { id: 'google/gemini-3.6-flash', label: 'Gemini 3.6 Flash（標準備援）' },
  { id: 'google/gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash Lite（極速輕量）' }
];

export const DEFAULT_CHAT_MODEL = 'google/gemini-3.8-flash';
const DEPRECATED_CHAT_MODELS = new Set([
  'google/gemini-2.5-flash',
  'google/gemini-2.0-flash-001',
  'google/gemini-2.0-flash'
]);

export function normalizeChatModel(rawModel) {
  const m = String(rawModel || '').trim();
  if (!m || DEPRECATED_CHAT_MODELS.has(m)) return DEFAULT_CHAT_MODEL;
  return m;
}

export const TTS_MODEL_OPTIONS = [
  {
    id: 'microsoft/mai-voice-2.1-flash',
    label: 'Microsoft MAI-Voice 2.1 Flash（推薦・微軟神經語音，與離線音色最搭）'
  },
  {
    id: 'elevenlabs/eleven-flash-v2.5',
    label: 'ElevenLabs Flash v2.5（超低延遲擬真人聲）'
  },
  {
    id: 'deepgram/aura-2',
    label: 'Deepgram Aura-2（極速清晰美式語音）'
  }
];

export const DEFAULT_TTS_MODEL = 'microsoft/mai-voice-2.1-flash';
const VALID_TTS_MODELS = new Set(TTS_MODEL_OPTIONS.map((m) => m.id));

export function normalizeTtsModel(rawModel) {
  const m = String(rawModel || '').trim();
  if (!m || !VALID_TTS_MODELS.has(m)) return DEFAULT_TTS_MODEL;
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

let stateMutationListener = null;

export function setStateMutationListener(fn) {
  stateMutationListener = typeof fn === 'function' ? fn : null;
}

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
    archivedEarned: 0,
    archivedSpent: 0,
    archivedSessions: 0,
    ledger: [],
    wishes: []
  };
}

export function recomputeVaultTotals(vault) {
  if (!vault || typeof vault !== 'object') return createDefaultVault();
  const ledger = Array.isArray(vault.ledger) ? vault.ledger : [];
  const wishes = Array.isArray(vault.wishes) ? vault.wishes : [];

  let earnedFromLedger = 0;
  let spentFromLedger = 0;
  let sessionsFromLedger = 0;

  for (const tx of ledger) {
    const amt = Math.max(0, Number(tx?.stars) || 0);
    if (tx?.kind === 'wish') {
      spentFromLedger += amt;
    } else {
      earnedFromLedger += amt;
      if (tx?.kind === 'earn') sessionsFromLedger += 1;
    }
  }

  const archivedEarned = Math.max(0, Number(vault.archivedEarned) || 0);
  const archivedSpent = Math.max(0, Number(vault.archivedSpent) || 0);
  const archivedSessions = Math.max(0, Number(vault.archivedSessions) || 0);

  vault.ledger = ledger;
  vault.wishes = wishes;
  vault.archivedEarned = archivedEarned;
  vault.archivedSpent = archivedSpent;
  vault.archivedSessions = archivedSessions;
  vault.lifetimeStars = archivedEarned + earnedFromLedger;
  vault.spentStars = archivedSpent + spentFromLedger;
  vault.totalSessions = archivedSessions + sessionsFromLedger;
  return vault;
}

function emptyThreeStepScore() {
  return { sound: 0, spell: 0, speak: 0 };
}

export function createDefaultKid(id, name, defaultKeyboard, defaultVoice) {
  return {
    id,
    name,
    theme: id,
    starEpoch: STAR_SYSTEM_EPOCH,
    resetStamp: 0,
    updatedAt: 0,
    level: 'lv1',
    readingLevel: 'lv1',
    voice: defaultVoice,
    defaultKeyboard,
    currentUnitId: 'u01-ae',
    unitLevels: {},
    unitLevelScores: {},
    batchScores: {}, // { ["unitId:level:batchId:skill"]: 0..5 }
    unitCompletionBonuses: {}, // { ["unitId:level"]: true }
    unitScores: {},
    aiWordBatches: {},
    activeWordBatch: {},
    heardWords: {},
    trickyWords: {},
    readingScores: {},
    savedAiReadings: [],
    deletedAiReadingIds: [],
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
    version: 5,
    starEpoch: STAR_SYSTEM_EPOCH,
    deviceDefaultKid: v2?.deviceDefaultKid || null,
    coPlayTips: v2?.coPlayTips !== undefined ? v2.coPlayTips : true,
    customPinHash: '',
    openrouter: {
      apiKey: legacyOr?.apiKey || '',
      chatModel: normalizeChatModel(legacyOr?.chatModel),
      ttsModel: DEFAULT_TTS_MODEL,
      ttsVoice: ['coral', 'sage', 'ash'].includes(legacyOr?.ttsVoice) ? legacyOr.ttsVoice : 'coral',
      dailyLimit: Math.max(300, legacyOr?.dailyLimit || 300),
      usageDate: todayKey(),
      usageCount: 0
    },
    cloudSync: {
      enabled: false,
      provider: 'github-gist',
      token: '',
      gistId: '',
      lastSyncAt: '',
      lastError: ''
    },
    kids: {
      sean: createDefaultKid('sean', 'Sean', 'guided', 'coral'),
      kadrian: createDefaultKid('kadrian', 'Kadrian', 'qwerty', 'sage')
    }
  };
}

export function normalizeKid(defKid, rawKid, { forceEpochClean = false } = {}) {
  const deletedIds = Array.isArray(rawKid?.deletedAiReadingIds)
    ? Array.from(new Set(rawKid.deletedAiReadingIds.map(String)))
    : [];
  const deletedSet = new Set(deletedIds);
  const savedAiReadings = Array.isArray(rawKid?.savedAiReadings)
    ? rawKid.savedAiReadings.filter((r) => r && r.id && !deletedSet.has(String(r.id)))
    : [];

  if (forceEpochClean) {
    const now = Date.now();
    return {
      ...defKid,
      level: ['lv1', 'lv2', 'lv3'].includes(rawKid?.level) ? rawKid.level : defKid.level,
      readingLevel: ['lv1', 'lv2', 'lv3', 'all'].includes(rawKid?.readingLevel) ? rawKid.readingLevel : 'lv1',
      voice: ['coral', 'sage', 'ash'].includes(rawKid?.voice) ? rawKid.voice : defKid.voice,
      defaultKeyboard: rawKid?.defaultKeyboard || defKid.defaultKeyboard,
      aiWordBatches:
        rawKid?.aiWordBatches && typeof rawKid.aiWordBatches === 'object' ? { ...rawKid.aiWordBatches } : {},
      activeWordBatch:
        rawKid?.activeWordBatch && typeof rawKid.activeWordBatch === 'object' ? { ...rawKid.activeWordBatch } : {},
      savedAiReadings,
      deletedAiReadingIds: deletedIds,
      starEpoch: STAR_SYSTEM_EPOCH,
      resetStamp: now,
      updatedAt: now,
      starVault: createDefaultVault()
    };
  }

  const merged = {
    ...defKid,
    ...(rawKid || {}),
    starEpoch: Math.max(STAR_SYSTEM_EPOCH, Number(rawKid?.starEpoch) || STAR_SYSTEM_EPOCH),
    resetStamp: Number(rawKid?.resetStamp) || 0,
    updatedAt: Number(rawKid?.updatedAt) || 0,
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
    batchScores: rawKid?.batchScores && typeof rawKid.batchScores === 'object' ? { ...rawKid.batchScores } : {},
    unitCompletionBonuses:
      rawKid?.unitCompletionBonuses && typeof rawKid.unitCompletionBonuses === 'object'
        ? { ...rawKid.unitCompletionBonuses }
        : {},
    aiWordBatches:
      rawKid?.aiWordBatches && typeof rawKid.aiWordBatches === 'object' ? { ...rawKid.aiWordBatches } : {},
    activeWordBatch:
      rawKid?.activeWordBatch && typeof rawKid.activeWordBatch === 'object' ? { ...rawKid.activeWordBatch } : {},
    heardWords: rawKid?.heardWords && typeof rawKid.heardWords === 'object' ? { ...rawKid.heardWords } : {},
    trickyWords: rawKid?.trickyWords && typeof rawKid.trickyWords === 'object' ? { ...rawKid.trickyWords } : {},
    readingScores: rawKid?.readingScores && typeof rawKid.readingScores === 'object' ? { ...rawKid.readingScores } : {},
    trickyItems: rawKid?.trickyItems && typeof rawKid.trickyItems === 'object' ? { ...rawKid.trickyItems } : {},
    practiceDays: Array.isArray(rawKid?.practiceDays) ? [...rawKid.practiceDays] : [],
    savedAiReadings,
    deletedAiReadingIds: deletedIds,
    starVault: {
      ...createDefaultVault(),
      ...(rawKid?.starVault || {})
    }
  };
  if (!Array.isArray(merged.starVault.ledger)) merged.starVault.ledger = [];
  if (!Array.isArray(merged.starVault.wishes)) merged.starVault.wishes = [];
  return merged;
}

function mergeWithDefaults(parsed) {
  const def = createDefaultState();
  if (!parsed || typeof parsed !== 'object') return def;

  const needsEpochReset = (Number(parsed.starEpoch) || 1) < STAR_SYSTEM_EPOCH;

  const merged = {
    ...def,
    ...parsed,
    version: 5,
    starEpoch: STAR_SYSTEM_EPOCH,
    openrouter: {
      ...def.openrouter,
      ...(parsed.openrouter || {}),
      chatModel: normalizeChatModel(parsed.openrouter?.chatModel),
      ttsModel: normalizeTtsModel(parsed.openrouter?.ttsModel),
      dailyLimit: Math.max(300, parsed.openrouter?.dailyLimit || 300)
    },
    cloudSync: {
      ...def.cloudSync,
      ...(parsed.cloudSync || {}),
      provider: 'github-gist'
    },
    kids: {
      sean: normalizeKid(def.kids.sean, parsed.kids?.sean, { forceEpochClean: needsEpochReset }),
      kadrian: normalizeKid(def.kids.kadrian, parsed.kids?.kadrian, { forceEpochClean: needsEpochReset })
    }
  };

  if (!['coral', 'sage', 'ash'].includes(merged.openrouter.ttsVoice)) {
    merged.openrouter.ttsVoice = 'coral';
  }
  if (needsEpochReset) {
    merged._epochResetJustApplied = true;
  }
  return merged;
}

export function loadState() {
  const v3 = readJsonLocal(STATE_KEY_V3);
  if (v3) {
    const merged = mergeWithDefaults(v3);
    if (merged._epochResetJustApplied) {
      delete merged._epochResetJustApplied;
      saveState(merged, { skipSync: true });
    }
    return merged;
  }
  const v2 = readJsonLocal(LEGACY_STATE_KEY_V2);
  if (v2) {
    const migrated = mergeWithDefaults(v2);
    delete migrated._epochResetJustApplied;
    saveState(migrated, { skipSync: true });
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

export function saveState(state, { changedKidId = null, skipSync = false } = {}) {
  const json = JSON.stringify(state);
  try {
    localStorage.setItem(STATE_KEY_V3, json);
  } catch (e) {
    console.warn('localStorage saveState warning:', e);
  }
  saveMetaToIDB('persistedStateV3', state).catch(() => {});
  saveToCacheStorage(json).catch(() => {});

  if (!skipSync && stateMutationListener) {
    try {
      stateMutationListener({ state, changedKidId });
    } catch {}
  }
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

    // Always allow recovering device API key & cloudSync credentials if missing locally
    if (!state.openrouter.apiKey && backup.openrouter?.apiKey) {
      state.openrouter.apiKey = backup.openrouter.apiKey;
      changed = true;
    }
    if (!state.cloudSync?.token && backup.cloudSync?.token && backup.cloudSync?.gistId) {
      state.cloudSync = { ...state.cloudSync, ...backup.cloudSync };
      changed = true;
    }

    // NEVER resurrect stars/progress from an older STAR_SYSTEM_EPOCH!
    const backupEpoch = Number(backup.starEpoch) || 1;
    if (backupEpoch < (state.starEpoch || STAR_SYSTEM_EPOCH)) {
      // Still recover saved AI story texts if local doesn't have them
      for (const kidId of ['sean', 'kadrian']) {
        const curKid = state.kids[kidId];
        const bakStories = Array.isArray(backup.kids?.[kidId]?.savedAiReadings)
          ? backup.kids[kidId].savedAiReadings
          : [];
        if (curKid && bakStories.length) {
          const existingIds = new Set((curKid.savedAiReadings || []).map((r) => r.id));
          const deletedSet = new Set(curKid.deletedAiReadingIds || []);
          let added = false;
          for (const st of bakStories) {
            if (st?.id && !existingIds.has(st.id) && !deletedSet.has(st.id)) {
              curKid.savedAiReadings.push(st);
              existingIds.add(st.id);
              added = true;
            }
          }
          if (added) changed = true;
        }
      }
      continue;
    }

    for (const kidId of ['sean', 'kadrian']) {
      const curKid = state.kids[kidId];
      const rawBakKid = backup.kids?.[kidId];
      if (!curKid || !rawBakKid) continue;

      // Never overwrite a newer intentional reset!
      if ((Number(rawBakKid.resetStamp) || 0) < (Number(curKid.resetStamp) || 0)) {
        continue;
      }

      const curVault = curKid.starVault;
      const bakVault = rawBakKid.starVault;
      if (curVault && bakVault && (bakVault.lifetimeStars || 0) > (curVault.lifetimeStars || 0)) {
        curKid.starVault = {
          ...createDefaultVault(),
          ...bakVault
        };
        changed = true;
      }

      const normalizedBakKid = normalizeKid(
        createDefaultKid(kidId, kidId === 'sean' ? 'Sean' : 'Kadrian', kidId === 'sean' ? 'guided' : 'qwerty', kidId === 'sean' ? 'coral' : 'sage'),
        rawBakKid
      );
      const curMap = getKidMapStars(curKid);
      const bakMap = getKidMapStars(normalizedBakKid);
      if (curMap === 0 && bakMap > 0) {
        curKid.unitLevelScores = normalizedBakKid.unitLevelScores || {};
        curKid.batchScores = normalizedBakKid.batchScores || {};
        curKid.unitCompletionBonuses = normalizedBakKid.unitCompletionBonuses || {};
        curKid.unitLevels = normalizedBakKid.unitLevels || {};
        curKid.aiWordBatches = normalizedBakKid.aiWordBatches || {};
        curKid.activeWordBatch = normalizedBakKid.activeWordBatch || {};
        curKid.readingScores = normalizedBakKid.readingScores || {};
        curKid.savedAiReadings = normalizedBakKid.savedAiReadings || [];
        changed = true;
      }
    }
  }

  if (changed) saveState(state, { skipSync: true });
  return changed;
}

// =========================================================
// Per-Unit Level State, 3-Step 15★ Scoring & AI Word Batches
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
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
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
    grandTotal: sum(lv1) + sum(lv2) + sum(lv3)
  };
}

export function getUnitScores(kid, unitId, level = null) {
  return getUnitLevelScores(kid, unitId, level);
}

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
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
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
  kid.aiWordBatches[key] = [...existing, batch].slice(-12);
  kid.activeWordBatch[key] = batch.id;
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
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
    kid.updatedAt = Date.now();
    saveState(state, { changedKidId: kidId });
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
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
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

export function depositToStarVault(
  state,
  kidId,
  { stars, unitCode = '', label = '完成練習', kind = 'earn', id = null }
) {
  const kid = state.kids[kidId];
  if (!kid) return null;
  const amount = Math.round(Number(stars) || 0);
  if (amount <= 0) return null;
  if (!kid.starVault) kid.starVault = createDefaultVault();
  if (!Array.isArray(kid.starVault.ledger)) kid.starVault.ledger = [];

  const txId = id || `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  if (kid.starVault.ledger.some((tx) => tx.id === txId)) {
    return null; // Deterministic de-dupe (e.g., one-time mastery bonuses)
  }

  const beforeLifetime = kid.starVault.lifetimeStars || 0;
  const entry = {
    id: txId,
    createdAt: Date.now(),
    ts: nowTimestampLabel(),
    unitCode,
    label,
    stars: amount,
    kind
  };
  kid.starVault.ledger.unshift(entry);

  // Archive overflow entries beyond 500 so lifetime totals stay mathematically exact
  while (kid.starVault.ledger.length > 500) {
    const dropped = kid.starVault.ledger.pop();
    const dAmt = Math.max(0, Number(dropped?.stars) || 0);
    if (dropped?.kind === 'wish') {
      kid.starVault.archivedSpent = (kid.starVault.archivedSpent || 0) + dAmt;
    } else {
      kid.starVault.archivedEarned = (kid.starVault.archivedEarned || 0) + dAmt;
      if (dropped?.kind === 'earn') {
        kid.starVault.archivedSessions = (kid.starVault.archivedSessions || 0) + 1;
      }
    }
  }

  recomputeVaultTotals(kid.starVault);
  const afterLifetime = kid.starVault.lifetimeStars;
  const newlyUnlocked = VAULT_MILESTONES.filter((m) => beforeLifetime < m.stars && afterLifetime >= m.stars);

  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });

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
  const wishId = `wish-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
  const ts = nowTimestampLabel();
  const wish = {
    id: wishId,
    createdAt: Date.now(),
    ts,
    title: title.trim(),
    cost: cleanCost
  };
  kid.starVault.wishes.unshift(wish);
  kid.starVault.ledger.unshift({
    id: wishId,
    createdAt: wish.createdAt,
    ts,
    unitCode: '心願紀念',
    label: `兌換家庭心願：${wish.title}（歷史總星數永久保留！）`,
    stars: cleanCost,
    kind: 'wish'
  });
  recomputeVaultTotals(kid.starVault);
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
  return wish;
}

const SKILL_NAMES_ZH = {
  sound: '聽音拼讀',
  spell: '單字拼寫',
  speak: '開口挑戰',
  read: '故事閱讀'
};

// Anti-Farming Star System v2:
// - 0★ earns 0 (no free star for guessing)
// - Only positive improvement delta deposits into Star Time Vault
// - Separate slot per AI word batch so new word batches earn fresh stars
// - One-time +2★ Unit+Level Mastery Bonus when sound/spell/speak are all >= 4★
export function recordUnitSkillScore(state, kidId, unitId, skillKey, stars, meta = {}) {
  const kid = state.kids[kidId];
  const clamped = Math.max(0, Math.min(5, Math.round(Number(stars) || 0)));
  const level = ['lv1', 'lv2', 'lv3'].includes(meta.level) ? meta.level : getUnitActiveLevel(kid, unitId);
  const batchId = meta.batchId || 'builtin';
  const isAiBatch = batchId !== 'builtin';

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
  if (!kid.batchScores) kid.batchScores = {};
  if (!kid.unitCompletionBonuses) kid.unitCompletionBonuses = {};

  const prevUnitBest = kid.unitLevelScores[unitId][level][skillKey] || 0;
  const batchScoreKey = `${unitId}:${level}:${batchId}:${skillKey}`;
  const prevSlotBest = isAiBatch ? kid.batchScores[batchScoreKey] || 0 : prevUnitBest;

  if (clamped > 0) {
    kid.unitLevelScores[unitId][level][skillKey] = Math.max(prevUnitBest, clamped);
    if (isAiBatch) {
      kid.batchScores[batchScoreKey] = Math.max(prevSlotBest, clamped);
    }
    touchPracticeDay(kid);
  }
  kid.currentUnitId = unitId;

  const delta = Math.max(0, clamped - prevSlotBest);
  const unitCode = meta.unitCode || unitId.slice(0, 3).toUpperCase();
  const lvlTag = level.toUpperCase();
  const batchSuffix = isAiBatch && meta.batchLabel ? `・${meta.batchLabel}` : '';

  let vaultReceipt = null;
  if (delta > 0) {
    const progressTag = prevSlotBest === 0 ? `首次達成 ${clamped}★` : `進步 ${prevSlotBest}★→${clamped}★`;
    vaultReceipt = depositToStarVault(state, kidId, {
      stars: delta,
      unitCode,
      label: `${SKILL_NAMES_ZH[skillKey] || skillKey}（${lvlTag}${batchSuffix}・${progressTag}）`,
      kind: 'earn'
    });
  } else {
    kid.updatedAt = Date.now();
    saveState(state, { changedKidId: kidId });
  }

  // Check One-Time Unit+Level Mastery Bonus (+2★ when all 3 steps reach >= 4★)
  let masteryBonus = null;
  const sc = kid.unitLevelScores[unitId][level];
  const bonusKey = `${unitId}:${level}`;
  if (sc.sound >= 4 && sc.spell >= 4 && sc.speak >= 4 && !kid.unitCompletionBonuses[bonusKey]) {
    kid.unitCompletionBonuses[bonusKey] = true;
    const bonusReceipt = depositToStarVault(state, kidId, {
      id: `mastery-${unitId}-${level}`,
      stars: 2,
      unitCode: `${unitCode} 通關章`,
      label: `${lvlTag} 聽・拼・說三關全達 4★ 以上通關獎勵`,
      kind: 'bonus'
    });
    if (bonusReceipt) {
      masteryBonus = {
        stars: 2,
        label: `${unitCode} ${lvlTag} 三關全通關獎章`,
        receipt: bonusReceipt
      };
      // If mastery bonus unlocked a milestone or updated lifetime, reflect latest totals
      if (vaultReceipt) {
        vaultReceipt.lifetime = bonusReceipt.lifetime;
        vaultReceipt.available = bonusReceipt.available;
        vaultReceipt.newlyUnlocked = [
          ...(vaultReceipt.newlyUnlocked || []),
          ...(bonusReceipt.newlyUnlocked || [])
        ];
      }
    }
  }

  const status = clamped === 0 ? 'zero' : delta > 0 ? 'earned' : 'repeat';
  return {
    best: Math.max(prevSlotBest, clamped),
    prevBest: prevSlotBest,
    improved: delta > 0,
    delta,
    earned: clamped,
    status,
    level,
    vaultReceipt,
    masteryBonus
  };
}

export function recordReadingScore(state, kidId, readingId, unitId, stars, meta = {}) {
  const kid = state.kids[kidId];
  const clamped = Math.max(0, Math.min(5, Math.round(Number(stars) || 0)));
  if (!kid.readingScores) kid.readingScores = {};
  const prev = kid.readingScores[readingId] || 0;
  const delta = Math.max(0, clamped - prev);

  if (clamped > 0) {
    kid.readingScores[readingId] = Math.max(prev, clamped);
    touchPracticeDay(kid);
  }

  let vaultReceipt = null;
  if (delta > 0) {
    const lvlTag = (meta.level || 'lv1').toUpperCase();
    const progressTag = prev === 0 ? `首次達成 ${clamped}★` : `進步 ${prev}★→${clamped}★`;
    vaultReceipt = depositToStarVault(state, kidId, {
      stars: delta,
      unitCode: `故事館 ${lvlTag}`,
      label: `${meta.titleZh ? `閱讀：${meta.titleZh}` : '故事理解測驗'}（${progressTag}）`,
      kind: 'earn'
    });
  } else {
    kid.updatedAt = Date.now();
    saveState(state, { changedKidId: kidId });
  }

  const status = clamped === 0 ? 'zero' : delta > 0 ? 'earned' : 'repeat';
  return {
    best: Math.max(prev, clamped),
    prevBest: prev,
    improved: delta > 0,
    delta,
    earned: clamped,
    status,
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
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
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
  saveState(state, { skipSync: true });
}

export function checkAndIncrementApiUsage(state) {
  const q = checkApiQuota(state);
  if (!q.allowed) return q;
  incrementApiUsage(state);
  return { allowed: true, count: state.openrouter.usageCount, limit: q.limit };
}

export function resetKidProgress(state, kidId, { clearAiReadings = false, resetVault = false } = {}) {
  const kid = state.kids[kidId];
  if (!kid) return;
  kid.unitScores = {};
  kid.unitLevelScores = {};
  kid.batchScores = {};
  kid.unitCompletionBonuses = {};
  kid.readingScores = {};
  kid.trickyItems = {};
  kid.trickyWords = {};
  kid.heardWords = {};
  kid.currentUnitId = 'u01-ae';
  if (clearAiReadings) {
    const existingIds = (kid.savedAiReadings || []).map((r) => r.id).filter(Boolean);
    kid.deletedAiReadingIds = Array.from(new Set([...(kid.deletedAiReadingIds || []), ...existingIds]));
    kid.savedAiReadings = [];
    kid.aiWordBatches = {};
    kid.activeWordBatch = {};
  }
  if (resetVault) {
    kid.practiceDays = [];
    kid.starVault = createDefaultVault();
  }
  const now = Date.now();
  kid.resetStamp = now;
  kid.updatedAt = now;
  saveState(state, { changedKidId: kidId });
}

export function resetAllProgress(state, opts = {}) {
  resetKidProgress(state, 'sean', opts);
  resetKidProgress(state, 'kadrian', opts);
}

export function saveAiReading(state, kidId, passage) {
  const kid = state.kids[kidId];
  if (!kid) return;
  if (!Array.isArray(kid.savedAiReadings)) kid.savedAiReadings = [];
  if (!kid.savedAiReadings.find((r) => r.id === passage.id)) {
    kid.savedAiReadings.unshift(passage);
    if (kid.savedAiReadings.length > 80) kid.savedAiReadings.length = 80;
    kid.updatedAt = Date.now();
    saveState(state, { changedKidId: kidId });
  }
}

export function deleteAiReading(state, kidId, readingId) {
  const kid = state.kids[kidId];
  if (!kid || !readingId) return false;
  if (!Array.isArray(kid.savedAiReadings)) kid.savedAiReadings = [];
  const before = kid.savedAiReadings.length;
  kid.savedAiReadings = kid.savedAiReadings.filter((r) => r.id !== readingId);
  if (!Array.isArray(kid.deletedAiReadingIds)) kid.deletedAiReadingIds = [];
  if (!kid.deletedAiReadingIds.includes(readingId)) {
    kid.deletedAiReadingIds.push(readingId);
    if (kid.deletedAiReadingIds.length > 200) kid.deletedAiReadingIds.shift();
  }
  kid.updatedAt = Date.now();
  saveState(state, { changedKidId: kidId });
  return kid.savedAiReadings.length < before;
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
    kid.starVault.ledger.unshift({
      id: `sync-${Date.now()}`,
      createdAt: Date.now(),
      ts: nowTimestampLabel(),
      unitCode: '跨機同步',
      label: `從另一台 iPad 同步匯入金庫星數 (+${diff} ★)`,
      stars: diff,
      kind: 'bonus'
    });
    recomputeVaultTotals(kid.starVault);
    kid.updatedAt = Date.now();
    saveState(state, { changedKidId: kid.id });
  }
  return { kidName: kid.name, lifetime: kid.starVault.lifetimeStars };
}

// =========================================================
// IndexedDB Audio Cache & Persistent App Meta Store (DB v6)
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
          } else if (e.oldVersion > 0 && e.oldVersion < 6) {
            // Auto-purge all legacy v5 gpt-audio cached clips cleanly!
            try {
              e.target.transaction.objectStore('audioCache').clear();
            } catch {}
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

export async function deleteCachedAudio(key) {
  const db = await openMediaDB();
  if (!db) return false;
  return withTimeout(
    new Promise((resolve) => {
      try {
        const tx = db.transaction('audioCache', 'readwrite');
        tx.objectStore('audioCache').delete(key);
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
