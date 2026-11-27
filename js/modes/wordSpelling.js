// =========================================================
// Module 2: Word Spelling V3 (Lv.1 Easy Examples + AI Fresh Words + Star Vault)
// Zero iPad autocorrect spoilers! Guided or Full QWERTY toggle.
// =========================================================

import { generateFreshPracticeSet } from '../openrouter.js';
import { playSfx, prebakeAudioBatch, prefetchTextAudio, speakText, triggerStarCelebration } from '../audio.js';
import { recordTrickyItem, recordUnitSkillScore, saveState } from '../storage.js';
import { accuracyToStars } from './soundEar.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const QWERTY_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm']
];

function buildGuidedKeys(word) {
  const needed = Array.from(new Set(word.toLowerCase().split('')));
  const smartPool = ['a', 'e', 'i', 'o', 'u', 's', 'h', 'c', 't', 'p', 'b', 'd', 'n', 'r', 'k'];
  const extras = [];
  if (needed.includes('a') && !needed.includes('e')) extras.push('e');
  if (needed.includes('e') && !needed.includes('a')) extras.push('a');
  if (needed.includes('s') && !needed.includes('c')) extras.push('c');
  if (needed.includes('t') && !needed.includes('s')) extras.push('s');

  for (const ch of shuffle(smartPool)) {
    if (needed.length + extras.length >= Math.max(8, needed.length + 3)) break;
    if (!needed.includes(ch) && !extras.includes(ch)) extras.push(ch);
  }
  return shuffle([...needed, ...extras]);
}

function selectSpellingWords(unitWords, level) {
  if (level === 'lv1') {
    const sorted = [...unitWords].sort((a, b) => a.word.length - b.word.length);
    return shuffle(sorted.slice(0, Math.min(8, sorted.length))).slice(0, 5);
  }
  return shuffle(unitWords).slice(0, Math.min(6, unitWords.length));
}

export function renderWordSpelling(
  container,
  { state, kid, unit, customWords = null, renderStarsHtml, onFinishUnitSkill, onNextSkill, onToast }
) {
  const level = kid.level || 'lv1';
  const voice = kid.voice || 'coral';
  const words = customWords?.length ? customWords.slice(0, 5) : selectSpellingWords(unit.words, level);

  let idx = 0;
  let typed = [];
  let checkedState = null;
  let missedCurrent = false;
  let firstTryCount = 0;
  let missedWords = [];
  let showHint = false;
  let kbMode = kid.defaultKeyboard || (level === 'lv1' ? 'guided' : 'qwerty');
  let guidedKeys = buildGuidedKeys(words[0].word);
  let isGeneratingAi = false;
  let finished = false;
  let finalScore = null;

  function activeExample(item) {
    return level === 'lv1' ? item.easyExample || item.example || '' : item.example || item.easyExample || '';
  }

  function prefetchCurrentExample() {
    const item = words[idx];
    const ex = item ? activeExample(item) : '';
    if (!ex) return;
    setTimeout(() => {
      if (document.body.contains(container) && !finished && words[idx]?.word === item.word) {
        prefetchTextAudio(ex, { state, voice }).catch(() => {});
      }
    }, 300);
  }

  function loadWord(newIdx) {
    idx = newIdx;
    typed = [];
    checkedState = null;
    missedCurrent = false;
    showHint = false;
    if (!Array.isArray(words[idx].chunks) || !words[idx].chunks.length) {
      words[idx].chunks = words[idx].word.split('');
    }
    guidedKeys = buildGuidedKeys(words[idx].word);
    prefetchCurrentExample();
  }

  function handleKeyPress(letter) {
    if (finished || (checkedState && checkedState.ok)) return;
    const target = words[idx].word.toLowerCase();
    if (checkedState && !checkedState.ok) checkedState = null;
    if (typed.length < target.length) {
      typed.push(letter.toLowerCase());
      playSfx('tap');
      render();
    }
  }

  function handleBackspace() {
    if (finished || (checkedState && checkedState.ok)) return;
    checkedState = null;
    if (typed.length > 0) {
      typed.pop();
      playSfx('tap');
      render();
    }
  }

  function handleCheck() {
    if (finished) return;
    const item = words[idx];
    const target = item.word.toLowerCase();
    if (typed.length < target.length) return;

    const perLetter = target.split('').map((ch, i) => (typed[i] === ch ? 'match' : 'mismatch'));
    const ok = perLetter.every((s) => s === 'match');
    checkedState = { ok, perLetter };

    if (ok) {
      if (!missedCurrent) firstTryCount += 1;
      playSfx('ok');
      speakText(item.word, { state, voice, rate: 0.94 });
    } else {
      missedCurrent = true;
      if (!missedWords.includes(item.word)) missedWords.push(item.word);
      recordTrickyItem(state, kid.id, `拼字：${item.word}`, 1);
      playSfx('miss');
      speakText(item.word, { state, voice, rate: 0.75 });
    }
    render();
  }

  function onHardwareKey(e) {
    if (!document.body.contains(container) || finished) {
      window.removeEventListener('keydown', onHardwareKey);
      return;
    }
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (/^[a-zA-Z]$/.test(e.key)) {
      e.preventDefault();
      handleKeyPress(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (checkedState && checkedState.ok) goNext();
      else handleCheck();
    }
  }
  window.addEventListener('keydown', onHardwareKey);

  async function handleGenerateAiWords() {
    if (isGeneratingAi) return;
    isGeneratingAi = true;
    render();
    try {
      const fresh = await generateFreshPracticeSet({ state, unit, level });
      const bakeList = [];
      fresh.words.forEach((w) => {
        bakeList.push(w.word);
        if (w.easyExample) bakeList.push(w.easyExample);
        if (w.example) bakeList.push(w.example);
      });
      await prebakeAudioBatch(bakeList, { state, voice, timeoutMs: 6000 });
      window.removeEventListener('keydown', onHardwareKey);
      playSfx('ok');
      if (onToast) onToast('AI 已生成一組新的拼寫單字與例句！');
      renderWordSpelling(container, {
        state,
        kid,
        unit,
        customWords: fresh.words,
        renderStarsHtml,
        onFinishUnitSkill,
        onNextSkill,
        onToast
      });
    } catch (err) {
      isGeneratingAi = false;
      if (onToast) onToast(err.message);
      render();
    }
  }

  function goNext() {
    if (idx + 1 < words.length) {
      loadWord(idx + 1);
      render();
      setTimeout(() => speakText(words[idx].word, { state, voice, rate: 1.0 }), 180);
    } else {
      window.removeEventListener('keydown', onHardwareKey);
      const stars = accuracyToStars(firstTryCount, words.length);
      finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'spell', stars, { unitCode: unit.code });
      finished = true;
      playSfx(finalScore.vaultReceipt?.newlyUnlocked?.length ? 'milestone' : stars === 5 ? 'star5' : 'vault');
      onFinishUnitSkill();
      render();
      triggerStarCelebration({ stars, vaultReceipt: finalScore.vaultReceipt });
    }
  }

  function render() {
    if (finished && finalScore) {
      const receipt = finalScore.vaultReceipt;
      container.innerHTML = `
        <div class="stage-wrap">
          <div class="card practice-card">
            <div style="font-size:0.86rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜單字拼寫結算</div>
            <h2 style="margin:0;">本次拼寫成績</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.08rem; font-weight:700;">
              一次拼對 ${firstTryCount} / ${words.length} 個單字（本輪獲得 ${finalScore.earned} 顆星${finalScore.improved ? '・刷新單元紀錄！' : ''}）
            </div>
            ${
              receipt
                ? `<div class="vault-receipt-banner">
                     <span class="vault-receipt-icon">★</span>
                     <div>
                       <strong>+${receipt.deposited} 顆星已永久存入「${kid.name} 的星星時光金庫」！</strong>
                       <div style="font-size:0.82rem; color:var(--ink-secondary);">歷史總累積：${receipt.lifetime} ★${
                    receipt.newlyUnlocked?.length
                      ? ` ｜ 🎉 解鎖新紀念章：【${receipt.newlyUnlocked.map((m) => m.title).join('、')}】`
                      : ''
                  }</div>
                     </div>
                   </div>`
                : ''
            }
            ${
              missedWords.length
                ? `<div class="result-panel retry">
                     <strong>本次拼錯過的單字（點一下再聽）：</strong>
                     <div class="unit-banner-words" style="justify-content:center; margin-top:10px;">
                       ${missedWords.map((w) => `<button class="word-pill" data-say="${w}">${w}</button>`).join('')}
                     </div>
                   </div>`
                : `<div class="result-panel good">全部一次拼寫正確！已經能把發音轉成正確拼字了。</div>`
            }
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
              <button class="btn btn-secondary" id="btn-retry-spell">換一組單字再練</button>
              <button class="btn btn-soft" id="btn-ai-spell" ${isGeneratingAi ? 'disabled' : ''}>
                ${isGeneratingAi ? 'AI 出題中...' : '✨ AI 出新單字'}
              </button>
              <button class="btn btn-primary" id="btn-go-speak">前往下一步：開口跟讀測驗 →</button>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-say]').forEach((b) => {
        b.addEventListener('click', () => speakText(b.dataset.say, { state, voice, rate: 0.9 }));
      });
      container.querySelector('#btn-retry-spell')?.addEventListener('click', () => {
        renderWordSpelling(container, { state, kid, unit, renderStarsHtml, onFinishUnitSkill, onNextSkill, onToast });
      });
      container.querySelector('#btn-ai-spell')?.addEventListener('click', handleGenerateAiWords);
      container.querySelector('#btn-go-speak')?.addEventListener('click', () => onNextSkill('speak'));
      return;
    }

    const item = words[idx];
    const target = item.word.toLowerCase();
    const exText = activeExample(item);
    const pct = Math.round(((idx + (checkedState?.ok ? 1 : 0)) / words.length) * 100);
    const blankedSentence = exText.replace(new RegExp(`\\b${item.word}\\b`, 'i'), '_______');

    const boxesHtml = target
      .split('')
      .map((_, i) => {
        const ch = typed[i] || '';
        const statusClass = checkedState
          ? checkedState.perLetter[i]
          : i === typed.length
          ? 'cursor'
          : '';
        return `<div class="letter-box ${statusClass}">${ch}</div>`;
      })
      .join('');

    const keyboardHtml =
      kbMode === 'guided'
        ? `<div class="clean-keyboard">
             <div class="kb-row">
               ${guidedKeys.map((ch) => `<button class="kb-key" data-kb="${ch}">${ch}</button>`).join('')}
             </div>
             <div class="kb-row" style="margin-top:4px;">
               <button class="kb-key kb-action" id="kb-clear">清除</button>
               <button class="kb-key kb-action" id="kb-back">⌫ 退格</button>
               <button class="kb-key kb-submit" id="kb-submit" ${typed.length < target.length ? 'disabled' : ''}>檢查拼字</button>
             </div>
           </div>`
        : `<div class="clean-keyboard">
             ${QWERTY_ROWS.map(
               (row) => `<div class="kb-row">${row.map((ch) => `<button class="kb-key" data-kb="${ch}">${ch}</button>`).join('')}</div>`
             ).join('')}
             <div class="kb-row" style="margin-top:4px;">
               <button class="kb-key kb-action" id="kb-clear">清除</button>
               <button class="kb-key kb-action" id="kb-back">⌫ 退格</button>
               <button class="kb-key kb-submit" id="kb-submit" ${typed.length < target.length ? 'disabled' : ''}>檢查拼字</button>
             </div>
           </div>`;

    let feedbackHtml = '';
    if (checkedState?.ok) {
      feedbackHtml = `
        <div class="result-panel good">
          <div style="font-family:var(--font-en); font-size:1.45rem; font-weight:800; color:var(--success);">${item.word}</div>
          <div style="font-size:0.92rem; color:var(--ink-secondary); margin:4px 0 12px;">${exText}</div>
          <button class="btn btn-primary" id="btn-spell-next">${idx + 1 >= words.length ? '存入星星並查看成績 →' : '下一個單字 →'}</button>
        </div>
      `;
    } else if (checkedState && !checkedState.ok) {
      const wrongPositions = checkedState.perLetter
        .map((st, i) => (st === 'mismatch' ? i + 1 : null))
        .filter(Boolean);
      feedbackHtml = `
        <div class="result-panel low">
          <div style="font-weight:700; color:var(--danger);">
            第 ${wrongPositions.join('、')} 個字母不對喔！請聽慢速發音再修改紅框位置。
          </div>
          <div style="margin-top:10px; display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="btn-fix-wrong">只清掉錯的字母重填</button>
            <button class="btn btn-soft btn-sm" id="btn-show-chunks">看音素分段提示</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header">
          <div>
            <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜2. 單字拼寫（${level.toUpperCase()}）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>單字進度</span>
              <span>${idx + 1} / ${words.length}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <div class="segmented-tabs">
              <button class="seg-tab ${kbMode === 'guided' ? 'active' : ''}" data-kb-mode="guided">精簡鍵盤</button>
              <button class="seg-tab ${kbMode === 'qwerty' ? 'active' : ''}" data-kb-mode="qwerty">完整 A-Z</button>
            </div>
            <button class="btn btn-soft btn-sm" id="btn-top-ai-spell" ${isGeneratingAi ? 'disabled' : ''}>
              ${isGeneratingAi ? 'AI 出題中...' : '✨ AI 換新詞'}
            </button>
          </div>
        </div>

        <div class="parent-tip-strip"><strong>陪練提示</strong><span>請孩子先「唸出聲音再按字母」，用自然發音拼字而非死背字母順序。</span></div>

        <div class="card practice-card">
          <div class="phonics-word-visual">
            <div class="phonics-meaning">${item.zh}（共 ${target.length} 個字母）</div>
            ${exText ? `<div class="phonics-context-en">${checkedState?.ok ? exText : blankedSentence}</div>` : ''}
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-primary btn-sm" id="btn-spell-hear">單字 1.0x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-slow">單字 0.75x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-xslow">單字 0.5x</button>
            ${
              exText
                ? `<span style="width:1px; background:var(--border); margin:4px 4px;"></span>
                   <button class="btn btn-soft btn-sm" id="btn-spell-example">短句 1.0x</button>
                   <button class="btn btn-secondary btn-sm" id="btn-spell-example-slow">短句 0.75x</button>
                   <button class="btn btn-secondary btn-sm" id="btn-spell-example-xslow">短句 0.5x</button>`
                : ''
            }
          </div>

          ${
            showHint
              ? `<div style="font-size:0.88rem; color:var(--primary); font-weight:700;">
                   音素分段提示：共 ${(item.chunks || [item.word]).length} 段（${(item.chunks || [item.word]).map((c) => '_'.repeat(c.length)).join(' - ')}），開頭字母是「${target[0]}」
                 </div>`
              : ''
          }

          <div class="letter-boxes">${boxesHtml}</div>

          ${feedbackHtml}
          ${!checkedState?.ok ? keyboardHtml : ''}
        </div>
      </div>
    `;

    bindEvents(item, exText);
  }

  function bindEvents(item, exText) {
    container.querySelector('#btn-top-ai-spell')?.addEventListener('click', handleGenerateAiWords);

    container.querySelectorAll('[data-kb-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        kbMode = btn.dataset.kbMode;
        kid.defaultKeyboard = kbMode;
        saveState(state);
        render();
      });
    });

    container.querySelector('#btn-spell-hear')?.addEventListener('click', () => {
      speakText(item.word, { state, voice, rate: 1.0 });
    });
    container.querySelector('#btn-spell-slow')?.addEventListener('click', () => {
      speakText(item.word, { state, voice, rate: 0.75 });
    });
    container.querySelector('#btn-spell-xslow')?.addEventListener('click', () => {
      speakText(item.word, { state, voice, rate: 0.5 });
    });
    container.querySelector('#btn-spell-example')?.addEventListener('click', () => {
      speakText(exText, { state, voice, rate: 1.0 });
    });
    container.querySelector('#btn-spell-example-slow')?.addEventListener('click', () => {
      speakText(exText, { state, voice, rate: 0.75 });
    });
    container.querySelector('#btn-spell-example-xslow')?.addEventListener('click', () => {
      speakText(exText, { state, voice, rate: 0.5 });
    });

    container.querySelectorAll('[data-kb]').forEach((btn) => {
      btn.addEventListener('click', () => handleKeyPress(btn.dataset.kb));
    });
    container.querySelector('#kb-back')?.addEventListener('click', handleBackspace);
    container.querySelector('#kb-clear')?.addEventListener('click', () => {
      typed = [];
      checkedState = null;
      playSfx('tap');
      render();
    });
    container.querySelector('#kb-submit')?.addEventListener('click', handleCheck);

    container.querySelector('#btn-fix-wrong')?.addEventListener('click', () => {
      if (!checkedState) return;
      const firstBad = checkedState.perLetter.indexOf('mismatch');
      typed = firstBad >= 0 ? typed.slice(0, firstBad) : [];
      checkedState = null;
      render();
    });

    container.querySelector('#btn-show-chunks')?.addEventListener('click', () => {
      showHint = true;
      render();
    });

    container.querySelector('#btn-spell-next')?.addEventListener('click', goNext);
  }

  loadWord(0);
  render();
  setTimeout(() => {
    if (document.body.contains(container) && words[0]) {
      speakText(words[0].word, { state, voice, rate: 1.0 });
    }
  }, 180);
}
