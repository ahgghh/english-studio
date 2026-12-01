// =========================================================
// Standalone Reading Studio Reader V4 ("分級故事與小百科")
// - Strict Lv.1 / Lv.2 / Lv.3 separation: switching level IMMEDIATELY swaps passages & order!
// - Zero [LV2]-before-[LV1] jumble; AI story generator locks 100% to active level + genre!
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
  setLivePlaybackRate,
  speakText,
  stopSpeaking,
  triggerStarCelebration
} from '../audio.js';
import { recordReadingScore, saveAiReading, saveState } from '../storage.js';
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
    onBackToShelf,
    onToast
  }
) {
  const voice = kid.voice || 'coral';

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
  let lastVaultReceipt = null;

  function getCombinedPool() {
    const saved = Array.isArray(kid.savedAiReadings) ? kid.savedAiReadings : [];
    const pool = [...saved, ...READINGS];
    if (unitFilter && unitFilter !== 'all') {
      const unitMatches = pool.filter((r) => r.unitId === unitFilter);
      if (unitMatches.length) return unitMatches;
    }
    return pool;
  }

  // Strictly match BOTH activeLevel and genreId (never mixes levels!)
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

  // Ensure initial activePassageId matches activeLevel + activeGenreId
  if (!activePassageId) {
    const startList = passagesInCurrentBucket(activeLevel, activeGenreId);
    if (startList.length) {
      activePassageId = startList[0].id;
    } else {
      // Pick first genre that has a passage at activeLevel
      const fallbackGenre = READING_GENRES.find((g) => passagesInCurrentBucket(activeLevel, g.id).length > 0);
      if (fallbackGenre) {
        activeGenreId = fallbackGenre.id;
        activePassageId = passagesInCurrentBucket(activeLevel, activeGenreId)[0]?.id || null;
      }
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
  }

  function warmPassageAudio(p) {
    if (!p || !p.lines?.length) return;
    setTimeout(() => {
      if (document.body.contains(container) && currentPassage()?.id === p.id) {
        p.lines.forEach((ln) => prefetchTextAudio(ln.en, { state, voice }).catch(() => {}));
      }
    }, 150);
  }

  function resetQuizState() {
    answers = {};
    submitted = false;
    earnedStars = 0;
    lastVaultReceipt = null;
    showZh = false;
  }

  function switchLevel(nextLvl) {
    if (!['lv1', 'lv2', 'lv3'].includes(nextLvl) || nextLvl === activeLevel) return;
    stopPassagePlayback();
    activeLevel = nextLvl;
    kid.readingLevel = nextLvl;
    saveState(state);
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

    let mainBodyHtml = '';

    if (!p) {
      mainBodyHtml = `
        <div class="card practice-card" style="padding:40px 24px;">
          <span class="reading-tag fact">${lvlShort}・${activeGenreObj.label}</span>
          <h3 style="margin:4px 0 0; font-size:1.25rem;">此分類尚無「${lvlShort}・${activeGenreObj.label}」故事</h3>
          <p style="margin:0; max-width:480px; color:var(--ink-secondary); font-size:0.95rem;">
            點下方按鈕，AI 會嚴格依照 <strong>${lvlShort}</strong> 的句子長度，寫一篇全新「${activeGenreObj.label}」並預先錄好真人語音！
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

      const subPillsHtml =
        genreList.length > 1
          ? `<div class="reading-sub-pills">
               ${genreList
                 .map((item, idx) => {
                   const st = kid.readingScores?.[item.id] || 0;
                   const isAi = String(item.id || '').startsWith('ai-');
                   return `<button class="btn ${item.id === p.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-pick-pid="${item.id}">
                     ${isAi ? '✨ ' : `第 ${idx + 1} 篇：`}${item.titleZh.slice(0, 12)}${item.titleZh.length > 12 ? '…' : ''}${st ? ` (${st}★)` : ''}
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
              <div style="font-family:var(--font-en); font-weight:700; font-size:1.02rem;">${qi + 1}. ${q.q}</div>
              <div style="font-size:0.88rem; color:var(--ink-secondary); margin:2px 0 10px;">${q.qZh}</div>
              <div style="display:flex; flex-direction:column; gap:8px;">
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

      mainBodyHtml = `
        <div class="card reading-article">
          ${subPillsHtml}
          <div class="reading-meta-bar">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="reading-tag fact">${getGenreLabel(p.genreId || activeGenreId)}</span>
              <span class="reading-tag level-pill-${activeLevel}">${pLvlBadge}</span>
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
            </div>
          </div>

          <div style="font-size:0.86rem; color:var(--ink-muted);">
            點擊文章裡任何英文單字可聽秒發音並展開自然發音拆解；朗讀中途可隨時切換 1.0x / 0.75x / 0.5x。
          </div>

          ${linesHtml}

          <div class="quiz-block">
            <h3 style="margin:0; font-size:1.06rem;">讀完／聽完理解測驗（3 題）</h3>
            ${quizHtml}
            ${
              !submitted
                ? `<div>
                     <button class="btn btn-primary" id="btn-submit-quiz" ${allAnswered ? '' : 'disabled'}>送出測驗並存入星星</button>
                   </div>`
                : `<div class="result-panel ${earnedStars >= 4 ? 'good' : earnedStars === 3 ? 'retry' : 'low'}">
                     <div>${renderStarsHtml(earnedStars, 'lg')}</div>
                     <div style="font-weight:800; font-size:1.06rem; margin-top:4px;">
                       本次理解測驗獲得 ${earnedStars} / 5 顆星
                     </div>
                     ${
                       lastVaultReceipt
                         ? `<div class="vault-receipt-banner" style="margin:10px auto 4px;">
                              <span class="vault-receipt-icon">★</span>
                              <div style="text-align:left;">
                                <strong>+${lastVaultReceipt.deposited} 顆星已存入「${kid.name} 的星星時光金庫」！</strong>
                                <div style="font-size:0.8rem; color:var(--ink-secondary);">歷史總累積：${lastVaultReceipt.lifetime} ★</div>
                              </div>
                            </div>`
                         : ''
                     }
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
        generatingStepLabel = '預錄全篇真人語音中...';
        render();
        await prebakeAudioBatch(
          newPassage.lines.map((l) => l.en),
          { state, voice, timeoutMs: 8000 }
        );
        saveAiReading(state, kid.id, newPassage);
        isGenerating = false;
        generatingStepLabel = '';
        switchPassage(newPassage.id);
        playSfx('ok');
        onToast(`已生成並備妥真人語音：${newPassage.titleZh}`);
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
        render();
      });
    });

    container.querySelectorAll('[data-play-line]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const li = Number(btn.dataset.playLine);
        const line = p.lines[li];
        if (!line) return;
        stopPassagePlayback();
        const myRun = playAllRunId;
        playingLineIdx = li;
        render();
        await speakText(line.en, { state, voice, rate: readSpeed });
        if (myRun === playAllRunId && document.body.contains(container)) {
          playingLineIdx = -1;
          render();
        }
      });
    });

    container.querySelector('#btn-play-all')?.addEventListener('click', async () => {
      if (isPlayingAll) {
        stopPassagePlayback();
        render();
        return;
      }
      stopPassagePlayback();
      const myRun = playAllRunId;
      isPlayingAll = true;
      render();

      prefetchAbort = new AbortController();
      const pfSignal = prefetchAbort.signal;

      for (let i = 0; i < p.lines.length; i++) {
        if (myRun !== playAllRunId || !document.body.contains(container)) break;
        playingLineIdx = i;
        render();
        if (i + 1 < p.lines.length) {
          prefetchTextAudio(p.lines[i + 1].en, { state, voice, signal: pfSignal }).catch(() => {});
        }
        const res = await speakText(p.lines[i].en, { state, voice, rate: readSpeed });
        if (res?.source === 'aborted' || myRun !== playAllRunId) break;
      }

      if (myRun === playAllRunId && document.body.contains(container)) {
        isPlayingAll = false;
        playingLineIdx = -1;
        render();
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
      lastVaultReceipt = res.vaultReceipt;
      playSfx(res.vaultReceipt?.newlyUnlocked?.length ? 'milestone' : earnedStars === 5 ? 'star5' : 'vault');
      onFinishReading();
      render();
      triggerStarCelebration({ stars: earnedStars, vaultReceipt: res.vaultReceipt });
    });

    container.querySelector('#btn-retry-quiz')?.addEventListener('click', () => {
      answers = {};
      submitted = false;
      earnedStars = 0;
      lastVaultReceipt = null;
      render();
    });
  }

  render();
  warmPassageAudio(currentPassage());
}
