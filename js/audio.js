// =========================================================
// Everyday English Studio V2.3 — Deadlock-Free Safari Audio Engine
// - In-memory Map + Safari-safe ArrayBuffer IndexedDB cache
// - Hard try/finally loading cleanup (NEVER freezes on "載入中")
// - Safe one-time pointerdown audio unlock (no async pause race!)
// - Real-time setLivePlaybackRate() for instant mid-speech speed changes
// =========================================================

import { getCachedAudio, setCachedAudio } from './storage.js';
import { synthesizeSpeechOpenRouter } from './openrouter.js';

let audioCtx = null;
let sharedAudioEl = null;
let currentBlobUrl = null;
let speakSessionId = 0;
let activeAbortController = null;
let loadingBadgeEl = null;
const memAudioCache = new Map(); // Instant 0ms in-memory Blob cache per session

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

// Unlock audio cleanly ONCE on the very first user tap (never races with real playback!)
let unlockedOnce = false;
function initPassiveAudioUnlock() {
  const onFirstTap = () => {
    if (unlockedOnce) return;
    unlockedOnce = true;
    const el = getSharedAudioEl();
    if (!el.src) {
      try {
        el.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
        el.muted = true;
        const p = el.play();
        if (p && p.then) {
          p.then(() => {
            if (el.src.startsWith('data:audio/wav;base64,UklGRig')) {
              el.pause();
            }
            el.muted = false;
          }).catch(() => {
            el.muted = false;
          });
        } else {
          el.muted = false;
        }
      } catch {
        el.muted = false;
      }
    }
    window.removeEventListener('pointerdown', onFirstTap, true);
  };
  window.addEventListener('pointerdown', onFirstTap, true);
}
initPassiveAudioUnlock();

function setLoadingIndicator(visible, label = '正在載入真人語音...') {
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

function ensureAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSfx(type = 'tap') {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const tone = (freq, start, dur, vol = 0.08) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + start);
    gain.gain.setValueAtTime(0.0005, now + start);
    gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.015);
  };

  if (type === 'tap') {
    tone(480, 0, 0.055, 0.06);
  } else if (type === 'ok') {
    tone(523.25, 0, 0.1, 0.08);
    tone(659.25, 0.08, 0.14, 0.09);
  } else if (type === 'complete') {
    tone(523.25, 0, 0.1, 0.08);
    tone(659.25, 0.09, 0.1, 0.09);
    tone(783.99, 0.18, 0.18, 0.1);
  } else if (type === 'miss') {
    tone(310, 0, 0.12, 0.07);
    tone(275, 0.1, 0.14, 0.06);
  }
}

function revokeCurrentBlobUrl() {
  if (currentBlobUrl) {
    try {
      URL.revokeObjectURL(currentBlobUrl);
    } catch {}
    currentBlobUrl = null;
  }
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function restoreBlob(stored) {
  if (!stored) return null;
  if (stored instanceof Blob) return stored;
  if (stored.bytes && stored.mime) {
    return new Blob([stored.bytes], { type: stored.mime });
  }
  if (typeof stored === 'string' && stored.startsWith('data:')) {
    try {
      const [head, b64] = stored.split(',');
      const mime = (head.match(/data:([^;]+)/) || [])[1] || 'audio/wav';
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Blob([bytes], { type: mime });
    } catch {
      return null;
    }
  }
  return null;
}

async function persistAudioBlob(cacheKey, blob) {
  memAudioCache.set(cacheKey, blob);
  try {
    const bytes = await blob.arrayBuffer();
    await setCachedAudio(cacheKey, { bytes, mime: blob.type || 'audio/wav' });
  } catch {
    // Non-fatal: in-memory cache still works!
  }
}

async function lookupCachedBlob(cacheKey) {
  if (memAudioCache.has(cacheKey)) return memAudioCache.get(cacheKey);
  const stored = await getCachedAudio(cacheKey);
  const blob = restoreBlob(stored);
  if (blob) memAudioCache.set(cacheKey, blob);
  return blob;
}

// Immediately adjust speed of currently playing audio (for live 1.0x / 0.75x / 0.5x switching!)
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

function playBlobAtRate(blob, playbackRate, expectedSession) {
  return new Promise((resolve) => {
    if (expectedSession !== speakSessionId) return resolve(false);
    const typedBlob = blob.type ? blob : new Blob([blob], { type: 'audio/wav' });
    const el = getSharedAudioEl();

    revokeCurrentBlobUrl();
    currentBlobUrl = URL.createObjectURL(typedBlob);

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
    el.src = currentBlobUrl;
    applyRate();

    let settled = false;
    // Safety watchdog so playBlobAtRate can never hang forever if Safari stalls
    const watchdog = setTimeout(() => finish(false), 30000);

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

      const fallbackTimer = setTimeout(() => resolve(true), 15000);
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

export async function prefetchTextAudio(text, { state = null, signal = undefined } = {}) {
  const clean = (text || '').trim();
  if (!clean || !state?.openrouter?.apiKey) return;
  const voice = state?.openrouter?.ttsVoice || 'coral';
  const cacheKey = `${voice}:v4:${clean.toLowerCase()}`;
  const existing = await lookupCachedBlob(cacheKey);
  if (existing) return;
  try {
    const res = await synthesizeSpeechOpenRouter({ state, text: clean, allowChatAudio: true, signal });
    if (res?.blob && res.blob.size > 200) {
      await persistAudioBlob(cacheKey, res.blob);
    }
  } catch {}
}

// Core playback: Hard try/finally guarantees loading badge NEVER freezes!
export async function speakText(text, { state = null, rate = 1.0, skipCache = false } = {}) {
  const clean = (text || '').trim();
  if (!clean) return { source: 'none', error: '' };

  stopSpeaking();
  const mySession = speakSessionId;
  const controller = new AbortController();
  activeAbortController = controller;

  const clampedRate = Math.max(0.5, Math.min(1.2, Number(rate) || 1.0));
  const voice = state?.openrouter?.ttsVoice || 'coral';
  const cacheKey = `${voice}:v4:${clean.toLowerCase()}`;

  try {
    if (!skipCache) {
      const cachedBlob = await lookupCachedBlob(cacheKey);
      if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
      if (cachedBlob) {
        const ok = await playBlobAtRate(cachedBlob, clampedRate, mySession);
        if (ok) return { source: 'cache', error: '' };
      }
    }

    let apiError = '';
    if (state?.openrouter?.apiKey) {
      setLoadingIndicator(true, '正在載入真人語音...');
      const res = await synthesizeSpeechOpenRouter({
        state,
        text: clean,
        allowChatAudio: true,
        signal: controller.signal
      });
      if (mySession === speakSessionId) setLoadingIndicator(false);

      if (res?.aborted || mySession !== speakSessionId) {
        return { source: 'aborted', error: '' };
      }

      if (res?.blob && res.blob.size > 200) {
        await persistAudioBlob(cacheKey, res.blob);
        if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
        const ok = await playBlobAtRate(res.blob, clampedRate, mySession);
        if (ok) return { source: res.source || 'openrouter-audio', error: '' };
        apiError = '瀏覽器播放失敗，改用本機備援';
      } else if (res?.error) {
        apiError = res.error;
      }
    }

    if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
    if (apiError) {
      setLoadingIndicator(true, `改用本機備援（${apiError.slice(0, 36)}）`);
      setTimeout(() => {
        if (mySession === speakSessionId) setLoadingIndicator(false);
      }, 2800);
    }
    await speakBrowserTTS(clean, clampedRate, mySession);
    return { source: 'browser', error: apiError };
  } catch (err) {
    if (mySession === speakSessionId) setLoadingIndicator(false);
    if (mySession !== speakSessionId) return { source: 'aborted', error: '' };
    await speakBrowserTTS(clean, clampedRate, mySession);
    return { source: 'browser', error: err?.message || '未知錯誤' };
  } finally {
    if (mySession === speakSessionId && loadingBadgeEl?.textContent === '正在載入真人語音...') {
      setLoadingIndicator(false);
    }
  }
}

// =========================================================
// iPad Safari 14.5-18.4+ & Chrome Compatible Mic Recorder
// =========================================================

export async function startMicRecording({ onLevel, maxSeconds = 9 } = {}) {
  stopSpeaking();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('此瀏覽器不支援麥克風錄音（請在 HTTPS 或本機開啟）。');
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    }
  });

  const candidateTypes = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/ogg;codecs=opus'
  ];

  let chosenType = '';
  if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported) {
    for (const t of candidateTypes) {
      if (MediaRecorder.isTypeSupported(t)) {
        chosenType = t;
        break;
      }
    }
  }

  const recorder = chosenType ? new MediaRecorder(stream, { mimeType: chosenType }) : new MediaRecorder(stream);
  const actualMime = recorder.mimeType || chosenType || 'audio/mp4';
  const chunks = [];

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  let rafId = null;
  let meterCtx = null;
  let peakLevel = 0;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    meterCtx = new Ctx();
    const source = meterCtx.createMediaStreamSource(stream);
    const analyser = meterCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const buf = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i];
      const avg = sum / buf.length;
      const pct = Math.min(100, Math.round((avg / 64) * 100));
      if (pct > peakLevel) peakLevel = pct;
      if (onLevel) onLevel(pct);
      rafId = requestAnimationFrame(tick);
    };
    tick();
  } catch {}

  let browserTranscript = '';
  let recognition = null;
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec) {
    try {
      recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.onresult = (event) => {
        let txt = '';
        for (let i = 0; i < event.results.length; i++) {
          txt += event.results[i][0].transcript + ' ';
        }
        browserTranscript = txt.trim();
      };
      recognition.start();
    } catch {
      recognition = null;
    }
  }

  let stopped = false;
  let autoStopTimer = null;

  const stop = () =>
    new Promise((resolve) => {
      if (stopped) return resolve(null);
      stopped = true;
      if (autoStopTimer) clearTimeout(autoStopTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (onLevel) onLevel(0);
      if (meterCtx) {
        try {
          meterCtx.close();
        } catch {}
      }
      if (recognition) {
        try {
          recognition.stop();
        } catch {}
      }

      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: actualMime });
        const dataUrl = await blobToDataUrl(blob);
        const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
        setTimeout(() => {
          resolve({
            blob,
            dataUrl,
            base64,
            mimeType: actualMime,
            browserTranscript,
            peakLevel
          });
        }, 180);
      };

      if (recorder.state !== 'inactive') {
        recorder.stop();
      } else {
        stream.getTracks().forEach((t) => t.stop());
        resolve(null);
      }
    });

  recorder.start(250);
  autoStopTimer = setTimeout(() => {
    if (!stopped) stop();
  }, maxSeconds * 1000);

  return { stop, mimeType: actualMime };
}
