// =========================================================
// Everyday English Studio V5 — Cross-iPad Private GitHub Gist Cloud Sync
// - Separate files per kid (sean.json / kadrian.json) eliminate cross-kid overwrite races
// - CRDT-style ledger & score merge guarantees zero star loss & zero double-counting
// - Respects starEpoch & resetStamp so intentional parent resets propagate cleanly
// =========================================================

import {
  createDefaultKid,
  createDefaultVault,
  normalizeKid,
  nowTimestampLabel,
  recomputeVaultTotals,
  saveState,
  STAR_SYSTEM_EPOCH
} from './storage.js';

const GITHUB_API = 'https://api.github.com';
const PAIR_PREFIX = 'EESYNC1-';

let syncState = { status: 'off', message: '', lastSyncAt: '' };
const statusListeners = new Set();
const pushTimers = new Map();
let lastPullAt = 0;
let activePullPromise = null;

function emitSyncStatus(next) {
  syncState = { ...syncState, ...next };
  statusListeners.forEach((fn) => {
    try {
      fn(syncState);
    } catch {}
  });
}

export function getSyncStatus() {
  return { ...syncState };
}

export function subscribeSyncStatus(fn) {
  if (typeof fn !== 'function') return () => {};
  statusListeners.add(fn);
  try {
    fn(syncState);
  } catch {}
  return () => statusListeners.delete(fn);
}

export function isCloudSyncReady(state) {
  return !!(state?.cloudSync?.enabled && state?.cloudSync?.token && state?.cloudSync?.gistId);
}

function buildGithubHeaders(token) {
  return {
    Authorization: `Bearer ${String(token || '').trim()}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };
}

export function encodeSyncPairingCode(token, gistId) {
  const payload = JSON.stringify({ t: String(token || '').trim(), g: String(gistId || '').trim() });
  return PAIR_PREFIX + btoa(unescape(encodeURIComponent(payload))).replace(/=+$/, '');
}

export function decodeSyncPairingCode(rawCode) {
  const cleaned = String(rawCode || '').trim();
  if (!cleaned.startsWith(PAIR_PREFIX)) {
    throw new Error('配對碼格式不正確（應以 EESYNC1- 開頭）');
  }
  let b64 = cleaned.slice(PAIR_PREFIX.length);
  while (b64.length % 4 !== 0) b64 += '=';
  const parsed = JSON.parse(decodeURIComponent(escape(atob(b64))));
  if (!parsed?.t || !parsed?.g) {
    throw new Error('配對碼內容不完整，請重新複製一次');
  }
  return { token: String(parsed.t).trim(), gistId: String(parsed.g).trim() };
}

function mergeScoreMapsMax(localMap = {}, remoteMap = {}) {
  const out = { ...localMap };
  for (const [k, v] of Object.entries(remoteMap || {})) {
    out[k] = Math.max(Number(out[k]) || 0, Number(v) || 0);
  }
  return out;
}

function mergeUnitLevelScores(localScores = {}, remoteScores = {}) {
  const out = {};
  const unitIds = new Set([...Object.keys(localScores || {}), ...Object.keys(remoteScores || {})]);
  for (const uId of unitIds) {
    out[uId] = {};
    for (const lvl of ['lv1', 'lv2', 'lv3']) {
      const l = localScores?.[uId]?.[lvl] || {};
      const r = remoteScores?.[uId]?.[lvl] || {};
      out[uId][lvl] = {
        sound: Math.max(Number(l.sound) || 0, Number(r.sound) || 0),
        spell: Math.max(Number(l.spell) || 0, Number(r.spell) || 0),
        speak: Math.max(Number(l.speak) || 0, Number(r.speak) || 0)
      };
    }
  }
  return out;
}

function mergeAiWordBatches(localBatches = {}, remoteBatches = {}) {
  const out = {};
  const keys = new Set([...Object.keys(localBatches || {}), ...Object.keys(remoteBatches || {})]);
  for (const key of keys) {
    const byId = new Map();
    for (const b of localBatches?.[key] || []) {
      if (b?.id) byId.set(b.id, b);
    }
    for (const b of remoteBatches?.[key] || []) {
      if (b?.id && !byId.has(b.id)) byId.set(b.id, b);
    }
    out[key] = Array.from(byId.values())
      .sort((a, b) => (a.index || 0) - (b.index || 0))
      .slice(-12);
  }
  return out;
}

function parseTxTime(tx) {
  if (typeof tx?.createdAt === 'number' && tx.createdAt > 0) return tx.createdAt;
  const parsed = Date.parse(String(tx?.ts || '').replace(' ', 'T'));
  return Number.isFinite(parsed) ? parsed : 0;
}

function mergeVault(localVault, remoteVault) {
  const lv = { ...createDefaultVault(), ...(localVault || {}) };
  const rv = { ...createDefaultVault(), ...(remoteVault || {}) };

  const ledgerById = new Map();
  for (const tx of lv.ledger || []) {
    if (tx?.id) ledgerById.set(tx.id, tx);
  }
  for (const tx of rv.ledger || []) {
    if (tx?.id && !ledgerById.has(tx.id)) ledgerById.set(tx.id, tx);
  }
  const mergedLedger = Array.from(ledgerById.values()).sort((a, b) => parseTxTime(b) - parseTxTime(a));

  const wishesById = new Map();
  for (const w of lv.wishes || []) {
    if (w?.id) wishesById.set(w.id, w);
  }
  for (const w of rv.wishes || []) {
    if (w?.id && !wishesById.has(w.id)) wishesById.set(w.id, w);
  }
  const mergedWishes = Array.from(wishesById.values()).sort((a, b) => parseTxTime(b) - parseTxTime(a));

  const merged = {
    ...createDefaultVault(),
    archivedEarned: Math.max(Number(lv.archivedEarned) || 0, Number(rv.archivedEarned) || 0),
    archivedSpent: Math.max(Number(lv.archivedSpent) || 0, Number(rv.archivedSpent) || 0),
    archivedSessions: Math.max(Number(lv.archivedSessions) || 0, Number(rv.archivedSessions) || 0),
    ledger: mergedLedger,
    wishes: mergedWishes
  };

  while (merged.ledger.length > 500) {
    const dropped = merged.ledger.pop();
    const dAmt = Math.max(0, Number(dropped?.stars) || 0);
    if (dropped?.kind === 'wish') {
      merged.archivedSpent += dAmt;
    } else {
      merged.archivedEarned += dAmt;
      if (dropped?.kind === 'earn') merged.archivedSessions += 1;
    }
  }

  return recomputeVaultTotals(merged);
}

// Exported for automated unit tests!
export function mergeKidState(localKid, remoteKid) {
  if (!remoteKid || typeof remoteKid !== 'object') return localKid;
  const kidId = localKid?.id || remoteKid?.id || 'sean';
  const defKid = createDefaultKid(
    kidId,
    kidId === 'sean' ? 'Sean' : 'Kadrian',
    kidId === 'sean' ? 'guided' : 'qwerty',
    kidId === 'sean' ? 'coral' : 'sage'
  );
  const local = normalizeKid(defKid, localKid);
  const remote = normalizeKid(defKid, remoteKid);

  // Higher starEpoch or newer intentional resetStamp wins cleanly!
  if (remote.starEpoch > local.starEpoch) return remote;
  if (local.starEpoch > remote.starEpoch) return local;
  if (remote.resetStamp > local.resetStamp) return remote;
  if (local.resetStamp > remote.resetStamp) return local;

  const remoteIsNewer = (remote.updatedAt || 0) >= (local.updatedAt || 0);
  const prefSrc = remoteIsNewer ? remote : local;

  const deletedAiReadingIds = Array.from(
    new Set([...(local.deletedAiReadingIds || []), ...(remote.deletedAiReadingIds || [])])
  ).slice(-200);
  const deletedSet = new Set(deletedAiReadingIds);

  const readingsById = new Map();
  for (const r of [...(remote.savedAiReadings || []), ...(local.savedAiReadings || [])]) {
    if (r?.id && !deletedSet.has(String(r.id)) && !readingsById.has(r.id)) {
      readingsById.set(r.id, r);
    }
  }

  const practiceDays = Array.from(
    new Set([...(local.practiceDays || []), ...(remote.practiceDays || [])])
  )
    .sort()
    .slice(-180);

  return {
    ...local,
    starEpoch: Math.max(local.starEpoch, remote.starEpoch, STAR_SYSTEM_EPOCH),
    resetStamp: Math.max(local.resetStamp || 0, remote.resetStamp || 0),
    updatedAt: Math.max(local.updatedAt || 0, remote.updatedAt || 0),
    level: prefSrc.level,
    readingLevel: prefSrc.readingLevel,
    voice: prefSrc.voice,
    defaultKeyboard: prefSrc.defaultKeyboard,
    currentUnitId: prefSrc.currentUnitId,
    unitLevels: { ...(local.unitLevels || {}), ...(remote.unitLevels || {}), ...(prefSrc.unitLevels || {}) },
    activeWordBatch: {
      ...(local.activeWordBatch || {}),
      ...(remote.activeWordBatch || {}),
      ...(prefSrc.activeWordBatch || {})
    },
    unitLevelScores: mergeUnitLevelScores(local.unitLevelScores, remote.unitLevelScores),
    batchScores: mergeScoreMapsMax(local.batchScores, remote.batchScores),
    unitCompletionBonuses: {
      ...(local.unitCompletionBonuses || {}),
      ...(remote.unitCompletionBonuses || {})
    },
    readingScores: mergeScoreMapsMax(local.readingScores, remote.readingScores),
    aiWordBatches: mergeAiWordBatches(local.aiWordBatches, remote.aiWordBatches),
    heardWords: { ...(local.heardWords || {}), ...(remote.heardWords || {}) },
    trickyWords: mergeScoreMapsMax(local.trickyWords, remote.trickyWords),
    trickyItems: mergeScoreMapsMax(local.trickyItems, remote.trickyItems),
    savedAiReadings: Array.from(readingsById.values()).slice(0, 80),
    deletedAiReadingIds,
    practiceDays,
    starVault: mergeVault(local.starVault, remote.starVault)
  };
}

function wrapKidPayload(kid) {
  return JSON.stringify(
    {
      schemaVersion: 5,
      kidId: kid.id,
      starEpoch: kid.starEpoch || STAR_SYSTEM_EPOCH,
      updatedAt: kid.updatedAt || Date.now(),
      data: kid
    },
    null,
    2
  );
}

function wrapMetaPayload(state) {
  return JSON.stringify(
    {
      schemaVersion: 5,
      app: 'Everyday English Studio',
      starEpoch: state.starEpoch || STAR_SYSTEM_EPOCH,
      updatedAt: new Date().toISOString()
    },
    null,
    2
  );
}

export async function createFamilySyncGist(state, token) {
  const cleanToken = String(token || '').trim();
  if (!cleanToken) throw new Error('請先貼上 GitHub Token（僅需勾選 gist 權限）');

  emitSyncStatus({ status: 'syncing', message: '正在建立家庭雲端金庫...' });
  const res = await fetch(`${GITHUB_API}/gists`, {
    method: 'POST',
    headers: buildGithubHeaders(cleanToken),
    body: JSON.stringify({
      description: 'Everyday English Studio — Family Sync Vault (Private)',
      public: false,
      files: {
        'meta.json': { content: wrapMetaPayload(state) },
        'sean.json': { content: wrapKidPayload(state.kids.sean) },
        'kadrian.json': { content: wrapKidPayload(state.kids.kadrian) }
      }
    })
  });

  if (!res.ok) {
    const errJson = await res.json().catch(() => ({}));
    const msg =
      res.status === 401
        ? 'GitHub Token 無效或已過期，請確認是否勾選 gist 權限'
        : errJson?.message || `建立失敗 (HTTP ${res.status})`;
    emitSyncStatus({ status: 'error', message: msg });
    throw new Error(msg);
  }

  const data = await res.json();
  const ts = nowTimestampLabel();
  state.cloudSync = {
    enabled: true,
    provider: 'github-gist',
    token: cleanToken,
    gistId: data.id,
    lastSyncAt: ts,
    lastError: ''
  };
  saveState(state, { skipSync: true });
  emitSyncStatus({ status: 'synced', message: '已連線雲端同步', lastSyncAt: ts });
  return {
    gistId: data.id,
    pairingCode: encodeSyncPairingCode(cleanToken, data.id)
  };
}

export async function connectWithPairingCode(state, pairingCode) {
  const { token, gistId } = decodeSyncPairingCode(pairingCode);
  emitSyncStatus({ status: 'syncing', message: '正在驗證並連接另一台 iPad...' });

  const res = await fetch(`${GITHUB_API}/gists/${encodeURIComponent(gistId)}`, {
    method: 'GET',
    cache: 'no-store',
    headers: buildGithubHeaders(token)
  });

  if (!res.ok) {
    const msg =
      res.status === 401 || res.status === 404
        ? '配對碼無效或雲端金庫不存在，請重新複製配對碼'
        : `連線失敗 (HTTP ${res.status})`;
    emitSyncStatus({ status: 'error', message: msg });
    throw new Error(msg);
  }

  state.cloudSync = {
    enabled: true,
    provider: 'github-gist',
    token,
    gistId,
    lastSyncAt: nowTimestampLabel(),
    lastError: ''
  };
  saveState(state, { skipSync: true });
  return pullCloudSync(state, { force: true });
}

export async function pullCloudSync(state, { force = false } = {}) {
  if (!isCloudSyncReady(state)) {
    emitSyncStatus({ status: 'off', message: '' });
    return { changed: false, error: '' };
  }

  const now = Date.now();
  if (!force && now - lastPullAt < 3000) {
    return { changed: false, error: '' };
  }
  if (activePullPromise) return activePullPromise;

  activePullPromise = (async () => {
    lastPullAt = Date.now();
    emitSyncStatus({ status: 'syncing', message: '同步中...' });
    try {
      const res = await fetch(`${GITHUB_API}/gists/${encodeURIComponent(state.cloudSync.gistId)}`, {
        method: 'GET',
        cache: 'no-store',
        headers: buildGithubHeaders(state.cloudSync.token)
      });
      if (!res.ok) {
        const msg = `同步失敗 (HTTP ${res.status})`;
        state.cloudSync.lastError = msg;
        emitSyncStatus({ status: 'error', message: msg });
        return { changed: false, error: msg };
      }

      const gist = await res.json();
      const files = gist?.files || {};
      let anyChanged = false;
      const kidsToPushBack = [];

      for (const kidId of ['sean', 'kadrian']) {
        const fileObj = files[`${kidId}.json`];
        if (!fileObj?.content) {
          kidsToPushBack.push(kidId);
          continue;
        }
        try {
          const parsed = JSON.parse(fileObj.content);
          const remoteKid = parsed?.data || parsed;
          const beforeStr = JSON.stringify(state.kids[kidId]);
          const remoteStr = JSON.stringify(remoteKid);
          const merged = mergeKidState(state.kids[kidId], remoteKid);
          const mergedStr = JSON.stringify(merged);
          if (mergedStr !== beforeStr) {
            state.kids[kidId] = merged;
            anyChanged = true;
          }
          if (mergedStr !== remoteStr) {
            kidsToPushBack.push(kidId);
          }
        } catch (e) {
          console.warn(`Cloud sync parse warning for ${kidId}:`, e);
        }
      }

      const ts = nowTimestampLabel();
      state.cloudSync.lastSyncAt = ts;
      state.cloudSync.lastError = '';
      saveState(state, { skipSync: true });
      emitSyncStatus({ status: 'synced', message: '已同步', lastSyncAt: ts });

      // Push back merged superset per-kid if local had newer progress
      for (const kidId of kidsToPushBack) {
        pushKidToCloud(state, kidId).catch(() => {});
      }

      return { changed: anyChanged, error: '' };
    } catch (err) {
      const msg = err?.message || '網路離線，暫存於本機';
      state.cloudSync.lastError = msg;
      emitSyncStatus({ status: 'error', message: '離線暫存' });
      return { changed: false, error: msg };
    } finally {
      activePullPromise = null;
    }
  })();

  return activePullPromise;
}

export async function pushKidToCloud(state, kidId) {
  if (!isCloudSyncReady(state) || !state?.kids?.[kidId]) return false;
  emitSyncStatus({ status: 'syncing', message: '上傳同步中...' });
  try {
    const res = await fetch(`${GITHUB_API}/gists/${encodeURIComponent(state.cloudSync.gistId)}`, {
      method: 'PATCH',
      headers: buildGithubHeaders(state.cloudSync.token),
      body: JSON.stringify({
        files: {
          [`${kidId}.json`]: { content: wrapKidPayload(state.kids[kidId]) }
        }
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ts = nowTimestampLabel();
    state.cloudSync.lastSyncAt = ts;
    state.cloudSync.lastError = '';
    saveState(state, { skipSync: true });
    emitSyncStatus({ status: 'synced', message: '已同步', lastSyncAt: ts });
    return true;
  } catch (err) {
    state.cloudSync.lastError = err?.message || '上傳失敗';
    emitSyncStatus({ status: 'error', message: '離線暫存' });
    return false;
  }
}

export function schedulePushKid(state, kidId, delayMs = 650) {
  if (!isCloudSyncReady(state) || !kidId) return;
  if (pushTimers.has(kidId)) clearTimeout(pushTimers.get(kidId));
  const timer = setTimeout(() => {
    pushTimers.delete(kidId);
    pushKidToCloud(state, kidId).catch(() => {});
  }, delayMs);
  pushTimers.set(kidId, timer);
}

export async function pushAllKidsToCloud(state) {
  if (!isCloudSyncReady(state)) return false;
  emitSyncStatus({ status: 'syncing', message: '全機同步上傳中...' });
  try {
    const res = await fetch(`${GITHUB_API}/gists/${encodeURIComponent(state.cloudSync.gistId)}`, {
      method: 'PATCH',
      headers: buildGithubHeaders(state.cloudSync.token),
      body: JSON.stringify({
        files: {
          'meta.json': { content: wrapMetaPayload(state) },
          'sean.json': { content: wrapKidPayload(state.kids.sean) },
          'kadrian.json': { content: wrapKidPayload(state.kids.kadrian) }
        }
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ts = nowTimestampLabel();
    state.cloudSync.lastSyncAt = ts;
    state.cloudSync.lastError = '';
    saveState(state, { skipSync: true });
    emitSyncStatus({ status: 'synced', message: '已同步', lastSyncAt: ts });
    return true;
  } catch (err) {
    state.cloudSync.lastError = err?.message || '上傳失敗';
    emitSyncStatus({ status: 'error', message: '離線暫存' });
    return false;
  }
}

export function disconnectCloudSync(state) {
  for (const timer of pushTimers.values()) clearTimeout(timer);
  pushTimers.clear();
  state.cloudSync = {
    enabled: false,
    provider: 'github-gist',
    token: '',
    gistId: '',
    lastSyncAt: '',
    lastError: ''
  };
  saveState(state, { skipSync: true });
  emitSyncStatus({ status: 'off', message: '', lastSyncAt: '' });
}
