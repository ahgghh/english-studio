// =========================================================
// Standalone Reading Studio Reader V5 ("分級故事與小百科")
// - In-place playback highlight (ZERO full-page DOM flicker during reading!)
// - Inline voice switcher, quiz question audio, AI story single-delete & built-in-first ordering
// - Progress-Delta Star System v2 settlement
// =========================================================

import {
  getGenreLabel,
  LEVEL_BADGES,
  LEVEL_ORDER,
  READING_GENRES,
  READINGS
} from '../curriculum/readings.js';
import { getUnitById } from '../curriculum/units.js';
import { generateFreshReading } from '../openrouter.js';
import {
  playSfx,
  prebakeAudioBatch,
  prefetchTextAudio,
  primeAudioForSequence,
  setLivePlaybackRate,
  speakText,
  stopSpeaking,
  triggerStarCelebration
} from '../audio.js';
import {
  deleteAiReading,
  recordReadingScore,
  saveAiReading,
  saveState,
  VOICE_PROFILES
} from '../storage.js';
import { accuracyToStars } from './soundEar.js';

const READING_LEVEL_TABS = [
  { id: 'lv1', label: '🌱 Lv.1 入門繪本（4–6 字）' },
  { id: 'lv2', label: '🌿 Lv.2 日常故事（6–9 字）' },
  { id: 'lv3', label: '🌳 Lv.3 知識百科（9–14 字）' }
];

function tokenizePassageLine(sentence, focusWords = []) {
  const focusSet = new Set((focusWords || []).map((w) => w.toLowerCase()));
  return (sentence || '')
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      const clean = part.toLowerCase().replace(/[^a-z]/g, '');
      if (!clean) return part;
      return `<span class="xray-word ${focusSet.has(clean) ? 'focus-word' : ''}" data-xray="${clean}">${part}</span>`;
    })
    .join('');
}

export function renderDailyReading(
  container,
  {
    state,
    kid,
    initialReading = null,
    initialLevel = null,
    initialGenre = null,
    unitFilter = 'all',
    renderStarsHtml,
    onWordTap,
    onFinishReading,
    onVoiceChanged,
    onBackToShelf,
    onToast
  }
) {
  const getVoice = () => kid.voice || 'coral';

  let activeLevel =
    initialReading?.level ||
    (['lv1', 'lv2', 'lv3'].includes(initialLevel) ? initialLevel : null) ||
    (['lv1', 'lv2', 'lv3'].includes(kid.readingLevel) ? kid.readingLevel : 'lv1');

  let activeGenreId = initialReading?.genreId || (initialGenre && initialGenre !== 'all' ? initialGenre : 'daily');
  let activePassageId = initialReading?.id || null;

  let listeningOnly = false;
  let showZh = false;
  let isPlayingAll = false;
  let playingLineIdx = -1;
  let playAllRunId = 0;
  let prefetchAbort = null;
  let isGenerating = false;
  let generatingStepLabel = '';
  let readSpeed = 1.0;
  let answers = {};
  let submitted = false;
  let earnedStars = 0;
  let lastScoreResult = null;

  // Built-in verified readings appear first; saved AI stories follow clearly labeled
  function getCombinedPool() {
    const saved = Array.isArray(kid.savedAiReadings) ? kid.savedAiReadings : [];
    const pool = [...READINGS, ...saved];
    if (unitFilter && unitFilter !== 'all') {
      const unitMatches = pool.filter((r) => r.unitId === unitFilter);
      if (unitMatches.length) return unitMatches;
    }
    return pool;
  }

  function passagesInCurrentBucket(lvl = activeLevel, gId = activeGenreId) {
    return getCombinedPool()
      .filter((p) => (p.level || 'lv2') === lvl && (p.genreId || 'daily') === gId)
      .sort((a, b) => (LEVEL_ORDER[a.level || 'lv2'] || 2) - (LEVEL_ORDER[b.level || 'lv2'] || 2));
  }

  function currentPassage() {
    const list = passagesInCurrentBucket(activeLevel, activeGenreId);
    if (!list.length) return null;
    const found = list.find((p) => p.id === activePassageId);
    if (found) return found;
    activePassageId = list[0].id;
    return list[0];
  }

  if (!activePassageId) {
    const startList = passagesInCurrentBucket(activeLevel, activeGenreId);
    if (startList.length) {
      activePassageId = startList[0].id;
    } else {
      const fallbackGenre = READING_GENRES.find((g) => passagesInCurrentBucket(activeLevel, g.id).length > 0);
      if (fallbackGenre) {
        activeGenreId = fallbackGenre.id;
        activePassageId = passagesInCurrentBucket(activeLevel, activeGenreId)[0]?.id || null;
      }
    }
  }

  // Lightweight in-place DOM highlight update (zero DOM rebuild, zero scroll jump!)
  function syncPlaybackUi() {
    if (!document.body.contains(container)) return;
    container.querySelectorAll('.passage-line').forEach((row, idx) => {
      row.classList.toggle('is-speaking', idx === playingLineIdx);
    });
    container.querySelectorAll('[data-play-line]').forEach((btn) => {
      const li = Number(btn.dataset.playLine);
      btn.textContent = playingLineIdx === li ? '🔊 朗讀中' : '🔊 聽這句';
    });
    const playAllBtn = container.querySelector('#btn-play-all');
    if (playAllBtn) {
      playAllBtn.textContent = isPlayingAll ? '⏹ 停止朗讀' : `▶ 朗讀整篇 (${readSpeed}x)`;
    }
  }

  function stopPassagePlayback() {
    playAllRunId += 1;
    isPlayingAll = false;
    playingLineIdx = -1;
    if (prefetchAbort) {
      try {
        prefetchAbort.abort();
      } catch {}
      prefetchAbort = null;
    }
    stopSpeaking();
    syncPlaybackUi();
  }

  function warmPassageAudio(p) {
    if (!p || !p.lines?.length) return;
    setTimeout(() => {
      if (document.body.contains(container) && currentPassage()?.id === p.id) {
        const v = getVoice();
        p.lines.forEach((ln) => prefetchTextAudio(ln.en, { state, voice: v }).catch(() => {}));
      }
    }, 150);
  }

  function resetQuizState() {
    answers = {};
    submitted = false;
    earnedStars = 0;
    lastScoreResult = null;
    showZh = false;
  }

  function switchLevel(nextLvl) {
    if (!['lv1', 'lv2', 'lv3'].includes(nextLvl) || nextLvl === activeLevel) return;
    stopPassagePlayback();
    activeLevel = nextLvl;
    kid.readingLevel = nextLvl;
    kid.updatedAt = Date.now();
    saveState(state, { changedKidId: kid.id });
    playSfx('tap');

    let list = passagesInCurrentBucket(activeLevel, activeGenreId);
    if (!list.length) {
      const gWithItems = READING_GENRES.find((g) => passagesInCurrentBucket(activeLevel, g.id).length > 0);
      if (gWithItems) {
        activeGenreId = gWithItems.id;
        list = passagesInCurrentBucket(activeLevel, activeGenreId);
      }
    }
    activePassageId = list[0]?.id || null;
    resetQuizState();
    render();
    if (list[0]) warmPassageAudio(list[0]);
  }

  function switchGenre(genreId) {
    stopPassagePlayback();
    activeGenreId = genreId;
    playSfx('tap');
    const list = passagesInCurrentBucket(activeLevel, genreId);
    activePassageId = list[0]?.id || null;
    resetQuizState();
    render();
    if (list[0]) warmPassageAudio(list[0]);
  }

  function switchPassage(passageId) {
    stopPassagePlayback();
    activePassageId = passageId;
    playSfx('tap');
    resetQuizState();
    render();
    warmPassageAudio(currentPassage());
  }

  function render() {
    const genreList = passagesInCurrentBucket(activeLevel, activeGenreId);
    const p = currentPassage();
    const activeGenreObj = READING_GENRES.find((g) => g.id === activeGenreId) || READING_GENRES[0];
    const lvlShort = LEVEL_BADGES[activeLevel] || 'Lv.1 入門';
    const curVoice = getVoice();

    const levelTabsHtml = READING_LEVEL_TABS.map((lt) => {
      const cnt = READING_GENRES.reduce((acc, g) => acc + passagesInCurrentBucket(lt.id, g.id).length, 0);
      return `<button class="seg-tab ${lt.id === activeLevel ? 'active' : ''}" data-pick-rlvl="${lt.id}">
        ${lt.label}（${cnt}）
      </button>`;
    }).join('');

    const themeTabsHtml = READING_GENRES.map((g) => {
      const cnt = passagesInCurrentBucket(activeLevel, g.id).length;
      const isCur = g.id === activeGenreId;
      return `<button class="seg-tab ${isCur ? 'active' : ''}" data-pick-genre="${g.id}">
        ${g.label}（${cnt}）
      </button>`;
    }).join('');

    const voiceTabsHtml = VOICE_PROFILES.map(
      (vp) => `<button class="seg-tab ${curVoice === vp.id ? 'active' : ''}" data-reading-voice="${vp.id}" style="padding:5px 10px; font-size:0.82rem;">
        ${vp.shortLabel}
      </button>`
    ).join('');

    let mainBodyHtml = '';

    if (!p) {
      mainBodyHtml = `
        <div class="card practice-card" style="padding:40px 24px;">
          <span class="reading-tag fact">${lvlShort}・${activeGenreObj.label}</span>
          <h3 style="margin:4px 0 0; font-size:1.25rem;">此分類尚無「${lvlShort}・${activeGenreObj.label}」故事</h3>
          <p style="margin:0; max-width:480px; color:var(--ink-secondary); font-size:0.95rem;">
            點下方按鈕，AI 會嚴格依照 <strong>${lvlShort}</strong> 的句子長度，寫一篇全新「${activeGenreObj.label}」並預先備妥真人語音！
          </p>
          <button class="btn btn-primary" id="btn-gen-current-genre" ${isGenerating ? 'disabled' : ''}>
            ${isGenerating ? generatingStepLabel || 'AI 正在創作中...' : `✨ 用 AI 新寫一篇「${lvlShort}・${activeGenreObj.label}」`}
          </button>
        </div>
      `;
    } else {
      const allAnswered = p.questions.every((_, qi) => answers[qi] !== undefined);
      const pLvlBadge = LEVEL_BADGES[p.level || activeLevel] || lvlShort;
      const linkedUnit = p.unitId ? getUnitById(p.unitId) : null;
      const isAiStory = String(p.id || '').startsWith('ai-');

      let builtInIdx = 0;
      const subPillsHtml =
        genreList.length > 1
          ? `<div class="reading-sub-pills">
               ${genreList
                 .map((item) => {
                   const st = kid.readingScores?.[item.id] || 0;
                   const isAi = String(item.id || '').startsWith('ai-');
                   if (!isAi) builtInIdx += 1;
                   const prefix = isAi ? '✨ ' : `第 ${builtInIdx} 篇：`;
                   return `<button class="btn ${item.id === p.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-pick-pid="${item.id}">
                     ${prefix}${item.titleZh.slice(0, 12)}${item.titleZh.length > 12 ? '…' : ''}${st ? ` (${st}★)` : ''}
                   </button>`;
                 })
                 .join('')}
             </div>`
          : '';

      const linesHtml = listeningOnly
        ? `<div class="passage-hidden-cover">
             <div style="font-weight:700; color:var(--ink); margin-bottom:6px;">🎧 純聽力挑戰模式已開啟</div>
             <div style="font-size:0.92rem; margin-bottom:14px;">先點上方「朗讀整篇」用耳朵聽聽看能聽懂多少，隨時可切回顯示英文對照。</div>
             <button class="btn btn-secondary btn-sm" id="btn-reveal-text">顯示英文文章對照</button>
           </div>`
        : `<div class="passage-lines level-${activeLevel}">
             ${p.lines
               .map(
                 (line, li) => `<div class="passage-line ${playingLineIdx === li ? 'is-speaking' : ''}">
                   <div>
                     <div class="passage-en">${tokenizePassageLine(line.en, p.focusWords)}</div>
                     ${showZh ? `<div class="passage-zh">${line.zh}</div>` : ''}
                   </div>
                   <button class="btn btn-secondary btn-sm" data-play-line="${li}" style="flex-shrink:0;">
                     ${playingLineIdx === li ? '🔊 朗讀中' : '🔊 聽這句'}
                   </button>
                 </div>`
               )
               .join('')}
           </div>`;

      const quizHtml = p.questions
        .map((q, qi) => {
          const picked = answers[qi];
          return `
            <div style="padding:14px 16px; border-radius:14px; background:var(--bg-page); border:1px solid var(--border);">
              <div class="quiz-q-head">
                <div>
                  <div style="font-family:var(--font-en); font-weight:700; font-size:1.02rem;">${qi + 1}. ${q.q}</div>
                  <div style="font-size:0.88rem; color:var(--ink-secondary); margin:2px 0 0;">${q.qZh}</div>
                </div>
                <button class="btn btn-secondary btn-sm btn-quiz-play" data-play-q="${qi}" title="聽題目發音">🔊 聽題目</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
                ${q.options
                  .map((opt) => {
                    let cls = '';
                    if (submitted) {
                      if (opt === q.answer) cls = 'selected-correct';
                      else if (opt === picked) cls = 'selected-wrong';
                    } else if (opt === picked) {
                      cls = 'selected-correct';
                    }
                    return `<button class="quiz-option ${cls}" data-q="${qi}" data-opt="${encodeURIComponent(opt)}" ${submitted ? 'disabled' : ''}>
                      ${opt}
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>
          `;
        })
        .join('');

      let vaultBannerHtml = '';
      if (submitted && lastScoreResult) {
        const vr = lastScoreResult.vaultReceipt;
        if (lastScoreResult.status === 'earned' && vr) {
          vaultBannerHtml = `
            <div class="vault-receipt-banner" style="margin:10px auto 4px;">
              <span class="vault-receipt-icon">★</span>
              <div style="text-align:left;">
                <strong>+${vr.deposited} 顆星已存入「${kid.name} 的星星時光金庫」！${
                  lastScoreResult.prevBest > 0 ? `（進步 ${lastScoreResult.prevBest}★ → ${lastScoreResult.best}★）` : ''
                }</strong>
                <div style="font-size:0.8rem; color:var(--ink-secondary);">歷史總累積：${vr.lifetime} ★</div>
              </div>
            </div>`;
        } else if (lastScoreResult.status === 'repeat') {
          vaultBannerHtml = `
            <div style="margin:10px auto 4px; padding:10px 14px; border-radius:12px; background:var(--bg-page); border:1px solid var(--border); font-size:0.88rem; color:var(--ink-secondary);">
              這篇故事你已經拿過最高 <strong>${lastScoreResult.best} ★</strong> 囉！這次是非常棒的實力複習，換下一篇新故事或讓 AI 寫一篇新故事就能繼續收集新星星！
            </div>`;
        } else if (lastScoreResult.status === 'zero') {
          vaultBannerHtml = `
            <div style="margin:10px auto 4px; padding:10px 14px; border-radius:12px; background:var(--warn-soft); border:1px solid var(--warn-border); font-size:0.88rem; color:var(--ink);">
              這次還沒答對喔，先點上方「▶ 朗讀整篇」再聽一次故事，再重新挑戰拿星星吧！
            </div>`;
        }
      }

      mainBodyHtml = `
        <div class="card reading-article">
          ${subPillsHtml}
          <div class="reading-meta-bar">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="reading-tag fact">${getGenreLabel(p.genreId || activeGenreId)}</span>
              <span class="reading-tag level-pill-${activeLevel}">${pLvlBadge}</span>
              ${isAiStory ? `<span class="reading-tag">✨ AI 收藏</span>` : ''}
              ${linkedUnit ? `<span class="reading-tag">呼應 ${linkedUnit.code}</span>` : ''}
              <div>
                <div style="font-weight:800; font-size:1.12rem;">${p.titleZh}</div>
                <div style="font-family:var(--font-en); font-size:0.9rem; color:var(--ink-secondary);">${p.titleEn}</div>
              </div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <div class="segmented-tabs" style="padding:3px;">
                <button class="seg-tab ${readSpeed === 1.0 ? 'active' : ''}" data-read-speed="1.0" style="padding:5px 10px; font-size:0.82rem;">1.0x</button>
                <button class="seg-tab ${readSpeed === 0.75 ? 'active' : ''}" data-read-speed="0.75" style="padding:5px 10px; font-size:0.82rem;">0.75x</button>
                <button class="seg-tab ${readSpeed === 0.5 ? 'active' : ''}" data-read-speed="0.5" style="padding:5px 10px; font-size:0.82rem;">0.5x</button>
              </div>
              <button class="btn btn-primary btn-sm" id="btn-play-all">${isPlayingAll ? '⏹ 停止朗讀' : `▶ 朗讀整篇 (${readSpeed}x)`}</button>
              <button class="btn btn-secondary btn-sm" id="btn-toggle-listen">${listeningOnly ? '顯示文字' : '純聽力遮字'}</button>
              <button class="btn btn-secondary btn-sm" id="btn-toggle-zh">${showZh ? '隱藏中文' : '中文參考'}</button>
              <button class="btn btn-soft btn-sm" id="btn-gen-current-genre" ${isGenerating ? 'disabled' : ''}>
                ${isGenerating ? generatingStepLabel || 'AI 撰寫中...' : `✨ AI 新寫一篇（${lvlShort}）`}
              </button>
              ${
                isAiStory
                  ? `<button class="btn btn-secondary btn-sm btn-del-ai" id="btn-del-ai-story" title="刪除這篇 AI 收藏故事">🗑 刪除</button>`
                  : ''
              }
            </div>
          </div>

          <div class="reading-voice-bar">
            <span style="font-size:0.84rem; color:var(--ink-muted);">
              點任何單字可聽發音並看拆解；朗讀途中可隨時切換語速或老師聲線：
            </span>
            <div class="segmented-tabs" style="padding:3px;">
              ${voiceTabsHtml}
            </div>
          </div>

          ${linesHtml}

          <div class="quiz-block">
            <h3 style="margin:0; font-size:1.06rem;">讀完／聽完理解測驗（${p.questions.length} 題）</h3>
            ${quizHtml}
            ${
              !submitted
                ? `<div>
                     <button class="btn btn-primary" id="btn-submit-quiz" ${allAnswered ? '' : 'disabled'}>送出測驗並記錄星星</button>
                   </div>`
                : `<div class="result-panel ${earnedStars >= 4 ? 'good' : earnedStars >= 2 ? 'retry' : 'low'}">
                     <div>${renderStarsHtml(earnedStars, 'lg')}</div>
                     <div style="font-weight:800; font-size:1.06rem; margin-top:4px;">
                       本次理解測驗獲得 ${earnedStars} / 5 顆星
                     </div>
                     ${vaultBannerHtml}
                     <div style="display:flex; gap:10px; justify-content:center; margin-top:12px; flex-wrap:wrap;">
                       <button class="btn btn-secondary btn-sm" id="btn-retry-quiz">重做一次</button>
                       ${
                         typeof onBackToShelf === 'function'
                           ? `<button class="btn btn-secondary btn-sm" id="btn-back-shelf">← 回書櫃挑其他故事</button>`
                           : ''
                       }
                       <button class="btn btn-primary btn-sm" id="btn-gen-another" ${isGenerating ? 'disabled' : ''}>
                         ${isGenerating ? generatingStepLabel || 'AI 準備中...' : `✨ 再用 AI 新寫一篇「${activeGenreObj.label}」（${lvlShort}）→`}
                       </button>
                     </div>
                   </div>`
            }
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="reading-studio-header">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <div style="font-size:0.8rem; font-weight:800; color:var(--primary);">📖 獨立閱讀專區｜分級故事與真實小百科</div>
              <h2 style="margin:2px 0 0; font-size:1.25rem;">先選閱讀階梯，再選喜歡的主題</h2>
            </div>
            ${
              typeof onBackToShelf === 'function'
                ? `<button class="btn btn-secondary btn-sm" id="btn-top-shelf">← 返回全部故事書櫃</button>`
                : ''
            }
          </div>
          <div class="segmented-tabs" style="flex-wrap:wrap; width:100%; justify-content:flex-start;">
            ${levelTabsHtml}
          </div>
          <div class="segmented-tabs" style="flex-wrap:wrap; width:100%; justify-content:flex-start;">
            ${themeTabsHtml}
          </div>
        </div>

        ${mainBodyHtml}
      </div>
    `;

    bindEvents(p);
  }

  function bindEvents(p) {
    container.querySelector('#btn-top-shelf')?.addEventListener('click', () => {
      stopPassagePlayback();
      onBackToShelf();
    });
    container.querySelector('#btn-back-shelf')?.addEventListener('click', () => {
      stopPassagePlayback();
      onBackToShelf();
    });

    container.querySelectorAll('[data-pick-rlvl]').forEach((btn) => {
      btn.addEventListener('click', () => switchLevel(btn.dataset.pickRlvl));
    });

    container.querySelectorAll('[data-pick-genre]').forEach((btn) => {
      btn.addEventListener('click', () => switchGenre(btn.dataset.pickGenre));
    });

    container.querySelectorAll('[data-pick-pid]').forEach((btn) => {
      btn.addEventListener('click', () => switchPassage(btn.dataset.pickPid));
    });

    container.querySelectorAll('[data-reading-voice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextVoice = btn.dataset.readingVoice;
        if (nextVoice === kid.voice) return;
        stopPassagePlayback();
        kid.voice = nextVoice;
        state.activeVoice = nextVoice;
        kid.updatedAt = Date.now();
        saveState(state, { changedKidId: kid.id });
        const vp = VOICE_PROFILES.find((v) => v.id === nextVoice) || VOICE_PROFILES[0];
        speakText(vp.sample, { state, voice: nextVoice, rate: 1.0 });
        if (onVoiceChanged) onVoiceChanged();
        if (onToast) onToast(`發音老師已切換為：${vp.label}`);
        container.querySelectorAll('[data-reading-voice]').forEach((b) => {
          b.classList.toggle('active', b.dataset.readingVoice === nextVoice);
        });
        warmPassageAudio(currentPassage());
      });
    });

    const generateForActiveBucket = async () => {
      if (isGenerating) return;
      if (!state.openrouter.apiKey) {
        onToast('請先點上方「解鎖 AI」輸入 4 位數家庭密碼，即可無限生成 5 大主題分級新故事！');
        return;
      }
      isGenerating = true;
      generatingStepLabel = `AI 正在寫 ${LEVEL_BADGES[activeLevel]} 故事...`;
      render();
      try {
        const refUnit = getUnitById(p?.unitId || kid.currentUnitId || 'u01-ae');
        const newPassage = await generateFreshReading({
          state,
          unit: refUnit,
          genreId: activeGenreId,
          level: activeLevel
        });
        generatingStepLabel = '正在用專用語音引擎預錄全篇...';
        render();
        const bakeRes = await prebakeAudioBatch(
          newPassage.lines.map((l) => l.en),
          { state, voice: getVoice(), timeoutMs: 18000 }
        );
        saveAiReading(state, kid.id, newPassage);
        isGenerating = false;
        generatingStepLabel = '';
        switchPassage(newPassage.id);
        playSfx('ok');
        const audioMsg =
          bakeRes.ready === bakeRes.total
            ? `已生成並備妥全部真人語音：${newPassage.titleZh}`
            : `已生成新故事：${newPassage.titleZh}（點擊句子會自動即時合成語音）`;
        onToast(audioMsg);
      } catch (err) {
        isGenerating = false;
        generatingStepLabel = '';
        onToast(err.message);
        render();
      }
    };

    container.querySelector('#btn-gen-current-genre')?.addEventListener('click', generateForActiveBucket);
    container.querySelector('#btn-gen-another')?.addEventListener('click', generateForActiveBucket);

    if (!p) return;

    container.querySelector('#btn-del-ai-story')?.addEventListener('click', () => {
      if (!confirm(`確定要刪除這篇 AI 故事「${p.titleZh}」嗎？`)) return;
      stopPassagePlayback();
      deleteAiReading(state, kid.id, p.id);
      const remaining = passagesInCurrentBucket(activeLevel, activeGenreId);
      activePassageId = remaining[0]?.id || null;
      resetQuizState();
      playSfx('tap');
      if (onToast) onToast(`已刪除故事：${p.titleZh}`);
      render();
    });

    container.querySelectorAll('[data-xray]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        onWordTap(el.dataset.xray);
      });
    });

    container.querySelectorAll('[data-read-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        readSpeed = Number(btn.dataset.readSpeed) || 1.0;
        playSfx('tap');
        setLivePlaybackRate(readSpeed);
        container.querySelectorAll('[data-read-speed]').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.readSpeed) === readSpeed);
        });
        syncPlaybackUi();
      });
    });

    container.querySelectorAll('[data-play-line]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const li = Number(btn.dataset.playLine);
        const line = p.lines[li];
        if (!line) return;
        primeAudioForSequence();
        stopPassagePlayback();
        const myRun = playAllRunId;
        playingLineIdx = li;
        syncPlaybackUi();
        const res = await speakText(line.en, { state, voice: getVoice(), rate: readSpeed });
        if (res?.source === 'browser' && res?.error && onToast) {
          onToast(`雲端語音暫時連線異常（${res.error}），已暫用裝置語音朗讀`);
        }
        if (myRun === playAllRunId && document.body.contains(container)) {
          playingLineIdx = -1;
          syncPlaybackUi();
        }
      });
    });

    container.querySelectorAll('[data-play-q]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qi = Number(btn.dataset.playQ);
        const q = p.questions[qi];
        if (!q?.q) return;
        stopPassagePlayback();
        speakText(q.q, { state, voice: getVoice(), rate: readSpeed });
      });
    });

    container.querySelector('#btn-play-all')?.addEventListener('click', async () => {
      if (isPlayingAll) {
        stopPassagePlayback();
        return;
      }
      primeAudioForSequence();
      stopPassagePlayback();
      const myRun = playAllRunId;
      isPlayingAll = true;
      syncPlaybackUi();

      prefetchAbort = new AbortController();
      const pfSignal = prefetchAbort.signal;

      for (let i = 0; i < p.lines.length; i++) {
        if (myRun !== playAllRunId || !document.body.contains(container)) break;
        playingLineIdx = i;
        syncPlaybackUi();
        if (i + 1 < p.lines.length) {
          prefetchTextAudio(p.lines[i + 1].en, { state, voice: getVoice(), signal: pfSignal }).catch(() => {});
        }
        const res = await speakText(p.lines[i].en, { state, voice: getVoice(), rate: readSpeed });
        if (res?.source === 'aborted' || myRun !== playAllRunId) break;
      }

      if (myRun === playAllRunId && document.body.contains(container)) {
        isPlayingAll = false;
        playingLineIdx = -1;
        syncPlaybackUi();
      }
    });

    container.querySelector('#btn-toggle-listen')?.addEventListener('click', () => {
      listeningOnly = !listeningOnly;
      render();
    });
    container.querySelector('#btn-reveal-text')?.addEventListener('click', () => {
      listeningOnly = false;
      render();
    });
    container.querySelector('#btn-toggle-zh')?.addEventListener('click', () => {
      showZh = !showZh;
      render();
    });

    container.querySelectorAll('[data-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (submitted) return;
        answers[Number(btn.dataset.q)] = decodeURIComponent(btn.dataset.opt);
        playSfx('tap');
        render();
      });
    });

    container.querySelector('#btn-submit-quiz')?.addEventListener('click', () => {
      let correct = 0;
      p.questions.forEach((q, qi) => {
        if (answers[qi] === q.answer) correct += 1;
      });
      earnedStars = accuracyToStars(correct, p.questions.length);
      submitted = true;
      const res = recordReadingScore(state, kid.id, p.id, p.unitId, earnedStars, {
        level: p.level || activeLevel,
        titleZh: p.titleZh
      });
      lastScoreResult = res;
      if (earnedStars === 0) {
        playSfx('miss');
      } else {
        playSfx(res.vaultReceipt?.newlyUnlocked?.length ? 'milestone' : earnedStars === 5 ? 'star5' : 'vault');
      }
      onFinishReading();
      render();
      if (res.delta > 0) {
        triggerStarCelebration({ stars: earnedStars, vaultReceipt: res.vaultReceipt });
      }
    });

    container.querySelector('#btn-retry-quiz')?.addEventListener('click', () => {
      answers = {};
      submitted = false;
      earnedStars = 0;
      lastScoreResult = null;
      render();
    });
  }

  render();
  warmPassageAudio(currentPassage());

  return function cleanup() {
    stopPassagePlayback();
  };
}
