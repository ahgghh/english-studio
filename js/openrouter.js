// =========================================================
// Everyday English Studio V2 — OpenRouter & Strict 1-5 Star Engine
// Honest, real evaluation both offline (word-by-word) and via AI audio
// =========================================================

import { checkAndIncrementApiUsage, checkApiQuota, incrementApiUsage } from './storage.js';
import { READING_GENRES } from './curriculum/readings.js';

export { READING_GENRES };

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1';

function buildHeaders(apiKey) {
  return {
    Authorization: `Bearer ${apiKey.trim()}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': window.location.origin || 'https://english-studio.local',
    'X-Title': 'Everyday English Studio'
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

// =========================================================
// Strict Offline Word-by-Word Comparison (Zero Fake Passing!)
// =========================================================

function normalizeTokens(str) {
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

export function evaluateTranscriptStrict(expectedSentence, heardTranscript) {
  const displayWords = (expectedSentence || '').trim().split(/\s+/).filter(Boolean);
  const expTokens = normalizeTokens(expectedSentence);
  const heardTokens = normalizeTokens(heardTranscript);

  if (!heardTokens.length) {
    return {
      stars: 1,
      heardText: '',
      wordResults: displayWords.map((w) => ({ word: w, matched: false })),
      feedbackZh: '沒有辨識到清晰的英文語音，請靠近麥克風、放慢一點再唸一次。',
      source: 'offline'
    };
  }

  // Ordered greedy matching with small lookahead window
  const usedHeard = new Array(heardTokens.length).fill(false);
  let matchedCount = 0;
  let cursor = 0;

  const wordResults = displayWords.map((rawWord) => {
    const cleanWordTokens = normalizeTokens(rawWord);
    if (!cleanWordTokens.length) return { word: rawWord, matched: true };
    const target = cleanWordTokens[0];

    let foundIdx = -1;
    // Prefer match near cursor first
    for (let i = cursor; i < Math.min(heardTokens.length, cursor + 4); i++) {
      if (!usedHeard[i] && heardTokens[i] === target) {
        foundIdx = i;
        break;
      }
    }
    // Fallback anywhere unused
    if (foundIdx === -1) {
      for (let i = 0; i < heardTokens.length; i++) {
        if (!usedHeard[i] && heardTokens[i] === target) {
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

  // Detect obvious polarity / meaning reversal (e.g. "Yes, I can" vs "No I cannot")
  const expHasNeg = expTokens.includes('no') || expTokens.includes('not');
  const heardHasNeg = heardTokens.includes('no') || heardTokens.includes('not');
  const polarityConflict = expHasNeg !== heardHasNeg;

  const hitRatio = displayWords.length ? matchedCount / displayWords.length : 0;
  const extraUnmatched = usedHeard.filter((u) => !u).length;
  const extraPenalty = extraUnmatched > Math.max(2, displayWords.length * 0.5) ? 1 : 0;

  let stars = 1;
  if (polarityConflict) {
    stars = 1;
  } else if (hitRatio >= 0.99 && extraPenalty === 0) {
    stars = 5;
  } else if (hitRatio >= 0.8) {
    stars = 4;
  } else if (hitRatio >= 0.6) {
    stars = 3;
  } else if (hitRatio >= 0.35) {
    stars = 2;
  } else {
    stars = 1;
  }

  const missedList = wordResults
    .filter((w) => !w.matched)
    .map((w) => w.word.replace(/[.,!?]/g, ''));

  let feedbackZh = '';
  if (polarityConflict) {
    feedbackZh = `內容與目標句相反（聽到「${heardTranscript}」），這題給 1 顆星，請對照句子重新唸一次。`;
  } else if (stars === 5) {
    feedbackZh = '每個字都唸得很清楚到位！拿到滿分 5 顆星。';
  } else if (stars === 4) {
    feedbackZh = `整體非常清楚！只差「${missedList.join('、')}」可以再唸得更明確一點，想拚 5 顆星可以再試一次。`;
  } else if (stars === 3) {
    feedbackZh = `唸對了一大半，但「${missedList.join('、')}」沒有對上，點上方單字聽一次再重錄吧。`;
  } else if (stars === 2) {
    feedbackZh = `只有部分字唸對，漏掉或唸錯了「${missedList.slice(0, 4).join('、')}」，建議聽 0.8x 慢速示範後再試。`;
  } else {
    feedbackZh = `辨識到的內容與目標句差距較大（聽到「${heardTranscript}」），請先聽示範再照著唸一次。`;
  }

  return {
    stars,
    heardText: heardTranscript,
    wordResults,
    feedbackZh,
    source: 'offline'
  };
}

// =========================================================
// OpenRouter API Calls
// =========================================================

export async function testOpenRouterConnection(apiKey, model = 'google/gemini-2.5-flash') {
  if (!apiKey || !apiKey.trim()) throw new Error('請先填入 OpenRouter API Key');
  const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: 'POST',
    headers: buildHeaders(apiKey),
    body: JSON.stringify({
      model,
      max_tokens: 24,
      messages: [{ role: 'user', content: 'Reply "Connected" in one word.' }]
    })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `HTTP ${res.status}`);
  }
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || 'Connected';
}

export async function fetchSpeechModelsCatalog(apiKey = '') {
  const headers = apiKey ? buildHeaders(apiKey) : { 'Content-Type': 'application/json' };
  const res = await fetch(`${OPENROUTER_BASE}/audio/speech/models`, { headers });
  if (!res.ok) throw new Error(`無法取得語音模型清單 (HTTP ${res.status})`);
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function pcm16ToWavBlob(pcmBytes, sampleRate = 24000, numChannels = 1) {
  // Prepend 140ms & append 80ms of digital silence so macOS/iPadOS CoreAudio never clips "th"/"sh"/"f" starts!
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
  view.setUint16(20, 1, true); // PCM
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

let speechApiSessionDisabled = false;

export function resetSpeechApiProbe() {
  speechApiSessionDisabled = false;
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
    'happy to',
    'great job',
    'you can say'
  ];
  // Only reject if a chatty marker was ADDED (not present in the expected sentence itself!)
  if (chattyMarkers.some((m) => t.includes(m) && !expLow.includes(m))) return false;

  const expWords = normalizeTokens(expectedText);
  const gotWords = normalizeTokens(t);
  if (!expWords.length) return true;
  if (gotWords.length > Math.max(expWords.length * 2 + 2, expWords.length + 5)) return false;

  if (expWords.length === 1) {
    return gotWords.includes(expWords[0]);
  }
  const hits = expWords.filter((w) => gotWords.includes(w)).length;
  return hits / expWords.length >= 0.65;
}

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

// Fallback Path B: OpenRouter Chat Completions native audio stream (openai/gpt-audio-mini)
// Strictly bounded by 11s timeout & parent AbortSignal so it can NEVER hang!
async function synthesizeViaChatAudio({ apiKey, voice = 'coral', text, signal }) {
  const safeVoice = ['alloy', 'ash', 'ballad', 'coral', 'echo', 'sage', 'shimmer', 'verse'].includes(voice)
    ? voice
    : 'coral';

  const attempt = async (strictRetry = false) => {
    const timed = createTimedSignal(signal, 11000);
    try {
      const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
        method: 'POST',
        headers: buildHeaders(apiKey),
        signal: timed.signal,
        body: JSON.stringify({
          model: 'openai/gpt-audio-mini',
          modalities: ['text', 'audio'],
          stream: true,
          temperature: 0,
          max_tokens: Math.max(48, Math.min(260, text.split(/\s+/).length * 10)),
          audio: {
            voice: safeVoice,
            format: 'pcm16'
          },
          messages: [
            {
              role: 'system',
              content:
                'Verbatim TTS only. Speak ONLY the exact quoted English text aloud in clear American English. Never add words or reply.'
            },
            { role: 'user', content: 'Say: "thin"' },
            { role: 'assistant', content: 'thin' },
            {
              role: 'user',
              content: strictRetry
                ? `Repeat ONLY these exact words: "${text}"`
                : `Say: "${text}"`
            }
          ]
        })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `Chat Audio HTTP ${res.status}`);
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
          if (timed.wasTimedOut()) throw new Error('語音生成逾時（11 秒），改用本機播放');
          throw new DOMException('Aborted', 'AbortError');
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

      if (!b64Parts.length) {
        throw new Error('gpt-audio-mini 未回傳音訊串流資料');
      }

      if (!isAudioTranscriptClean(text, transcript)) {
        throw new Error(`AUDIO_HALLUCINATED:${transcript.slice(0, 80)}`);
      }

      const byteChunks = b64Parts.map(base64ToUint8Array);
      const totalLen = byteChunks.reduce((sum, arr) => sum + arr.length, 0);
      const merged = new Uint8Array(totalLen);
      let offset = 0;
      for (const arr of byteChunks) {
        merged.set(arr, offset);
        offset += arr.length;
      }
      return pcm16ToWavBlob(merged, 24000, 1);
    } catch (err) {
      if (err?.name === 'AbortError' && timed.wasTimedOut()) {
        throw new Error('語音連線逾時（11 秒）');
      }
      throw err;
    } finally {
      timed.cleanup();
    }
  };

  try {
    return await attempt(false);
  } catch (firstErr) {
    if (firstErr?.name === 'AbortError') throw firstErr;
    if (String(firstErr.message || '').startsWith('AUDIO_HALLUCINATED:')) {
      return await attempt(true);
    }
    throw firstErr;
  }
}

// Primary Path A: Dedicated OpenRouter /api/v1/audio/speech (4.5s timeout) + Strict Path B Fallback
export async function synthesizeSpeechOpenRouter({ state, text, allowChatAudio = true, signal = undefined }) {
  const cfg = state?.openrouter;
  if (!cfg?.apiKey) return { blob: null, source: null, error: '尚未填寫 OpenRouter API Key' };

  const quota = checkApiQuota(state);
  if (!quota.allowed) {
    return { blob: null, source: null, error: `已達本機每日上限 (${quota.limit} 次)，請到設定調高上限` };
  }

  const primaryModel = (cfg.ttsModel || 'openai/gpt-4o-mini-tts-2025-12-15').trim();
  const voice = cfg.ttsVoice || 'coral';
  const errors = [];

  // Try Path A (/api/v1/audio/speech) ONCE with fast 2.5s timeout; on ANY error disable for this session so future clicks have 0ms wasted!
  if (primaryModel !== 'openai/gpt-audio-mini' && !speechApiSessionDisabled) {
    const timedA = createTimedSignal(signal, 2500);
    try {
      const res = await fetch(`${OPENROUTER_BASE}/audio/speech`, {
        method: 'POST',
        headers: buildHeaders(cfg.apiKey),
        signal: timedA.signal,
        body: JSON.stringify({
          model: primaryModel,
          input: text,
          voice,
          response_format: 'mp3'
        })
      });

      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        let blob = null;
        if (ct.includes('application/json')) {
          const json = await res.json().catch(() => null);
          if (json?.url) {
            const audioRes = await fetch(json.url, { signal: timedA.signal });
            if (audioRes.ok) {
              const rawBlob = await audioRes.blob();
              blob = new Blob([rawBlob], { type: rawBlob.type || 'audio/mpeg' });
            }
          } else if (json?.error) {
            speechApiSessionDisabled = true;
            errors.push(`Speech API: ${json.error.message || JSON.stringify(json.error)}`);
          }
        } else {
          const rawBlob = await res.blob();
          blob = new Blob([rawBlob], { type: rawBlob.type || 'audio/mpeg' });
        }
        if (blob && blob.size > 200) {
          incrementApiUsage(state);
          return { blob, source: 'openrouter-tts', error: '' };
        }
      } else {
        // Remember failure on ANY 4xx/5xx so subsequent clicks NEVER waste 2.5s retrying a broken endpoint!
        speechApiSessionDisabled = true;
        const errText = await res.text().catch(() => '');
        let errMsg = `HTTP ${res.status}`;
        try {
          const j = JSON.parse(errText);
          errMsg = j?.error?.message || j?.message || errMsg;
        } catch {
          if (errText) errMsg = `${errMsg}: ${errText.slice(0, 120)}`;
        }
        errors.push(`TTS (${primaryModel}): ${errMsg}`);
      }
    } catch (e) {
      if (e?.name === 'AbortError' && !timedA.wasTimedOut()) {
        return { blob: null, source: null, aborted: true, error: '' };
      }
      speechApiSessionDisabled = true;
      errors.push(timedA.wasTimedOut() ? 'TTS 連線逾時' : `TTS 網路/CORS: ${e.message}`);
    } finally {
      timedA.cleanup();
    }
  }

  // Path B: Verbatim-guarded openai/gpt-audio-mini
  if (allowChatAudio) {
    try {
      const wavBlob = await synthesizeViaChatAudio({
        apiKey: cfg.apiKey,
        voice,
        text,
        signal
      });
      if (wavBlob && wavBlob.size > 400) {
        incrementApiUsage(state);
        return { blob: wavBlob, source: 'openrouter-audio', error: '' };
      }
    } catch (e) {
      if (e?.name === 'AbortError') return { blob: null, source: null, aborted: true, error: '' };
      errors.push(`Audio 備援: ${e.message}`);
    }
  }

  return { blob: null, source: null, error: errors.join(' ｜ ') || '未知語音錯誤' };
}

// Strict 1-5 Star Multimodal Audio Speech Evaluation
export async function evaluateSpeechStrict({
  state,
  expectedSentence,
  focusWords = [],
  audioBase64,
  mimeType,
  browserTranscript = ''
}) {
  const cfg = state?.openrouter;
  if (!cfg?.apiKey || !audioBase64) {
    return evaluateTranscriptStrict(expectedSentence, browserTranscript);
  }

  const quota = checkAndIncrementApiUsage(state);
  if (!quota.allowed) {
    return evaluateTranscriptStrict(expectedSentence, browserTranscript);
  }

  let format = 'webm';
  if ((mimeType || '').includes('mp4') || (mimeType || '').includes('m4a')) format = 'mp4';
  else if ((mimeType || '').includes('wav')) format = 'wav';
  else if ((mimeType || '').includes('ogg')) format = 'ogg';

  const displayWords = (expectedSentence || '').trim().split(/\s+/).filter(Boolean);

  const prompt = `You are a strict, honest, yet supportive American English pronunciation evaluator for a 7- or 9-year-old student in Taiwan.
Target English text: "${expectedSentence}"
Key phonics focus words: ${focusWords.join(', ')}

LISTEN CAREFULLY TO THE AUDIO. DO NOT GIVE FAKE PRAISE OR INFLATED SCORES.
Scoring Rubric (1 to 5 integer stars):
- 5: Every word is spoken accurately and clearly, including key vowels (short a vs short e) and consonants (sh/ch/th).
- 4: All target words are spoken correctly and clearly understandable, with only 1 tiny pronunciation flaw.
- 3: Mostly correct, but 1-2 words were mispronounced, dropped, or a key sound (like a/e or sh/th) was noticeably off.
- 2: Less than half the sentence matched, or multiple words were wrong/unclear.
- 1: Silence, gibberish, Chinese, unrelated words, or opposite meaning (e.g. saying "no" instead of "yes", or reading completely wrong words).

Return ONLY valid JSON:
{
  "heardText": "honest literal transcription of what you actually heard (empty string if silent)",
  "stars": 1,
  "wordResults": [
    ${displayWords.map((w) => `{"word": ${JSON.stringify(w)}, "matched": true}`).join(', ')}
  ],
  "feedbackZh": "1-2 concise Traditional Chinese sentences: be honest about what was right vs wrong, and give 1 concrete mouth/sound tip if stars < 5.",
  "trickySound": ""
}`;

  try {
    const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
      method: 'POST',
      headers: buildHeaders(cfg.apiKey),
      body: JSON.stringify({
        model: cfg.chatModel || 'google/gemini-2.5-flash',
        temperature: 0.15,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              {
                type: 'input_audio',
                input_audio: { data: audioBase64, format }
              }
            ]
          }
        ]
      })
    });

    if (!res.ok) {
      return evaluateTranscriptStrict(expectedSentence, browserTranscript);
    }

    const data = await res.json();
    const parsed = parseJsonSafe(data?.choices?.[0]?.message?.content || '');
    if (!parsed || typeof parsed.stars !== 'number') {
      return evaluateTranscriptStrict(expectedSentence, browserTranscript);
    }

    // Safety guard: cross-check AI's heardText against strict text comparison so AI never rubber-stamps wrong sentences
    const sanity = evaluateTranscriptStrict(expectedSentence, parsed.heardText || '');
    const finalStars = Math.max(
      1,
      Math.min(5, Math.min(Math.round(parsed.stars), sanity.stars === 1 && !parsed.heardText ? 1 : 5))
    );
    // If polarity conflicted in heardText, enforce <= 2 stars
    const clampedStars =
      sanity.feedbackZh.includes('相反') ? 1 : Math.min(finalStars, sanity.stars + 1);

    const wordResults =
      Array.isArray(parsed.wordResults) && parsed.wordResults.length === displayWords.length
        ? parsed.wordResults
        : sanity.wordResults;

    return {
      stars: Math.max(1, Math.min(5, clampedStars)),
      heardText: parsed.heardText || '',
      wordResults,
      feedbackZh: parsed.feedbackZh || sanity.feedbackZh,
      trickySound: parsed.trickySound || '',
      source: 'openrouter'
    };
  } catch (e) {
    console.warn('evaluateSpeechStrict fallback:', e);
    return evaluateTranscriptStrict(expectedSentence, browserTranscript);
  }
}

export async function generateFreshReading({ state, unit, genreId = 'animals' }) {
  const cfg = state?.openrouter;
  if (!cfg?.apiKey) throw new Error('請先到「設定」填入 OpenRouter API Key 才能生成新短文。');

  const quota = checkAndIncrementApiUsage(state);
  if (!quota.allowed) throw new Error(`已達今日 API 上限 (${quota.limit} 次)。`);

  const genre = READING_GENRES.find((g) => g.id === genreId) || READING_GENRES[1];
  const targetWords = unit.words.map((w) => w.word).join(', ');

  const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: 'POST',
    headers: buildHeaders(cfg.apiKey),
    body: JSON.stringify({
      model: cfg.chatModel || 'google/gemini-2.5-flash',
      temperature: 0.8,
      messages: [
        {
          role: 'user',
          content: `Create ${genre.prompt} that naturally uses at least 4 of these phonics words: ${targetWords}.
Keep sentences crisp, clear, authentic, and readable (4 lines total, 7-14 words per line).
Include 3 genuine reading/listening comprehension questions with 3 distinct options each.
Return ONLY valid JSON:
{
  "id": "ai-${genre.id}-${Date.now()}",
  "unitId": "${unit.id}",
  "genreId": "${genre.id}",
  "topicTag": "${genre.label}",
  "titleZh": "Traditional Chinese clear, intriguing title",
  "titleEn": "Short English title",
  "focusWords": ["word1", "word2", "word3", "word4"],
  "lines": [
    {"en": "Line 1", "zh": "繁體中文翻譯 1"},
    {"en": "Line 2", "zh": "繁體中文翻譯 2"},
    {"en": "Line 3", "zh": "繁體中文翻譯 3"},
    {"en": "Line 4", "zh": "繁體中文翻譯 4"}
  ],
  "questions": [
    {"q": "English question 1", "qZh": "中文題意 1", "options": ["Opt A", "Opt B", "Opt C"], "answer": "Opt A"},
    {"q": "English question 2", "qZh": "中文題意 2", "options": ["Opt A", "Opt B", "Opt C"], "answer": "Opt B"},
    {"q": "English question 3", "qZh": "中文題意 3", "options": ["Opt A", "Opt B", "Opt C"], "answer": "Opt C"}
  ]
}`
        }
      ]
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `生成失敗 (HTTP ${res.status})`);
  }
  const data = await res.json();
  const parsed = parseJsonSafe(data?.choices?.[0]?.message?.content || '');
  if (!parsed || !Array.isArray(parsed.lines) || !Array.isArray(parsed.questions)) {
    throw new Error('生成格式不完整，請再試一次。');
  }
  parsed.genreId = parsed.genreId || genre.id;
  parsed.topicTag = parsed.topicTag || genre.label;
  return parsed;
}
