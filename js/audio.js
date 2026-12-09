// =========================================================
// Everyday English Studio V5 — Zero-Delay Static MP3 + Dedicated TTS Audio Engine
// 1. 0.05s Instant Static Azure MP3 playback across 3 voices (Ava / Aria / Andrew)
// 2. Dedicated Pure-TTS v6 cache with MP3 magic-byte validation (zero corrupted audio!)
// 3. Race-free iPad Safari audio unlock & sequence priming
// 4. Unified Mic Hardware Lifecycle Cleanup (stopAllAudioAndMic) + Overlap-free Playback
// =========================================================

import {
  DEFAULT_TTS_MODEL,
  deleteCachedAudio,
  getCachedAudio,
  normalizeTtsModel,
  setCachedAudio
} from './storage.js';
import { STATIC_AUDIO_HASHES, STATIC_AUDIO_VOICES } from './curriculum/audioManifest.js';
import { hashAudioText } from './vault.js';
import { hasMp3Header, synthesizeSpeechOpenRouter } from './openrouter.js';

let audioCtx = null;
let sharedAudioEl = null;
let currentBlobUrl = null;
let speakSessionId = 0;
let activeAbortController = null;
let activeMicAbort = null;
let loadingBadgeEl = null;
const memAudioCache = new Map(); // Instant 0ms RAM Blob cache

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function getSharedAudioEl() {
  if (!sharedAudioEl) {
    sharedAudioEl = document.createElement('audio');
    sharedAudioEl.setAttribute('playsinline', '');
    sharedAudioEl.setAttribute('webkit-playsinline', '');
    sharedAudioEl.preload = 'auto';
    sharedAudioEl.style.display = 'none';
    document.body.appendChild(sharedAudioEl);
  }
  return sharedAudioEl;
}

let unlockedOnce = false;
function initPassiveAudioUnlock() {
  const onFirstTap = () => {
    if (unlockedOnce) return;
    unlockedOnce = true;
    ensureAudioCtx();
    const el = getSharedAudioEl();
    // Only prime if no real speakText session has started yet!
    if (speakSessionId === 0 && !el.src) {
      const unlockToken = speakSessionId;
      try {
        el.src = SILENT_WAV_DATA_URI;
        el.muted = true;
        const p = el.play();
        if (p && p.then) {
          p.then(() => {
            if (speakSessionId === unlockToken && el.src.startsWith('data:audio/wav;base64,UklGRig')) {
              el.pause();
              el.muted = false;
            }
          }).catch(() => {
            if (speakSessionId === unlockToken) el.muted = false;
          });
        } else if (speakSessionId === unlockToken) {
          el.muted = false;
        }
      } catch {
        if (speakSessionId === unlockToken) el.muted = false;
      }
    }
    window.removeEventListener('pointerdown', onFirstTap, true);
  };
  window.addEventListener('pointerdown', onFirstTap, true);
}
initPassiveAudioUnlock();

// Call synchronously inside click handlers before multi-sentence async sequences on iPad Safari
export function primeAudioForSequence() {
  ensureAudioCtx();
  if (unlockedOnce) return;
  unlockedOnce = true;
  const el = getSharedAudioEl();
  if (speakSessionId === 0 && !el.src) {
    const token = speakSessionId;
    try {
      el.src = SILENT_WAV_DATA_URI;
      el.muted = true;
      const p = el.play();
      if (p && p.then) {
        p.then(() => {
          if (speakSessionId === token) {
            el.pause();
            el.muted = false;
          }
        }).catch(() => {
          if (speakSessionId === token) el.muted = false;
        });
      }
    } catch {}
  }
}

function setLoadingIndicator(visible, label = '正在合成真人語音...') {
  if (!loadingBadgeEl) {
    loadingBadgeEl = document.createElement('div');
    loadingBadgeEl.className = 'audio-loading-pill hidden';
    document.body.appendChild(loadingBadgeEl);
  }
  if (visible) {
    loadingBadgeEl.textContent = label;
    loadingBadgeEl.classList.remove('hidden');
  } else {
    loadingBadgeEl.classList.add('hidden');
  }
}

export function ensureAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// =========================================================
// Musical SFX & Golden Star Celebration VFX
// =========================================================

export function playSfx(type = 'tap') {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const note = (freq, start, dur, vol = 0.08, wave = 'sine') => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.0005, now + start);
      gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    } catch {}
  };

  if (type === 'tap') {
    note(520, 0, 0.05, 0.055, 'triangle');
  } else if (type === 'ok') {
    note(523.25, 0, 0.11, 0.085, 'triangle');
    note(659.25, 0.075, 0.16, 0.095, 'triangle');
  } else if (type === 'star5') {
    note(523.25, 0, 0.14, 0.09, 'triangle');
    note(659.25, 0.07, 0.15, 0.095, 'triangle');
    note(783.99, 0.14, 0.17, 0.1, 'triangle');
    note(1046.5, 0.21, 0.32, 0.115, 'sine');
  } else if (type === 'vault' || type === 'complete') {
    note(587.33, 0, 0.11, 0.085, 'triangle');
    note(783.99, 0.08, 0.13, 0.095, 'triangle');
    note(987.77, 0.16, 0.18, 0.1, 'sine');
    note(1174.66, 0.24, 0.34, 0.11, 'sine');
  } else if (type === 'milestone') {
    note(523.25, 0, 0.12, 0.09, 'triangle');
    note(659.25, 0.1, 0.12, 0.095, 'triangle');
    note(783.99, 0.2, 0.14, 0.1, 'triangle');
    note(1046.5, 0.3, 0.18, 0.11, 'sine');
    note(1318.51, 0.42, 0.42, 0.12, 'sine');
  } else if (type === 'miss') {
    note(310, 0, 0.11, 0.065, 'sine');
    note(265, 0.09, 0.14, 0.055, 'sine');
  }
}

export function triggerStarCelebration({ stars = 3, vaultReceipt = null } = {}) {
  if (typeof document === 'undefined' || stars <= 0) return;
  const count = stars >= 5 ? 18 : stars >= 4 ? 12 : 7;
  const layer = document.createElement('div');
  layer.className = 'vfx-celebration-layer';
  document.body.appendChild(layer);

  const vaultBtn = document.getElementById('btn-vault-chip');
  const targetRect = vaultBtn ? vaultBtn.getBoundingClientRect() : null;
  const targetX = targetRect ? targetRect.left + targetRect.width / 2 : window.innerWidth / 2;
  const targetY = targetRect ? targetRect.top + targetRect.height / 2 : 36;

  const startX = window.innerWidth / 2;
  const startY = Math.min(window.innerHeight * 0.56, 460);

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'vfx-star-particle';
    p.textContent = i % 3 === 0 ? '✦' : '★';
    const spreadX = (Math.random() - 0.5) * 220;
    const spreadY = (Math.random() - 0.5) * 110;
    p.style.left = `${startX + spreadX}px`;
    p.style.top = `${startY + spreadY}px`;
    const dx = targetX - (startX + spreadX);
    const dy = targetY - (startY + spreadY);
    p.style.setProperty('--dx', `${dx}px`);
    p.style.setProperty('--dy', `${dy}px`);
    p.style.animationDelay = `${i * 38}ms`;
    layer.appendChild(p);
  }

  if (vaultReceipt && vaultReceipt.deposited > 0 && vaultBtn) {
    setTimeout(() => {
      vaultBtn.classList.remove('vault-pulse');
      void vaultBtn.offsetWidth;
      vaultBtn.classList.add('vault-pulse');

      const pill = document.createElement('div');
      pill.className = 'vault-deposit-float';
      pill.textContent = `+${vaultReceipt.deposited} ★ 已存入時光金庫`;
      pill.style.left = `${targetX}px`;
      pill.style.top = `${(targetRect?.bottom || 48) + 8}px`;
      document.body.appendChild(pill);
      setTimeout(() => pill.remove(), 1800);
    }, 520);
  }

  setTimeout(() => layer.remove(), 1650);
}

// =========================================================
// Zero-Latency Static MP3 + Dedicated Pure-TTS v6 Playback
// =========================================================

function revokeCurrentBlobUrl() {
  if (currentBlobUrl) {
    try {
      URL.revokeObjectURL(currentBlobUrl);
    } catch {}
    currentBlobUrl = null;
  }
}

async function readBlobHeadBytes(blob, len = 16) {
  const slice = blob.slice(0, len);
  if (typeof slice.arrayBuffer === 'function') {
    return new Uint8Array(await slice.arrayBuffer());
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result));
    reader.onerror = () => reject(reader.error || new Error('FileReader error'));
    reader.readAsArrayBuffer(slice);
  });
}

export async function isValidAudioBlob(blob) {
  if (!blob || blob.size < 400) return false;
  try {
    const head = await readBlobHeadBytes(blob, 16);
    if (!head || head.length < 4) return false;
    // Valid MP3 header (checks 16-byte head only; full blob size already verified >= 400 above!)
    if (hasMp3Header(head)) return true;
    // Valid RIFF/WAVE
    if (head[0] === 0x52 && head[1] === 0x49 && head[2] === 0x46 && head[3] === 0x46) return true;
    // Valid OggS
    if (head[0] === 0x4f && head[1] === 0x67 && head[2] === 0x67 && head[3] === 0x53) return true;
    return false;
  } catch {
    return false;
  }
}

function restoreBlob(stored) {
  if (!stored) return null;
  if (stored instanceof Blob) return stored;
  if (stored.bytes && stored.mime) {
    return new Blob([stored.bytes], { type: stored.mime });
  }
  return null;
}

function buildDynamicCacheKey(state, activeVoice, cleanText) {
  const ttsModel = normalizeTtsModel(state?.openrouter?.ttsModel || DEFAULT_TTS_MODEL);
  return `v6tts:${ttsModel}:${activeVoice}:${cleanText.toLowerCase()}`;
}

async function persistAudioBlob(cacheKey, blob) {
  memAudioCache.set(cacheKey, blob);
  try {
    const bytes = await blob.arrayBuffer();
    await setCachedAudio(cacheKey, { bytes, mime: blob.type || 'audio/mpeg' });
  } catch {}
}

async function lookupCachedBlob(cacheKey) {
  if (memAudioCache.has(cacheKey)) {
    const mem = memAudioCache.get(cacheKey);
    if (await isValidAudioBlob(mem)) return mem;
    memAudioCache.delete(cacheKey);
  }
  const stored = await getCachedAudio(cacheKey);
  const blob = restoreBlob(stored);
  if (blob) {
    if (await isValidAudioBlob(blob)) {
      memAudioCache.set(cacheKey, blob);
      return blob;
    }
    // Auto-purge corrupted cache entry
    deleteCachedAudio(cacheKey).catch(() => {});
  }
  return null;
}

export function resolveActiveVoice(state, explicitVoice = null) {
  const v = explicitVoice || state?.activeVoice || state?.openrouter?.ttsVoice || 'coral';
  return STATIC_AUDIO_VOICES.includes(v) ? v : 'coral';
}

export function setLivePlaybackRate(rate) {
  const clamped = Math.max(0.5, Math.min(1.2, Number(rate) || 1.0));
  if (sharedAudioEl && !sharedAudioEl.paused) {
    try {
      sharedAudioEl.preservesPitch = true;
      sharedAudioEl.webkitPreservesPitch = true;
      sharedAudioEl.mozPreservesPitch = true;
      sharedAudioEl.playbackRate = clamped;
    } catch {}
  }
}

export function stopSpeaking() {
  speakSessionId += 1;
  setLoadingIndicator(false);
  if (activeAbortController) {
    try {
      activeAbortController.abort();
    } catch {}
    activeAbortController = null;
  }
  if (sharedAudioEl) {
    try {
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
      sharedAudioEl.onloadedmetadata = null;
      sharedAudioEl.onplaying = null;
      sharedAudioEl.pause();
      sharedAudioEl.currentTime = 0;
    } catch {}
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

export function stopAllAudioAndMic() {
  stopSpeaking();
  if (activeMicAbort) {
    const fn = activeMicAbort;
    activeMicAbort = null;
    try {
      fn();
    } catch {}
  }
}

function playAudioUrlAtRate(srcUrl, playbackRate, expectedSession) {
  return new Promise((resolve) => {
    if (expectedSession !== speakSessionId) return resolve(false);
    const el = getSharedAudioEl();

    const applyRate = () => {
      try {
        el.preservesPitch = true;
        el.webkitPreservesPitch = true;
        el.mozPreservesPitch = true;
        el.defaultPlaybackRate = playbackRate;
        el.playbackRate = playbackRate;
      } catch {}
    };

    el.muted = false;
    el.pause();
    el.src = srcUrl;
    applyRate();

    let settled = false;
    const watchdog = setTimeout(() => finish(false), 28000);

    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(watchdog);
      el.onended = null;
      el.onerror = null;
      el.onloadedmetadata = null;
      el.onplaying = null;
      resolve(ok);
    };

    el.onloadedmetadata = () => applyRate();
    el.onplaying = () => applyRate();
    el.onended = () => finish(true);
    el.onerror = () => finish(false);

    el.load();
    applyRate();
    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (expectedSession !== speakSessionId) {
            el.pause();
            finish(false);
            return;
          }
          applyRate();
        })
        .catch(() => finish(false));
    }
  });
}

function playBlobAtRate(blob, playbackRate, expectedSession) {
  if (expectedSession !== speakSessionId) return Promise.resolve(false);
  const typedBlob = blob.type ? blob : new Blob([blob], { type: 'audio/mpeg' });
  revokeCurrentBlobUrl();
  currentBlobUrl = URL.createObjectURL(typedBlob);
  return playAudioUrlAtRate(currentBlobUrl, playbackRate, expectedSession);
}

// Overlap-free playback for child's own recorded WAV blob URL
export function playRecordingBlobUrl(url) {
  if (!url) return Promise.resolve(false);
  stopSpeaking();
  const mySession = speakSessionId;
  ensureAudioCtx();
  return playAudioUrlAtRate(url, 1.0, mySession);
}

export function speakBrowserTTS(text, rate = 1.0, expectedSession = null) {
  return new Promise((resolve) => {
    if (expectedSession !== null && expectedSession !== speakSessionId) return resolve(false);
    if (!('speechSynthesis' in window)) return resolve(false);
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = Math.max(0.5, Math.min(1.2, rate));
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices() || [];
      const preferred =
        voices.find((v) => /Premium|Enhanced|Natural/i.test(v.name) && v.lang === 'en-US') ||
        voices.find((v) => /Ava|Samantha|Nicky|Allison|Aaron|Google US English/i.test(v.name) && v.lang.startsWith('en')) ||
        voices.find((v) => v.lang === 'en-US') ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utter.voice = preferred;

      const fallbackTimer = setTimeout(() => resolve(true), 14000);
      utter.onend = () => {
        clearTimeout(fallbackTimer);
        resolve(true);
      };
      utter.onerror = () => {
        clearTimeout(fallbackTimer);
        resolve(false);
      };
      window.speechSynthesis.speak(utter);
    } catch {
      resolve(false);
    }
  });
}

function hasStaticMp3(voice, hash) {
  return STATIC_AUDIO_HASHES.has(`${voice}:${hash}`) || STATIC_AUDIO_HASHES.has(hash);
}

export async function prefetchTextAudio(text, { state = null, voice = null, signal = undefined } = {}) {
  const clean = (text || '').trim();
  if (!clean) return false;
  const activeVoice = resolveActiveVoice(state, voice);
  const hash = hashAudioText(clean);

  // 1. Static MP3 on CDN -> warm into RAM cache
  if (hasStaticMp3(activeVoice, hash)) {
    const staticKey = `static:${activeVoice}:${hash}`;
    if (!memAudioCache.has(staticKey)) {
      try {
        const resp = await fetch(`./assets/audio/${activeVoice}/${hash}.mp3`, { signal });
        if (resp.ok) {
          const b = await resp.blob();
          if (await isValidAudioBlob(b)) {
            memAudioCache.set(staticKey, b);
            return true;
          }
        }
      } catch {
        return false;
      }
    }
    return true;
  }

  if (!state?.openrouter?.apiKey) return false;
  const cacheKey = buildDynamicCacheKey(state, activeVoice, clean);
  const existing = await lookupCachedBlob(cacheKey);
  if (existing) return true;

  try {
    const res = await synthesizeSpeechOpenRouter({ state, text: clean, voice: activeVoice, signal });
    if (res?.blob && (await isValidAudioBlob(res.blob))) {
      await persistAudioBlob(cacheKey, res.blob);
      return true;
    }
  } catch {}
  return false;
}

// Pre-bake an array of sentences with bounded concurrency (4 at a time)
export async function prebakeAudioBatch(texts = [], { state = null, voice = null, timeoutMs = 16000 } = {}) {
  const unique = Array.from(new Set(texts.map((t) => (t || '').trim()).filter(Boolean)));
  if (!unique.length || !state?.openrouter?.apiKey) {
    return { total: unique.length, ready: 0, failed: unique.length };
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  let ready = 0;
  let cursor = 0;
  const concurrency = Math.min(4, unique.length);

  const worker = async () => {
    while (cursor < unique.length && !ctrl.signal.aborted) {
      const idx = cursor++;
      const ok = await prefetchTextAudio(unique[idx], { state, voice, signal: ctrl.signal }).catch(() => false);
      if (ok) ready += 1;
    }
  };

  try {
    await Promise.all(Array.from({ length: concurrency }, () => worker()));
  } finally {
    clearTimeout(timer);
  }
  return { total: unique.length, ready, failed: unique.length - ready };
}

export async function speakText(text, { state = null, voice = null, rate = 1.0, skipCache = false } = {}) {
  const clean = (text || '').trim();
  if (!clean) return { source: 'none', error: '' };

  stopSpeaking();
  const mySession = speakSessionId;
  const controller = new AbortController();
  activeAbortController = controller;

  const clampedRate = Math.max(0.5, Math.min(1.2, Number(rate) || 1.0));
  const activeVoice = resolveActiveVoice(state, voice);
  const hash = hashAudioText(clean);
  const cacheKey = buildDynamicCacheKey(state, activeVoice, clean);

  try {
    // 1. Instant Static Pre-baked Azure MP3
    if (!skipCache && hasStaticMp3(activeVoice, hash)) {
      const staticKey = `static:${activeVoice}:${hash}`;
      let blob = memAudioCache.get(staticKey);
      if (!blob) {
        const staticUrl = `./assets/audio/${activeVoice}/${hash}.mp3`;
        try {
          const resp = await fetch(staticUrl, { signal: controller.signal });
          if (resp.ok) {
            const fetched = await resp.blob();
            if (await isValidAudioBlob(fetched)) {
              blob = fetched;
              memAudioCache.set(staticKey, blob);
            }
          }
        } catch {}
      }
      if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
      if (blob) {
        ensureAudioCtx();
        let ok = await playBlobAtRate(blob, clampedRate, mySession);
        if (!ok && mySession === speakSessionId) {
          await new Promise((r) => setTimeout(r, 90));
          ensureAudioCtx();
          ok = await playBlobAtRate(blob, clampedRate, mySession);
        }
        if (ok) return { source: 'static-mp3', error: '' };
      }
    }

    // 2. Validated v6 Dedicated-TTS Cache (Memory / IndexedDB)
    if (!skipCache) {
      const cachedBlob = await lookupCachedBlob(cacheKey);
      if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
      if (cachedBlob) {
        ensureAudioCtx();
        const ok = await playBlobAtRate(cachedBlob, clampedRate, mySession);
        if (ok) return { source: 'cache', error: '' };
      }
    }

    // 3. Dedicated OpenRouter Pure-TTS (/api/v1/audio/speech)
    let apiError = '';
    if (state?.openrouter?.apiKey) {
      setLoadingIndicator(true, '正在合成真人語音...');
      const res = await synthesizeSpeechOpenRouter({
        state,
        text: clean,
        voice: activeVoice,
        signal: controller.signal
      });
      if (mySession === speakSessionId) setLoadingIndicator(false);

      if (res?.aborted || mySession !== speakSessionId) {
        return { source: 'aborted', error: '' };
      }

      if (res?.blob && (await isValidAudioBlob(res.blob))) {
        await persistAudioBlob(cacheKey, res.blob);
        if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
        ensureAudioCtx();
        let ok = await playBlobAtRate(res.blob, clampedRate, mySession);
        if (!ok && mySession === speakSessionId) {
          await new Promise((r) => setTimeout(r, 90));
          ensureAudioCtx();
          ok = await playBlobAtRate(res.blob, clampedRate, mySession);
        }
        if (ok) return { source: res.source || 'openrouter-tts', model: res.model || '', error: '' };
        apiError = '瀏覽器播放失敗';
      } else if (res?.error) {
        apiError = res.error;
      }
    }

    // 4. Last-resort offline fallback
    if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
    await speakBrowserTTS(clean, clampedRate, mySession);
    return { source: 'browser', error: apiError };
  } catch (err) {
    if (mySession === speakSessionId) setLoadingIndicator(false);
    if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
    await speakBrowserTTS(clean, clampedRate, mySession);
    return { source: 'browser', error: err?.message || '未知錯誤' };
  } finally {
    if (mySession === speakSessionId) {
      setLoadingIndicator(false);
    }
  }
}

// =========================================================
// Crash-Free Single-Context 16kHz PCM WAV Recorder + Anti-Shout Physics
// =========================================================

function downsampleBuffer(buffer, inputSampleRate, targetSampleRate = 16000) {
  if (inputSampleRate === targetSampleRate) return buffer;
  const ratio = inputSampleRate / targetSampleRate;
  const newLen = Math.round(buffer.length / ratio);
  const result = new Float32Array(newLen);
  let offsetResult = 0;
  let offsetBuffer = 0;
  while (offsetResult < result.length) {
    const nextOffsetBuffer = Math.min(buffer.length, Math.round((offsetResult + 1) * ratio));
    let accum = 0;
    let count = 0;
    for (let i = offsetBuffer; i < nextOffsetBuffer; i++) {
      accum += buffer[i];
      count += 1;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult += 1;
    offsetBuffer = nextOffsetBuffer;
  }
  return result;
}

function analyzeSpeechAcoustics(samples16k, sampleRate = 16000) {
  const totalSec = samples16k.length / sampleRate;
  if (!samples16k.length || totalSec < 0.12) {
    return {
      durationSec: totalSec,
      voicedDurationSec: 0,
      peakAbs: 0,
      clipRatio: 0,
      rmsP90: 0,
      syllablePeaks: 0,
      isSilent: true,
      isShouting: false
    };
  }

  let peakAbs = 0;
  for (let i = 0; i < samples16k.length; i++) {
    const a = Math.abs(samples16k[i]);
    if (a > peakAbs) peakAbs = a;
  }

  const frameSize = Math.round(sampleRate * 0.02);
  const frameRms = [];
  let voicedFrames = 0;
  let voicedSamples = 0;
  let clippedSamples = 0;

  for (let off = 0; off + frameSize <= samples16k.length; off += frameSize) {
    let sumSq = 0;
    let frameClips = 0;
    for (let i = 0; i < frameSize; i++) {
      const v = samples16k[off + i];
      const av = Math.abs(v);
      sumSq += v * v;
      if (av >= 0.93) frameClips += 1;
    }
    const rms = Math.sqrt(sumSq / frameSize);
    if (rms > 0.016) {
      voicedFrames += 1;
      voicedSamples += frameSize;
      clippedSamples += frameClips;
      frameRms.push(rms);
    }
  }

  const voicedDurationSec = (voicedFrames * frameSize) / sampleRate;
  const clipRatio = voicedSamples > 0 ? clippedSamples / voicedSamples : 0;
  const sortedRms = [...frameRms].sort((a, b) => a - b);
  const rmsP90 = sortedRms.length ? sortedRms[Math.floor(sortedRms.length * 0.9)] : 0;

  let syllablePeaks = 0;
  let lastPeakFrame = -8;
  for (let f = 1; f + 1 < frameRms.length; f++) {
    if (
      frameRms[f] > 0.03 &&
      frameRms[f] >= frameRms[f - 1] &&
      frameRms[f] >= frameRms[f + 1] &&
      f - lastPeakFrame >= 5
    ) {
      syllablePeaks += 1;
      lastPeakFrame = f;
    }
  }
  if (voicedDurationSec >= 0.2 && syllablePeaks === 0) syllablePeaks = 1;

  const isSilent = voicedDurationSec < 0.16 || peakAbs < 0.02;
  const isShouting = !isSilent && (clipRatio > 0.024 || (peakAbs >= 0.98 && rmsP90 > 0.48 && clipRatio > 0.01));

  return {
    durationSec: Number(totalSec.toFixed(2)),
    voicedDurationSec: Number(voicedDurationSec.toFixed(2)),
    peakAbs: Number(peakAbs.toFixed(3)),
    clipRatio: Number(clipRatio.toFixed(4)),
    rmsP90: Number(rmsP90.toFixed(3)),
    syllablePeaks,
    isSilent,
    isShouting
  };
}

function encodeMono16kWav(samples16k, { normalize = true, peakAbs = 0.5 } = {}) {
  const sampleRate = 16000;
  const leadSamples = Math.round(sampleRate * 0.1);
  const tailSamples = Math.round(sampleRate * 0.1);
  const totalSamples = leadSamples + samples16k.length + tailSamples;
  const dataBytes = totalSamples * 2;

  let gain = 1.0;
  if (normalize && peakAbs > 0.02 && peakAbs < 0.65) {
    gain = Math.min(4.0, 0.72 / peakAbs);
  }

  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  let byteOffset = 44 + leadSamples * 2;
  for (let i = 0; i < samples16k.length; i++) {
    const s = Math.max(-1, Math.min(1, samples16k[i] * gain));
    view.setInt16(byteOffset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    byteOffset += 2;
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function startMicRecording({ onLevel, maxSeconds = 8, onAutoStop = null } = {}) {
  stopAllAudioAndMic();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('此瀏覽器不支援麥克風錄音（請在 HTTPS 或主畫面圖示開啟）。');
  }

  const ctx = ensureAudioCtx();
  if (!ctx) {
    throw new Error('無法啟動音訊引擎，請重新整理頁面再試。');
  }
  if (ctx.state === 'suspended') {
    await ctx.resume().catch(() => {});
  }

  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: false
      }
    });
  } catch {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  }

  const inputSampleRate = ctx.sampleRate || 48000;
  const sourceNode = ctx.createMediaStreamSource(stream);
  const processorNode = ctx.createScriptProcessor(4096, 1, 1);
  const silentGain = ctx.createGain();
  silentGain.gain.value = 0;

  const rawChunks = [];
  let totalRawLen = 0;
  let stopped = false;
  let autoStopTimer = null;

  processorNode.onaudioprocess = (ev) => {
    if (stopped) return;
    const input = ev.inputBuffer.getChannelData(0);
    const copy = new Float32Array(input.length);
    copy.set(input);
    rawChunks.push(copy);
    totalRawLen += copy.length;

    if (onLevel) {
      let sumSq = 0;
      let localPeak = 0;
      for (let i = 0; i < copy.length; i++) {
        const av = Math.abs(copy[i]);
        sumSq += copy[i] * copy[i];
        if (av > localPeak) localPeak = av;
      }
      const rms = Math.sqrt(sumSq / copy.length);
      const pct = Math.min(100, Math.round(rms * 280));
      onLevel(pct, localPeak >= 0.93);
    }
  };

  sourceNode.connect(processorNode);
  processorNode.connect(silentGain);
  silentGain.connect(ctx.destination);

  const cleanupHardware = () => {
    try {
      sourceNode.disconnect();
    } catch {}
    try {
      processorNode.disconnect();
    } catch {}
    try {
      silentGain.disconnect();
    } catch {}
    try {
      stream.getTracks().forEach((t) => t.stop());
    } catch {}
  };

  const abort = () => {
    if (stopped) return;
    stopped = true;
    if (autoStopTimer) clearTimeout(autoStopTimer);
    if (activeMicAbort === abort) activeMicAbort = null;
    if (onLevel) onLevel(0, false);
    cleanupHardware();
  };
  activeMicAbort = abort;

  const stop = async () => {
    if (stopped) return null;
    stopped = true;
    if (autoStopTimer) clearTimeout(autoStopTimer);
    if (activeMicAbort === abort) activeMicAbort = null;
    if (onLevel) onLevel(0, false);
    cleanupHardware();

    try {
      const merged = new Float32Array(totalRawLen);
      let off = 0;
      for (const ch of rawChunks) {
        merged.set(ch, off);
        off += ch.length;
      }
      const samples16k = downsampleBuffer(merged, inputSampleRate, 16000);
      const metrics = analyzeSpeechAcoustics(samples16k, 16000);
      const wavBlob = encodeMono16kWav(samples16k, {
        normalize: !metrics.isShouting && !metrics.isSilent,
        peakAbs: metrics.peakAbs
      });
      const arrBuf = await wavBlob.arrayBuffer();
      const base64 = arrayBufferToBase64(arrBuf);
      const objectUrl = URL.createObjectURL(wavBlob);

      return {
        blob: wavBlob,
        objectUrl,
        base64,
        mimeType: 'audio/wav',
        metrics
      };
    } catch (e) {
      console.warn('WAV encode error:', e);
      return null;
    }
  };

  autoStopTimer = setTimeout(() => {
    if (!stopped && onAutoStop) onAutoStop();
  }, Math.max(2000, maxSeconds * 1000));

  return { stop, abort };
}
