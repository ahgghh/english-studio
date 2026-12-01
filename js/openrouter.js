// =========================================================
// Everyday English Studio V3 — OpenRouter TTS, Blind Speech Grader & Tiered AI
// 1. Direct fast gpt-audio-mini synthesis (zero wasted dead-endpoint probes)
// 2. True Blind Phonetic Evaluation (AI NEVER sees the target text upfront!)
// 3. Lv.1 / Lv.2 / Lv.3 Adaptive Story & Practice Generators
// =========================================================

import {
  checkAndIncrementApiUsage,
  checkApiQuota,
  DEFAULT_CHAT_MODEL,
  incrementApiUsage,
  normalizeChatModel,
  saveState
} from './storage.js';
import { areWordsPhoneticMatch, autoChunkWord, diagnosePhoneticConfusion } from './curriculum/phonics.js';
import { getUnitWords } from './curriculum/units.js';
import { READING_GENRES } from './curriculum/readings.js';

export { READING_GENRES };

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1';
const FALLBACK_CHAT_MODELS = [
  'google/gemini-3.7-flash',
  'google/gemini-3.6-flash',
  'google/gemini-3.1-flash-lite',
  'google/gemini-2.5-flash-lite'
];

function buildHeaders(apiKey) {
  return {
    Authorization: `Bearer ${apiKey.trim()}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': (typeof window !== 'undefined' && window.location?.origin) || 'https://ahgghh.github.io',
    'X-Title': 'Everyday English Studio V3'
  };
}

export function parseJsonSafe(rawText) {
  if (!rawText || typeof rawText !== 'string') return null;
  let cleaned = rawText.trim();
  const fence = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) cleaned = fence[1].trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function normalizeTokens(str) {
  return (str || '')
    .toLowerCase()
    .replace(/['’]t\b/g, ' not')
    .replace(/\bcannot\b/g, 'can not')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\bit's\b/g, 'it is')
    .replace(/\blet's\b/g, 'let us')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

// =========================================================
// Strict Phonetic + Homophone-Aware Blind Transcript Scoring
// =========================================================

export function evaluateTranscriptStrict(expectedSentence, heardTranscript, { clarity = 5 } = {}) {
  const displayWords = (expectedSentence || '').trim().split(/\s+/).filter(Boolean);
  const expTokens = normalizeTokens(expectedSentence);
  const heardTokens = normalizeTokens(heardTranscript);

  if (!heardTokens.length) {
    return {
      stars: 1,
      heardText: '',
      wordResults: displayWords.map((w) => ({ word: w, matched: false })),
      feedbackZh: '沒有聽到清楚的英文發音喔！請靠近一點、像平常說話一樣清楚唸出來。',
      trickySound: '',
      source: 'blind-ai'
    };
  }

  const usedHeard = new Array(heardTokens.length).fill(false);
  let matchedCount = 0;
  let cursor = 0;

  const wordResults = displayWords.map((rawWord) => {
    const cleanWordTokens = normalizeTokens(rawWord);
    if (!cleanWordTokens.length) return { word: rawWord, matched: true };
    const target = cleanWordTokens[0];

    let foundIdx = -1;
    for (let i = cursor; i < Math.min(heardTokens.length, cursor + 4); i++) {
      if (!usedHeard[i] && areWordsPhoneticMatch(target, heardTokens[i])) {
        foundIdx = i;
        break;
      }
    }
    if (foundIdx === -1) {
      for (let i = 0; i < heardTokens.length; i++) {
        if (!usedHeard[i] && areWordsPhoneticMatch(target, heardTokens[i])) {
          foundIdx = i;
          break;
        }
      }
    }

    if (foundIdx !== -1) {
      usedHeard[foundIdx] = true;
      cursor = foundIdx + 1;
      matchedCount += 1;
      return { word: rawWord, matched: true };
    }
    return { word: rawWord, matched: false };
  });

  const expHasNeg = expTokens.includes('no') || expTokens.includes('not');
  const heardHasNeg = heardTokens.includes('no') || heardTokens.includes('not');
  const polarityConflict = expWordsNeedPolarityCheck(expTokens) && expHasNeg !== heardHasNeg;

  const hitRatio = displayWords.length ? matchedCount / displayWords.length : 0;
  const extraUnmatched = usedHeard.filter((u) => !u).length;
  const extraPenalty = extraUnmatched > Math.max(1, Math.ceil(displayWords.length * 0.5)) ? 1 : 0;

  const missedRawWords = wordResults
    .filter((w) => !w.matched)
    .map((w) => w.word.replace(/[^a-zA-Z]/g, ''))
    .filter(Boolean);

  // Check if a missed word was pronounced as a known minimal-pair neighbor!
  let specificPhoneticTip = '';
  let trickyLabel = '';
  for (const mw of missedRawWords) {
    const tip = diagnosePhoneticConfusion(mw, heardTokens);
    if (tip) {
      specificPhoneticTip = tip;
      trickyLabel = `口說辨音：${mw}`;
      break;
    }
  }

  let stars = 1;
  if (polarityConflict) {
    stars = 1;
  } else if (displayWords.length === 1) {
    // Single-word precision mode (Lv.1 entry!)
    if (hitRatio >= 0.99 && extraUnmatched === 0) {
      stars = clarity >= 4 ? 5 : 4;
    } else if (hitRatio >= 0.99 && extraUnmatched === 1) {
      stars = 4;
    } else if (specificPhoneticTip) {
      stars = 2; // Recognized a close English minimal pair, needs mouth adjustment!
    } else {
      stars = 1;
    }
  } else {
    if (hitRatio >= 0.99 && extraPenalty === 0) {
      stars = clarity >= 4 ? 5 : 4;
    } else if (hitRatio >= 0.8) {
      stars = 4;
    } else if (hitRatio >= 0.6) {
      stars = 3;
    } else if (hitRatio >= 0.34 || specificPhoneticTip) {
      stars = 2;
    } else {
      stars = 1;
    }
  }

  let feedbackZh = '';
  if (polarityConflict) {
    feedbackZh = `聽到的意思相反囉（聽到 “${heardTranscript}”），請對照畫面再唸一次！`;
  } else if (stars === 5) {
    feedbackZh = '太棒了！每個母音與尾音都唸得非常標準清楚，實拿滿分 5 顆星！';
  } else if (stars === 4 && hitRatio >= 0.99) {
    feedbackZh = '單字都唸對了！只要把母音再唸得更飽滿清楚一點，就能衝上滿分 5 顆星！';
  } else if (specificPhoneticTip) {
    feedbackZh = specificPhoneticTip;
  } else if (stars === 4) {
    feedbackZh = `很清楚！只差「${missedRawWords.join('、')}」再唸明確一點就能拿 5 顆星囉。`;
  } else if (stars === 3) {
    feedbackZh = `唸對一大半了！「${missedRawWords.join('、')}」聽起來不太一樣（系統聽到 “${heardTranscript}”），點單字聽一次再試試。`;
  } else if (stars === 2) {
    feedbackZh = `有開口很棒！不過「${missedRawWords.slice(0, 3).join('、')}」發音還沒對上（聽到 “${heardTranscript}”），先聽 0.75x 慢速示範再試一次。`;
  } else {
    feedbackZh = `系統盲聽聽到的是 “${heardTranscript}”，跟目標發音差距較大，先聽一次示範、放慢速度清楚唸出來吧！`;
  }

  return {
    stars,
    heardText: heardTranscript,
    wordResults,
    feedbackZh,
    trickySound: trickyLabel,
    source: 'blind-ai'
  };
}

function expWordsNeedPolarityCheck(expTokens) {
  return expTokens.length >= 2;
}

// =========================================================
// OpenRouter API Helpers & Direct Fast TTS
// =========================================================

function createTimedSignal(parentSignal, timeoutMs) {
  const ctrl = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    ctrl.abort();
  }, timeoutMs);
  const onParentAbort = () => ctrl.abort();
  if (parentSignal) {
    if (parentSignal.aborted) ctrl.abort();
    else parentSignal.addEventListener('abort', onParentAbort, { once: true });
  }
  return {
    signal: ctrl.signal,
    wasTimedOut: () => timedOut,
    cleanup: () => {
      clearTimeout(timer);
      if (parentSignal) parentSignal.removeEventListener('abort', onParentAbort);
    }
  };
}

function isModelUnavailableError(status, msg = '') {
  const low = String(msg || '').toLowerCase();
  return (
    status === 404 ||
    status === 410 ||
    low.includes('no longer available') ||
    low.includes('no provider') ||
    low.includes('not a valid model') ||
    low.includes('does not exist')
  );
}

async function postChatWithFallback({
  state = null,
  apiKey,
  preferredModel,
  payloadWithoutModel,
  timeoutMs = 14000,
  signal = undefined
}) {
  const primary = normalizeChatModel(preferredModel || state?.openrouter?.chatModel || DEFAULT_CHAT_MODEL);
  const candidates = Array.from(new Set([primary, ...FALLBACK_CHAT_MODELS]));
  let lastError = null;

  for (let i = 0; i < candidates.length; i++) {
    const model = candidates[i];
    const timed = createTimedSignal(signal, timeoutMs);
    try {
      const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
        method: 'POST',
        headers: buildHeaders(apiKey),
        signal: timed.signal,
        body: JSON.stringify({ model, ...payloadWithoutModel })
      });

      if (res.ok) {
        const data = await res.json();
        // Auto-persist working model if we failed over from a retired one!
        if (state?.openrouter && state.openrouter.chatModel !== model) {
          state.openrouter.chatModel = model;
          saveState(state);
        }
        return { data, model };
      }

      const errJson = await res.json().catch(() => ({}));
      const msg = errJson?.error?.message || `HTTP ${res.status}`;
      lastError = new Error(msg);
      if (isModelUnavailableError(res.status, msg) && i + 1 < candidates.length) {
        continue;
      }
      throw lastError;
    } catch (e) {
      if (e?.name === 'AbortError' && !timed.wasTimedOut()) {
        throw e;
      }
      lastError = timed.wasTimedOut() ? new Error('連線逾時，請再試一次') : e;
      if (i + 1 < candidates.length && isModelUnavailableError(0, e?.message)) {
        continue;
      }
      throw lastError;
    } finally {
      timed.cleanup();
    }
  }
  throw lastError || new Error('無法連線至 AI 服務');
}

export async function testOpenRouterConnection(apiKey, model = DEFAULT_CHAT_MODEL, state = null) {
  if (!apiKey || !apiKey.trim()) throw new Error('請先填入或解鎖 OpenRouter API Key');
  const { data, model: usedModel } = await postChatWithFallback({
    state,
    apiKey,
    preferredModel: model,
    timeoutMs: 10000,
    payloadWithoutModel: {
      max_tokens: 16,
      messages: [{ role: 'user', content: 'Reply "Connected" in one word.' }]
    }
  });
  const reply = data?.choices?.[0]?.message?.content?.trim() || 'Connected';
  return `${reply}（使用模型：${usedModel}）`;
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function pcm16ToWavBlob(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const leadSamples = Math.round(sampleRate * 0.14) * numChannels;
  const tailSamples = Math.round(sampleRate * 0.08) * numChannels;
  const leadBytes = leadSamples * 2;
  const tailBytes = tailSamples * 2;
  const totalDataBytes = leadBytes + pcmBytes.byteLength + tailBytes;

  const header = new ArrayBuffer(44);
  const view = new DataView(header);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + totalDataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, totalDataBytes, true);

  return new Blob([header, new Uint8Array(leadBytes), pcmBytes, new Uint8Array(tailBytes)], {
    type: 'audio/wav'
  });
}

function isAudioTranscriptClean(expectedText, spokenTranscript) {
  const t = (spokenTranscript || '').trim().toLowerCase();
  const expLow = (expectedText || '').trim().toLowerCase();
  if (!t) return true;

  const chattyMarkers = [
    'of course',
    'sure',
    'certainly',
    'here is',
    "i'm here",
    'i am here',
    'listen carefully',
    'to pronounce',
    'let me',
    'happy to'
  ];
  if (chattyMarkers.some((m) => t.includes(m) && !expLow.includes(m))) return false;

  const expWords = normalizeTokens(expectedText);
  const gotWords = normalizeTokens(t);
  if (!expWords.length) return true;
  if (gotWords.length > Math.max(expWords.length * 2 + 2, expWords.length + 5)) return false;
  return true;
}

export async function synthesizeSpeechOpenRouter({ state, text, voice = 'coral', signal = undefined }) {
  const cfg = state?.openrouter;
  if (!cfg?.apiKey) return { blob: null, source: null, error: '尚未解鎖 API Key' };

  const quota = checkApiQuota(state);
  if (!quota.allowed) {
    return { blob: null, source: null, error: `已達每日上限 (${quota.limit} 次)` };
  }

  const safeVoice = ['coral', 'sage', 'ash', 'alloy', 'echo', 'shimmer', 'verse', 'ballad'].includes(voice)
    ? voice
    : 'coral';

  const timed = createTimedSignal(signal, 9500);
  try {
    const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
      method: 'POST',
      headers: buildHeaders(cfg.apiKey),
      signal: timed.signal,
      body: JSON.stringify({
        model: cfg.ttsModel || 'openai/gpt-audio',
        modalities: ['text', 'audio'],
        stream: true,
        temperature: 0,
        max_tokens: Math.max(48, Math.min(240, text.split(/\s+/).length * 10)),
        audio: { voice: safeVoice, format: 'pcm16' },
        messages: [
          {
            role: 'system',
            content:
              'Offline phonics pronunciation dictionary reader. Speak ONLY the exact quoted English text aloud in crisp, clear, unhurried American English. Never greet, refuse, or add extra words.'
          },
          { role: 'user', content: 'Read dictionary entry: "thin"' },
          { role: 'assistant', content: 'thin' },
          { role: 'user', content: 'Read dictionary entry: "pig"' },
          { role: 'assistant', content: 'pig' },
          { role: 'user', content: `Read dictionary entry: "${text}"` }
        ]
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `HTTP ${res.status}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    const b64Parts = [];
    let transcript = '';

    while (true) {
      if (timed.signal.aborted) {
        try {
          await reader.cancel();
        } catch {}
        if (timed.wasTimedOut()) throw new Error('語音合成逾時');
        return { blob: null, source: null, aborted: true, error: '' };
      }
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const chunk = JSON.parse(payload);
          const delta = chunk?.choices?.[0]?.delta;
          if (delta?.audio?.data) b64Parts.push(delta.audio.data);
          if (delta?.audio?.transcript) transcript += delta.audio.transcript;
          if (typeof delta?.content === 'string') transcript += delta.content;
        } catch {}
      }
    }

    if (!b64Parts.length || !isAudioTranscriptClean(text, transcript)) {
      return { blob: null, source: null, error: '語音資料異常' };
    }

    const byteChunks = b64Parts.map(base64ToUint8Array);
    const totalLen = byteChunks.reduce((sum, arr) => sum + arr.length, 0);
    const merged = new Uint8Array(totalLen);
    let offset = 0;
    for (const arr of byteChunks) {
      merged.set(arr, offset);
      offset += arr.length;
    }

    incrementApiUsage(state);
    return { blob: pcm16ToWavBlob(merged, 24000, 1), source: 'openrouter-audio', error: '' };
  } catch (e) {
    if (e?.name === 'AbortError' && !timed.wasTimedOut()) {
      return { blob: null, source: null, aborted: true, error: '' };
    }
    return { blob: null, source: null, error: e?.message || '連線錯誤' };
  } finally {
    timed.cleanup();
  }
}

// =========================================================
// True Blind Phonetic Speech Evaluator (Anti-Shouting + Zero Answer Leak!)
// =========================================================

export async function evaluateSpeechStrict({
  state,
  expectedSentence,
  audioBase64,
  acousticMetrics = null,
  signal = undefined
}) {
  const displayWords = (expectedSentence || '').trim().split(/\s+/).filter(Boolean);
  const expTokens = normalizeTokens(expectedSentence);

  // Layer 1: Client-side Acoustic Physics Gate (catches silence & shouting BEFORE calling AI!)
  if (acousticMetrics) {
    if (acousticMetrics.isSilent) {
      return {
        stars: 0,
        heardText: '',
        wordResults: displayWords.map((w) => ({ word: w, matched: false })),
        feedbackZh: '幾乎沒有收到聲音喔！請離平板約一個拳頭距離，清楚唸出來再試一次。',
        trickySound: '',
        acousticFlag: 'silent',
        source: 'acoustic-gate'
      };
    }

    if (acousticMetrics.isShouting) {
      return {
        stars: 0,
        heardText: '（音量過大破音）',
        wordResults: displayWords.map((w) => ({ word: w, matched: false })),
        feedbackZh:
          '偵測到對著麥克風大吼爆音囉！大吼本次為 0 顆星，請用平常溫和清楚的聲音重新唸一次喔！',
        trickySound: '',
        acousticFlag: 'shouting',
        source: 'acoustic-gate'
      };
    }

    const minVoicedSec = expTokens.length >= 4 ? 0.55 : expTokens.length >= 2 ? 0.34 : 0.16;
    if (acousticMetrics.voicedDurationSec < minVoicedSec) {
      return {
        stars: 0,
        heardText: '（發聲時間過短）',
        wordResults: displayWords.map((w) => ({ word: w, matched: false })),
        feedbackZh: `剛剛發出的聲音太短囉，請把「${expectedSentence}」完整唸出來再試一次！`,
        trickySound: '',
        acousticFlag: 'too-short',
        source: 'acoustic-gate'
      };
    }
  }

  const cfg = state?.openrouter;
  if (!cfg?.apiKey || !audioBase64) {
    return {
      stars: 1,
      heardText: '',
      wordResults: displayWords.map((w) => ({ word: w, matched: false })),
      feedbackZh: '尚未解鎖 AI 發音評分金鑰！請點上方「解鎖雲端 AI」輸入 4 位數家庭密碼（只需一次）即可啟用真實盲聽評分。',
      trickySound: '',
      source: 'locked'
    };
  }

  const quota = checkAndIncrementApiUsage(state);
  if (!quota.allowed) {
    return {
      stars: 1,
      heardText: '',
      wordResults: displayWords.map((w) => ({ word: w, matched: false })),
      feedbackZh: `今日呼叫次數已達設定上限 (${quota.limit} 次)，可請爸爸媽媽到設定調高上限。`,
      trickySound: '',
      source: 'quota'
    };
  }

  // Layer 2: 100% BLIND Phonetic Transcription (AI NEVER sees expectedSentence!)
  const blindPrompt = `You are a strict, objective American English phonetician conducting a BLIND listening test on a child ESL learner's recording.
CRITICAL RULES:
1. You DO NOT know what word or sentence the child was asked to read. Do NOT guess charitable phrases from unclear mumbles.
2. If the child is shouting, yelling, screaming, groaning, or making non-English noise, set "isShoutingOrNoise": true and "heardText": "".
3. Transcribe ONLY the exact English word(s) acoustically spoken. Pay close attention to minimal-pair vowels and consonants:
   - Short /æ/ (pan, bad, bat, pat, man, bag) vs Short /ɛ/ (pen, bed, bet, pet, men, beg) vs Short /ɪ/ (pin, sit, big).
   - Dental /θ/ or /ð/ (thin, path, math, this, that, teeth) vs /s/, /z/, /f/, /t/, /d/ (sin, pass, mass, sat, dat).
   - /ʃ/ (ship, shop, dish) vs /tʃ/ (chip, chop, ditch) vs /s/ (sip).
   Write the English word that matches the ACTUAL sound produced, even if a single word or odd pair (e.g., "pen", "pan pen", "sin").

Return ONLY valid JSON:
{
  "heardText": "literal English words heard (empty string if noise/unclear)",
  "isShoutingOrNoise": false,
  "clarity": 4
}`;

  try {
    const { data } = await postChatWithFallback({
      state,
      apiKey: cfg.apiKey,
      preferredModel: cfg.chatModel,
      timeoutMs: 12000,
      signal,
      payloadWithoutModel: {
        temperature: 0,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: blindPrompt },
              {
                type: 'input_audio',
                input_audio: { data: audioBase64, format: 'wav' }
              }
            ]
          }
        ]
      }
    });

    const parsed = parseJsonSafe(data?.choices?.[0]?.message?.content || '');
    if (!parsed) {
      throw new Error('評分回傳格式無法解析');
    }

    if (parsed.isShoutingOrNoise) {
      return {
        stars: 0,
        heardText: parsed.heardText || '（大吼或不清楚的聲音）',
        wordResults: displayWords.map((w) => ({ word: w, matched: false })),
        feedbackZh: '聽起來太用力大吼或聲音糊在一起囉！本次為 0 顆星，請深呼吸用正常音量重唸一次。',
        trickySound: '',
        acousticFlag: 'shouting',
        source: 'blind-ai'
      };
    }

    const clarity = Math.max(1, Math.min(5, Number(parsed.clarity) || 4));
    return evaluateTranscriptStrict(expectedSentence, parsed.heardText || '', { clarity });
  } catch (e) {
    if (e?.name === 'AbortError') {
      return {
        stars: 0,
        heardText: '',
        wordResults: displayWords.map((w) => ({ word: w, matched: false })),
        feedbackZh: '已取消本次評分，可隨時重新錄音。',
        trickySound: '',
        aborted: true,
        source: 'aborted'
      };
    }
    return {
      stars: 0,
      heardText: '',
      wordResults: displayWords.map((w) => ({ word: w, matched: false })),
      feedbackZh: `雲端評分連線異常（${e?.message || '請檢查網路'}），請再試一次。`,
      trickySound: '',
      source: 'error'
    };
  }
}

// =========================================================
// V4 Adaptive Story Generator & Header 12-Word Batch Generator
// =========================================================

export async function generateFreshReading({
  state,
  unit = null,
  genreId = 'animals',
  level = 'lv1',
  customWords = null
}) {
  const cfg = state?.openrouter;
  if (!cfg?.apiKey) throw new Error('請先點上方「解鎖 AI」輸入 4 位數家庭密碼，即可無限生成新故事！');

  const quota = checkAndIncrementApiUsage(state);
  if (!quota.allowed) throw new Error(`已達今日 API 上限 (${quota.limit} 次)。`);

  const genre = READING_GENRES.find((g) => g.id === genreId) || READING_GENRES[0];
  const wordPool = Array.isArray(customWords) && customWords.length
    ? customWords.map((w) => (typeof w === 'string' ? w : w.word))
    : unit
    ? getUnitWords(unit, level).map((w) => w.word)
    : ['sun', 'star', 'park', 'book', 'friend', 'water', 'cloud', 'tree'];
  const targetWords = wordPool.join(', ');

  const levelSpec =
    level === 'lv1'
      ? `STRICT BEGINNER LEVEL (Lv.1 Entry for young ESL beginners):
- Write EXACTLY 4 short sentences, with ONLY 4 to 6 simple words per sentence!
- Naturally weave in at least 3 words from [${targetWords}] PLUS ultra-basic Kindergarten Sight Words (I, you, we, he, she, it, is, am, are, can, see, look, have, has, a, an, the, in, on, by, big, small, red, blue, hot, warm, my, Mom, Dad, cat, dog).
- ZERO complex grammar, ZERO long academic words, ZERO clauses! Every sentence must be super easy for a beginner child to read aloud.
- Write 3 super simple comprehension questions (3-6 words each) with short 1-3 word options.`
      : level === 'lv2'
      ? `FOUNDATION LEVEL (Lv.2 for elementary ESL learners):
- Write EXACTLY 4 clear sentences, 6 to 9 words per sentence.
- Naturally use at least 3-4 words from [${targetWords}] plus clear Grade 1-2 everyday English words.
- Include 3 clear comprehension questions with 3 short options each.`
      : `ADVANCED LEVEL (Lv.3 Knowledge & Rich Expression):
- Write EXACTLY 4 engaging sentences, 9 to 14 words per sentence.
- Naturally use at least 3-4 words from [${targetWords}].
- Include 3 comprehension questions with 3 distinct options each.`;

  const { data } = await postChatWithFallback({
    state,
    apiKey: cfg.apiKey,
    preferredModel: cfg.chatModel,
    timeoutMs: 18000,
    payloadWithoutModel: {
      temperature: 0.82,
      messages: [
        {
          role: 'user',
          content: `Create ${genre.prompt}.
${levelSpec}

Return ONLY valid JSON:
{
  "id": "ai-${level}-${genre.id}-${Date.now()}",
  "unitId": "${unit ? unit.id : 'u01-ae'}",
  "level": "${level}",
  "genreId": "${genre.id}",
  "topicTag": "${genre.label}",
  "titleZh": "吸引孩子的繁體中文標題",
  "titleEn": "Short English Title",
  "focusWords": ["word1", "word2", "word3"],
  "lines": [
    {"en": "Sentence 1.", "zh": "自然繁體中文翻譯 1。"},
    {"en": "Sentence 2.", "zh": "自然繁體中文翻譯 2。"},
    {"en": "Sentence 3.", "zh": "自然繁體中文翻譯 3。"},
    {"en": "Sentence 4.", "zh": "自然繁體中文翻譯 4。"}
  ],
  "questions": [
    {"q": "Question 1?", "qZh": "繁體中文題目 1？", "options": ["Option A", "Option B", "Option C"], "answer": "Option A"},
    {"q": "Question 2?", "qZh": "繁體中文題目 2？", "options": ["Option A", "Option B", "Option C"], "answer": "Option B"},
    {"q": "Question 3?", "qZh": "繁體中文題目 3？", "options": ["Option A", "Option B", "Option C"], "answer": "Option C"}
  ]
}`
        }
      ]
    }
  });

  const parsed = parseJsonSafe(data?.choices?.[0]?.message?.content || '');
  if (!parsed || !Array.isArray(parsed.lines) || !Array.isArray(parsed.questions)) {
    throw new Error('AI 回傳格式不完整，請再點一次重試。');
  }
  parsed.id = `ai-${level}-${genre.id}-${Date.now()}`;
  parsed.unitId = unit ? unit.id : parsed.unitId || 'u01-ae';
  parsed.level = level;
  parsed.genreId = genre.id;
  parsed.topicTag = genre.label;
  return parsed;
}

// V4 Header 12-Word Batch Generator (Strictly 12 brand-new words matching Unit phonics + Level!)
export async function generateUnitWordBatch({ state, unit, level = 'lv1', excludeWords = [] }) {
  const cfg = state?.openrouter;
  if (!cfg?.apiKey) throw new Error('請先點上方「解鎖 AI」輸入 4 位數家庭密碼，即可無限生成 12 個新單字！');

  const quota = checkAndIncrementApiUsage(state);
  if (!quota.allowed) throw new Error(`已達今日 API 上限 (${quota.limit} 次)。`);

  const bannedList = Array.from(new Set(excludeWords.map((w) => String(w).toLowerCase()))).slice(0, 120);
  const levelGuide =
    level === 'lv1'
      ? `LEVEL: Lv.1 BEGINNER
- Pick 12 short, concrete, child-friendly 3-to-4-letter single-syllable English words.
- Each word MUST have a super short 3-to-5-word beginner example sentence.
- Create 5 beginner speaking prompts: 2 single words from your 12 words, 1 two-word phrase, and 2 simple 4-5 word sentences.`
      : level === 'lv2'
      ? `LEVEL: Lv.2 FOUNDATION
- Pick 12 everyday 4-to-6-letter English words (with consonant blends or clear phonics chunks).
- Each word MUST have a natural 5-to-8-word everyday example sentence.
- Create 5 speaking prompts: 1 contrast word pair ("wordA and wordB") + 4 clear 5-7 word everyday sentences.`
      : `LEVEL: Lv.3 ADVANCED
- Pick 12 rich, practical 6-to-10-letter two-syllable or compound English words used by elementary/middle-grade students.
- Each word MUST have an engaging 8-to-12-word example sentence.
- Create 5 speaking prompts: 1 three-word group ("wordA, wordB, wordC") + 4 natural 8-12 word sentences.`;

  const { data } = await postChatWithFallback({
    state,
    apiKey: cfg.apiKey,
    preferredModel: cfg.chatModel,
    timeoutMs: 20000,
    payloadWithoutModel: {
      temperature: 0.85,
      messages: [
        {
          role: 'user',
          content: `You are designing a BRAND-NEW 12-word vocabulary & phonics pack for "${unit.title}" (${unit.subtitle}).
${levelGuide}

CRITICAL ANTI-REPEAT RULE:
- DO NOT use ANY word in this forbidden list: [${bannedList.join(', ')}].
- All 12 words MUST be distinct, real, common, safe kid-friendly English words that follow or reinforce "${unit.title}".
- Break each word into accurate phonics chunks (e.g. ["sh","a","r","p"], ["p","i","c","n","i","c"]).
- Also build 6 listening discrimination questions ("earPairs") where "target" and ALL "options" (2 options for Lv.1, 3 options for Lv.2/Lv.3) come STRICTLY from your 12 words, with a kid-friendly Traditional Chinese mouth/ear tip (NO IPA symbols like /æ/!).

Return ONLY valid JSON:
{
  "words": [
    {"word": "camp", "chunks": ["c","a","m","p"], "zh": "營地／露營", "example": "We set up camp."}
  ],
  "earPairs": [
    {"target": "camp", "options": ["camp", "west"], "focusSound": "短 a vs 短 e", "hint": "大嘴巴短 a 開頭加上 mp：camp"}
  ],
  "speakItems": [
    {"text": "set up camp", "zh": "搭好營地", "focus": ["camp"]}
  ]
}`
        }
      ]
    }
  });

  const parsed = parseJsonSafe(data?.choices?.[0]?.message?.content || '');
  if (!parsed || !Array.isArray(parsed.words) || parsed.words.length < 6) {
    throw new Error('AI 單字生成數量不足，請再點一次重試。');
  }

    // Sanitize & normalize words (ensure clean chunks, no duplicates)
    const seen = new Set();
    const cleanWords = [];
    for (const raw of parsed.words) {
      const wStr = String(raw?.word || '').toLowerCase().replace(/[^a-z]/g, '');
      if (!wStr || seen.has(wStr)) continue;
      seen.add(wStr);
      const chunks =
        Array.isArray(raw.chunks) && raw.chunks.length && raw.chunks.join('').toLowerCase() === wStr
          ? raw.chunks.map((c) => String(c).toLowerCase())
          : autoChunkWord(wStr).map((c) => c.text);
      cleanWords.push({
        word: wStr,
        chunks,
        zh: String(raw.zh || '新單字').trim(),
        example: String(raw.example || raw.easyExample || `Look at ${wStr}.`).trim()
      });
      if (cleanWords.length >= 12) break;
    }

    // Ensure earPairs strictly reference words inside cleanWords!
    const validSet = new Set(cleanWords.map((x) => x.word));
    const optCount = level === 'lv1' ? 2 : 3;
    let cleanEarPairs = (Array.isArray(parsed.earPairs) ? parsed.earPairs : [])
      .map((ep) => {
        const tgt = String(ep?.target || '').toLowerCase().replace(/[^a-z]/g, '');
        if (!validSet.has(tgt)) return null;
        const validOpts = Array.from(
          new Set(
            (ep?.options || [])
              .map((o) => String(o || '').toLowerCase().replace(/[^a-z]/g, ''))
              .filter((o) => validSet.has(o))
          )
        );
        if (!validOpts.includes(tgt)) validOpts.unshift(tgt);
        for (const cand of cleanWords.map((x) => x.word)) {
          if (validOpts.length >= optCount) break;
          if (!validOpts.includes(cand)) validOpts.push(cand);
        }
        return {
          target: tgt,
          options: validOpts.slice(0, optCount),
          focusSound: String(ep?.focusSound || unit.title).trim(),
          hint: String(ep?.hint || `仔細聽母音與尾音：${tgt}`).replace(/\/[^/]+\//g, '').trim()
        };
      })
      .filter(Boolean);

    // Fallback earPairs if AI returned fewer than 6
    while (cleanEarPairs.length < Math.min(6, cleanWords.length)) {
      const targetItem = cleanWords[cleanEarPairs.length % cleanWords.length];
      const others = cleanWords.filter((x) => x.word !== targetItem.word).slice(0, optCount - 1).map((x) => x.word);
      cleanEarPairs.push({
        target: targetItem.word,
        options: [targetItem.word, ...others],
        focusSound: unit.code,
        hint: `注意聽「${targetItem.word}」（${targetItem.zh}）的發音細節！`
      });
    }

    let cleanSpeak = (Array.isArray(parsed.speakItems) ? parsed.speakItems : [])
      .filter((s) => s?.text)
      .slice(0, 5)
      .map((s) => ({
        text: String(s.text).trim(),
        zh: String(s.zh || '').trim(),
        focus: Array.isArray(s.focus) ? s.focus : []
      }));

    if (cleanSpeak.length < 4) {
      cleanSpeak = cleanWords.slice(0, 5).map((item, i) => ({
        text: i < 2 && level === 'lv1' ? item.word : item.example,
        zh: item.zh,
        focus: [item.word]
      }));
    }

    return {
      words: cleanWords,
      earPairs: cleanEarPairs.slice(0, 6),
      speakItems: cleanSpeak
    };
}

export async function generateFreshPracticeSet({ state, unit, level = 'lv1', excludeWords = [] }) {
  return generateUnitWordBatch({ state, unit, level, excludeWords });
}
