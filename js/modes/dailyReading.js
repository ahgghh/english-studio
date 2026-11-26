// =========================================================
// Module 4: Daily Reading & Real-World Knowledge (Unified 5-Theme UI)
// 5 Themes: 日常對話 / 動物與恐龍 / 太空與科學 / 世界與歷史 / 生活小謎題
// Live 1.0x / 0.75x / 0.5x playback + Line-by-line prefetching
// =========================================================

import { getGenreLabel, getReadingsForUnit, READING_GENRES } from '../curriculum/readings.js';
import { generateFreshReading } from '../openrouter.js';
import { playSfx, prefetchTextAudio, setLivePlaybackRate, speakText, stopSpeaking } from '../audio.js';
import { recordReadingScore, saveAiReading } from '../storage.js';
import { accuracyToStars } from './soundEar.js';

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
  { state, kid, unit, initialReading = null, renderStarsHtml, onWordTap, onFinishReading, onToast }
) {
  const unitPassages = unit ? getReadingsForUnit(unit.id) : [];
  const savedUnitAi = unit ? (kid.savedAiReadings || []).filter((r) => r.unitId === unit.id) : [];
  let allPassages = [...unitPassages, ...savedUnitAi];
  if (initialReading && !allPassages.find((p) => p.id === initialReading.id)) {
    allPassages.unshift(initialReading);
  }

  let activeGenreId = initialReading?.genreId || allPassages[0]?.genreId || 'daily';
  let activePassageId = initialReading?.id || allPassages.find((p) => p.genreId === activeGenreId)?.id || null;

  let listeningOnly = false;
  let showZh = false;
  let isPlayingAll = false;
  let playingLineIdx = -1;
  let playAllRunId = 0;
  let prefetchAbort = null;
  let isGenerating = false;
  let readSpeed = 1.0; // 1.0 | 0.75 | 0.5
  let answers = {};
  let submitted = false;
  let earnedStars = 0;

  function passagesInGenre(genreId) {
    return allPassages.filter((p) => (p.genreId || 'daily') === genreId);
  }

  function currentPassage() {
    const list = passagesInGenre(activeGenreId);
    if (!list.length) return null;
    return list.find((p) => p.id === activePassageId) || list[0];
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

  function warmFirstLine(p) {
    if (!p || !p.lines?.length || !state?.openrouter?.apiKey) return;
    setTimeout(() => {
      if (document.body.contains(container) && currentPassage()?.id === p.id) {
        prefetchTextAudio(p.lines[0].en, { state }).catch(() => {});
      }
    }, 350);
  }

  function switchGenre(genreId) {
    stopPassagePlayback();
    activeGenreId = genreId;
    const list = passagesInGenre(genreId);
    activePassageId = list[0]?.id || null;
    answers = {};
    submitted = false;
    earnedStars = 0;
    showZh = false;
    render();
    if (list[0]) warmFirstLine(list[0]);
  }

  function switchPassage(passageId) {
    stopPassagePlayback();
    activePassageId = passageId;
    answers = {};
    submitted = false;
    earnedStars = 0;
    showZh = false;
    render();
    warmFirstLine(currentPassage());
  }

  function render() {
    const genreList = passagesInGenre(activeGenreId);
    const p = currentPassage();
    const activeGenreObj = READING_GENRES.find((g) => g.id === activeGenreId) || READING_GENRES[0];

    // ONE Unified 5-Theme Bar (zero duplicate 2-tab vs 5-button split!)
    const themeTabsHtml = READING_GENRES.map((g) => {
      const cnt = passagesInGenre(g.id).length;
      const isCur = g.id === activeGenreId;
      return `<button class="seg-tab ${isCur ? 'active' : ''}" data-pick-genre="${g.id}">
        ${g.label}${cnt > 0 ? ` (${cnt})` : ''}
      </button>`;
    }).join('');

    let mainBodyHtml = '';

    if (!p) {
      mainBodyHtml = `
        <div class="card practice-card" style="padding:40px 24px;">
          <span class="reading-tag fact">${activeGenreObj.label}</span>
          <h3 style="margin:4px 0 0; font-size:1.25rem;">${unit ? `${unit.code} 尚無「${activeGenreObj.label}」文章` : `尚無「${activeGenreObj.label}」文章`}</h3>
          <p style="margin:0; max-width:480px; color:var(--ink-secondary); font-size:0.94rem;">
            點下方按鈕，AI 會立刻用本單元的核心發音單字，為孩子寫一篇專屬的「${activeGenreObj.label}」短文與 3 題聽讀測驗，並永久收藏進閱讀室！
          </p>
          <button class="btn btn-primary" id="btn-gen-current-genre" ${isGenerating ? 'disabled' : ''}>
            ${isGenerating ? `正在撰寫「${activeGenreObj.label}」...` : `用 AI 生成本單元的「${activeGenreObj.label}」短文`}
          </button>
        </div>
      `;
    } else {
      const allAnswered = p.questions.every((_, qi) => answers[qi] !== undefined);
      const subPillsHtml =
        genreList.length > 1
          ? `<div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
               ${genreList
                 .map((item, idx) => {
                   const st = kid.readingScores?.[item.id] || 0;
                   return `<button class="btn ${item.id === p.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-pick-pid="${item.id}">
                     第 ${idx + 1} 篇：${item.titleZh.slice(0, 12)}${item.titleZh.length > 12 ? '…' : ''}${st ? ` (${st}★)` : ''}
                   </button>`;
                 })
                 .join('')}
             </div>`
          : '';

      const linesHtml = listeningOnly
        ? `<div class="passage-hidden-cover">
             <div style="font-weight:700; color:var(--ink); margin-bottom:6px;">純聽力挑戰模式已開啟</div>
             <div style="font-size:0.9rem; margin-bottom:14px;">先點上方「朗讀整篇」用耳朵聽聽看能聽懂多少，隨時可切回顯示英文對照。</div>
             <button class="btn btn-secondary btn-sm" id="btn-reveal-text">顯示英文文章對照</button>
           </div>`
        : `<div class="passage-lines">
             ${p.lines
               .map(
                 (line, li) => `<div class="passage-line ${playingLineIdx === li ? 'is-speaking' : ''}">
                   <div>
                     <div class="passage-en">${tokenizePassageLine(line.en, p.focusWords)}</div>
                     ${showZh ? `<div class="passage-zh">${line.zh}</div>` : ''}
                   </div>
                   <button class="btn btn-secondary btn-sm" data-play-line="${li}" style="flex-shrink:0;">
                     ${playingLineIdx === li ? '朗讀中' : '聽這句'}
                   </button>
                 </div>`
               )
               .join('')}
           </div>`;

      const quizHtml = p.questions
        .map((q, qi) => {
          const picked = answers[qi];
          return `
            <div style="padding:14px 16px; border-radius:12px; background:var(--bg-page); border:1px solid var(--border);">
              <div style="font-family:var(--font-en); font-weight:700; font-size:1rem;">${qi + 1}. ${q.q}</div>
              <div style="font-size:0.86rem; color:var(--ink-secondary); margin:2px 0 10px;">${q.qZh}</div>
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
              <div>
                <div style="font-weight:800; font-size:1.08rem;">${p.titleZh}</div>
                <div style="font-family:var(--font-en); font-size:0.88rem; color:var(--ink-secondary);">${p.titleEn}</div>
              </div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <div class="segmented-tabs" style="padding:3px;">
                <button class="seg-tab ${readSpeed === 1.0 ? 'active' : ''}" data-read-speed="1.0" style="padding:5px 10px; font-size:0.82rem;">1.0x</button>
                <button class="seg-tab ${readSpeed === 0.75 ? 'active' : ''}" data-read-speed="0.75" style="padding:5px 10px; font-size:0.82rem;">0.75x</button>
                <button class="seg-tab ${readSpeed === 0.5 ? 'active' : ''}" data-read-speed="0.5" style="padding:5px 10px; font-size:0.82rem;">0.5x</button>
              </div>
              <button class="btn btn-primary btn-sm" id="btn-play-all">${isPlayingAll ? '停止朗讀' : `朗讀整篇 (${readSpeed}x)`}</button>
              <button class="btn btn-secondary btn-sm" id="btn-toggle-listen">${listeningOnly ? '顯示文字' : '純聽力遮字'}</button>
              <button class="btn btn-secondary btn-sm" id="btn-toggle-zh">${showZh ? '隱藏中文' : '中文參考'}</button>
              ${
                unit
                  ? `<button class="btn btn-soft btn-sm" id="btn-gen-current-genre" ${isGenerating ? 'disabled' : ''}>
                       ${isGenerating ? 'AI 撰寫中...' : `+ AI 新寫一篇「${activeGenreObj.label}」`}
                     </button>`
                  : ''
              }
            </div>
          </div>

          <div style="font-size:0.84rem; color:var(--ink-muted);">
            點擊文章裡任何英文單字可看自然發音拆解；朗讀中途可直接切換 1.0x / 0.75x / 0.5x 即時變速。
          </div>

          ${linesHtml}

          <div class="quiz-block">
            <h3 style="margin:0; font-size:1.05rem;">讀完／聽完理解測驗（3 題）</h3>
            ${quizHtml}
            ${
              !submitted
                ? `<div>
                     <button class="btn btn-primary" id="btn-submit-quiz" ${allAnswered ? '' : 'disabled'}>送出測驗計算星數</button>
                   </div>`
                : `<div class="result-panel ${earnedStars >= 4 ? 'good' : earnedStars === 3 ? 'retry' : 'low'}">
                     <div>${renderStarsHtml(earnedStars, 'lg')}</div>
                     <div style="font-weight:800; font-size:1.05rem; margin-top:4px;">
                       本次理解測驗獲得 ${earnedStars} / 5 顆星
                     </div>
                     <div style="display:flex; gap:10px; justify-content:center; margin-top:12px; flex-wrap:wrap;">
                       <button class="btn btn-secondary btn-sm" id="btn-retry-quiz">重做一次</button>
                       ${
                         unit
                           ? `<button class="btn btn-primary btn-sm" id="btn-gen-another" ${isGenerating ? 'disabled' : ''}>
                                再用 AI 寫一篇新的「${activeGenreObj.label}」→
                              </button>`
                           : ''
                       }
                     </div>
                   </div>`
            }
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header" style="flex-direction:column; align-items:stretch; gap:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">
                ${unit ? `${unit.code}｜4. 日常閱讀與聽力（5 大主題）` : '小百科＆日常閱讀（5 大主題）'}
              </div>
              <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit ? unit.title : p?.titleZh || '日常閱讀與聽力'}</h2>
            </div>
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
    container.querySelectorAll('[data-pick-genre]').forEach((btn) => {
      btn.addEventListener('click', () => switchGenre(btn.dataset.pickGenre));
    });

    container.querySelectorAll('[data-pick-pid]').forEach((btn) => {
      btn.addEventListener('click', () => switchPassage(btn.dataset.pickPid));
    });

    const generateForActiveGenre = async () => {
      if (!state.openrouter.apiKey) {
        onToast('請先點右上角「設定」填入 OpenRouter API Key，即可無限生成 5 種主題新短文。');
        return;
      }
      isGenerating = true;
      render();
      try {
        const newPassage = await generateFreshReading({ state, unit, genreId: activeGenreId });
        saveAiReading(state, kid.id, newPassage);
        allPassages.push(newPassage);
        switchPassage(newPassage.id);
        playSfx('ok');
        onToast(`已生成並收藏：${newPassage.titleZh}`);
      } catch (err) {
        onToast(err.message);
      } finally {
        isGenerating = false;
        render();
      }
    };

    container.querySelector('#btn-gen-current-genre')?.addEventListener('click', generateForActiveGenre);
    container.querySelector('#btn-gen-another')?.addEventListener('click', generateForActiveGenre);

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
        await speakText(line.en, { state, rate: readSpeed });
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
          prefetchTextAudio(p.lines[i + 1].en, { state, signal: pfSignal }).catch(() => {});
        }
        const res = await speakText(p.lines[i].en, { state, rate: readSpeed });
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
      recordReadingScore(state, kid.id, p.id, p.unitId, earnedStars);
      playSfx(earnedStars >= 4 ? 'complete' : 'ok');
      onFinishReading();
      render();
    });

    container.querySelector('#btn-retry-quiz')?.addEventListener('click', () => {
      answers = {};
      submitted = false;
      earnedStars = 0;
      render();
    });
  }

  render();
  warmFirstLine(currentPassage());
}
