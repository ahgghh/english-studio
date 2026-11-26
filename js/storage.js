// =========================================================
// Everyday English Studio V2 — Clean Local Storage & IndexedDB
// Per-unit 4-skill 1-5 Star Scores, Reading Scores & Dual-iPad Sync
// =========================================================

const STATE_KEY_V2 = 'english_studio_v2';
const LEGACY_STATE_KEY_V1 = 'storyquest_state_v1';
const DB_NAME = 'EnglishStudioMediaDB';
const DB_VERSION = 4; // v4 stores Safari-safe { bytes: ArrayBuffer, mime } with timeout guards

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function readLegacyOpenRouter() {
  try {
    const raw = localStorage.getItem(LEGACY_STATE_KEY_V1);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.openrouter || null;
  } catch {
    return null;
  }
}

export function createDefaultState() {
  const legacyOr = readLegacyOpenRouter();
  return {
    version: 2,
    deviceDefaultKid: null, // null | 'sean' | 'kadrian'
    coPlayTips: true,
    parentPin: '1234',
    openrouter: {
      apiKey: legacyOr?.apiKey || '',
      chatModel: legacyOr?.chatModel || 'google/gemini-2.5-flash',
      ttsModel: 'openai/gpt-4o-mini-tts-2025-12-15',
      ttsVoice: legacyOr?.ttsVoice || 'coral',
      dailyLimit: Math.max(300, legacyOr?.dailyLimit || 300),
      usageDate: todayKey(),
      usageCount: 0
    },
    familyGoal: {
      title: 'Sean & Kadrian 共同星數目標',
      targetStars: 60,
      externalStars: { sean: 0, kadrian: 0 }
    },
    kids: {
      sean: {
        id: 'sean',
        name: 'Sean',
        age: 7,
        theme: 'sean',
        defaultKeyboard: 'guided', // 'guided' (filtered distractors) | 'qwerty'
        currentUnitId: 'u01-ae',
        streak: 0,
        lastActiveDate: null,
        unitScores: {}, // { [unitId]: { sound: 0..5, spell: 0..5, speak: 0..5, read: 0..5 } }
        readingScores: {}, // { [readingId]: 0..5 }
        savedAiReadings: [], // Permanently saved AI-generated passages
        trickyItems: {}, // { label: missCount }
        practiceDays: []
      },
      kadrian: {
        id: 'kadrian',
        name: 'Kadrian',
        age: 9,
        theme: 'kadrian',
        defaultKeyboard: 'qwerty',
        currentUnitId: 'u02-digraphs',
        streak: 0,
        lastActiveDate: null,
        unitScores: {},
        readingScores: {},
        savedAiReadings: [],
        trickyItems: {},
        practiceDays: []
      }
    }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY_V2);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    const merged = {
      ...def,
      ...parsed,
      openrouter: { ...def.openrouter, ...(parsed.openrouter || {}) },
      familyGoal: {
        ...def.familyGoal,
        ...(parsed.familyGoal || {}),
        externalStars: {
          ...def.familyGoal.externalStars,
          ...(parsed.familyGoal?.externalStars || {})
        }
      },
      kids: {
        sean: { ...def.kids.sean, ...(parsed.kids?.sean || {}) },
        kadrian: { ...def.kids.kadrian, ...(parsed.kids?.kadrian || {}) }
      }
    };
    // Auto-upgrade legacy unversioned TTS model ID & low old 60-call limit
    if (merged.openrouter.ttsModel === 'openai/gpt-4o-mini-tts') {
      merged.openrouter.ttsModel = 'openai/gpt-4o-mini-tts-2025-12-15';
    }
    if ((merged.openrouter.dailyLimit || 0) < 200) {
      merged.openrouter.dailyLimit = 300;
    }
    return merged;
  } catch (e) {
    console.warn('loadState fallback:', e);
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STATE_KEY_V2, JSON.stringify(state));
  } catch (e) {
    console.warn('saveState error:', e);
  }
}

export function getUnitScores(kid, unitId) {
  return (
    kid.unitScores?.[unitId] || {
      sound: 0,
      spell: 0,
      speak: 0,
      read: 0
    }
  );
}

export function getKidTotalStars(kid) {
  let total = 0;
  for (const scores of Object.values(kid.unitScores || {})) {
    total += (scores.sound || 0) + (scores.spell || 0) + (scores.speak || 0) + (scores.read || 0);
  }
  return total;
}

export function getFamilyStars(state) {
  const seanLocal = getKidTotalStars(state.kids.sean);
  const kadrianLocal = getKidTotalStars(state.kids.kadrian);
  const seanStars = Math.max(seanLocal, state.familyGoal.externalStars.sean || 0);
  const kadrianStars = Math.max(kadrianLocal, state.familyGoal.externalStars.kadrian || 0);
  return { seanStars, kadrianStars, total: seanStars + kadrianStars };
}

function touchDailyStreak(kid) {
  const t = todayKey();
  if (!kid.practiceDays) kid.practiceDays = [];
  if (!kid.practiceDays.includes(t)) {
    kid.practiceDays.push(t);
    if (kid.practiceDays.length > 90) kid.practiceDays.shift();
  }
  if (kid.lastActiveDate !== t) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
    kid.streak = kid.lastActiveDate === yKey ? kid.streak + 1 : 1;
    kid.lastActiveDate = t;
  }
}

export function recordUnitSkillScore(state, kidId, unitId, skillKey, stars) {
  const kid = state.kids[kidId];
  const clamped = Math.max(1, Math.min(5, Math.round(stars)));
  if (!kid.unitScores) kid.unitScores = {};
  if (!kid.unitScores[unitId]) {
    kid.unitScores[unitId] = { sound: 0, spell: 0, speak: 0, read: 0 };
  }
  const prev = kid.unitScores[unitId][skillKey] || 0;
  const improved = clamped > prev;
  kid.unitScores[unitId][skillKey] = Math.max(prev, clamped);
  kid.currentUnitId = unitId;
  touchDailyStreak(kid);
  saveState(state);
  return { best: kid.unitScores[unitId][skillKey], improved, earned: clamped };
}

export function recordReadingScore(state, kidId, readingId, unitId, stars) {
  const kid = state.kids[kidId];
  const clamped = Math.max(1, Math.min(5, Math.round(stars)));
  if (!kid.readingScores) kid.readingScores = {};
  kid.readingScores[readingId] = Math.max(kid.readingScores[readingId] || 0, clamped);
  if (unitId) {
    return recordUnitSkillScore(state, kidId, unitId, 'read', clamped);
  }
  touchDailyStreak(kid);
  saveState(state);
  return { best: kid.readingScores[readingId], improved: true, earned: clamped };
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

export function createSyncCode(state, kidId) {
  const kid = state.kids[kidId];
  const payload = {
    k: kidId,
    s: getKidTotalStars(kid),
    st: kid.streak,
    d: todayKey()
  };
  return 'ES2-' + btoa(JSON.stringify(payload)).replace(/=+$/, '');
}

export function applySyncCode(state, code) {
  const cleaned = (code || '').trim();
  if (!cleaned.startsWith('ES2-')) throw new Error('同步碼格式不正確，應以 ES2- 開頭');
  const parsed = JSON.parse(atob(cleaned.slice(4)));
  if (!parsed || (parsed.k !== 'sean' && parsed.k !== 'kadrian')) {
    throw new Error('找不到對應的學習者資料');
  }
  const prev = state.familyGoal.externalStars[parsed.k] || 0;
  state.familyGoal.externalStars[parsed.k] = Math.max(prev, Number(parsed.s) || 0);
  saveState(state);
  return parsed;
}

export function checkApiQuota(state) {
  const t = todayKey();
  if (state.openrouter.usageDate !== t) {
    state.openrouter.usageDate = t;
    state.openrouter.usageCount = 0;
  }
  const limit = state.openrouter.dailyLimit || 200;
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

export function resetKidProgress(state, kidId, { clearAiReadings = false } = {}) {
  const kid = state.kids[kidId];
  if (!kid) return;
  kid.unitScores = {};
  kid.readingScores = {};
  kid.trickyItems = {};
  kid.practiceDays = [];
  kid.streak = 0;
  kid.lastActiveDate = null;
  kid.currentUnitId = 'u01-ae';
  if (clearAiReadings) kid.savedAiReadings = [];
  saveState(state);
}

export function resetAllProgress(state, { clearAiReadings = false } = {}) {
  resetKidProgress(state, 'sean', { clearAiReadings });
  resetKidProgress(state, 'kadrian', { clearAiReadings });
}

export function saveAiReading(state, kidId, passage) {
  const kid = state.kids[kidId];
  if (!Array.isArray(kid.savedAiReadings)) kid.savedAiReadings = [];
  if (!kid.savedAiReadings.find((r) => r.id === passage.id)) {
    kid.savedAiReadings.unshift(passage);
    if (kid.savedAiReadings.length > 60) kid.savedAiReadings.length = 60;
    saveState(state);
  }
}

// =========================================================
// IndexedDB Audio Cache (Timeout-Protected + Safari-Safe ArrayBuffer)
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
          if (db.objectStoreNames.contains('audioCache')) {
            db.deleteObjectStore('audioCache');
          }
          db.createObjectStore('audioCache', { keyPath: 'key' });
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
