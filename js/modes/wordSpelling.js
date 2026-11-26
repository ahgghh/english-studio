// =========================================================
// Module 2: Word Spelling (One Word at a Time + Clean On-Screen Keyboard)
// Zero iPad autocorrect spoilers! Guided or Full QWERTY toggle.
// Honest per-letter check & 1-5 Star scoring.
// =========================================================

import { playSfx, prefetchTextAudio, speakText } from '../audio.js';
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

export function renderWordSpelling(container, { state, kid, unit, renderStarsHtml, onFinishUnitSkill, onNextSkill }) {
  const words = shuffle(unit.words).slice(0, Math.min(6, unit.words.length));
  let idx = 0;
  let typed = [];
  let checkedState = null; // null | { ok: bool, perLetter: ('match'|'mismatch')[] }
  let missedCurrent = false;
  let firstTryCount = 0;
  let missedWords = [];
  let showHint = false;
  let kbMode = kid.defaultKeyboard || (kid.age <= 7 ? 'guided' : 'qwerty');
  let guidedKeys = buildGuidedKeys(words[0].word);
  let finished = false;
  let finalScore = null;

  function prefetchCurrentExample() {
    const item = words[idx];
    if (!item || !state?.openrouter?.apiKey) return;
    setTimeout(() => {
      if (document.body.contains(container) && !finished && words[idx]?.word === item.word) {
        prefetchTextAudio(item.example, { state }).catch(() => {});
      }
    }, 900);
  }

  function loadWord(newIdx) {
    idx = newIdx;
    typed = [];
    checkedState = null;
    missedCurrent = false;
    showHint = false;
    guidedKeys = buildGuidedKeys(words[idx].word);
    prefetchCurrentExample();
  }

  function handleKeyPress(letter) {
    if (finished || (checkedState && checkedState.ok)) return;
    const target = words[idx].word.toLowerCase();
    if (checkedState && !checkedState.ok) {
      // Clear previous wrong check on new input
      checkedState = null;
    }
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
      speakText(item.word, { state, rate: 0.92 });
    } else {
      missedCurrent = true;
      if (!missedWords.includes(item.word)) missedWords.push(item.word);
      recordTrickyItem(state, kid.id, `拼字：${item.word}`, 1);
      playSfx('miss');
      speakText(item.word, { state, rate: 0.76 });
    }
    render();
  }

  // Physical keyboard support (Mac / iPad Magic Keyboard) — cleaned up automatically on unmount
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
      if (checkedState && checkedState.ok) {
        goNext();
      } else {
        handleCheck();
      }
    }
  }
  window.addEventListener('keydown', onHardwareKey);

  function goNext() {
    if (idx + 1 < words.length) {
      loadWord(idx + 1);
      render();
      setTimeout(() => speakText(words[idx].word, { state, rate: 0.9 }), 260);
    } else {
      window.removeEventListener('keydown', onHardwareKey);
      const stars = accuracyToStars(firstTryCount, words.length);
      finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'spell', stars);
      finished = true;
      playSfx('complete');
      onFinishUnitSkill();
      render();
    }
  }

  function render() {
    if (finished && finalScore) {
      container.innerHTML = `
        <div class="stage-wrap">
          <div class="card practice-card">
            <div style="font-size:0.86rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜單字拼寫結算</div>
            <h2 style="margin:0;">本次拼寫成績</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.08rem; font-weight:700;">
              一次拼對 ${firstTryCount} / ${words.length} 個單字（${finalScore.earned} 顆星${finalScore.improved ? '・新紀錄' : ''}）
            </div>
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
              <button class="btn btn-primary" id="btn-go-speak">前往下一步：開口跟讀測驗 →</button>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-say]').forEach((b) => {
        b.addEventListener('click', () => speakText(b.dataset.say, { state, rate: 0.88 }));
      });
      container.querySelector('#btn-retry-spell')?.addEventListener('click', () => {
        renderWordSpelling(container, { state, kid, unit, renderStarsHtml, onFinishUnitSkill, onNextSkill });
      });
      container.querySelector('#btn-go-speak')?.addEventListener('click', () => onNextSkill('speak'));
      return;
    }

    const item = words[idx];
    const target = item.word.toLowerCase();
    const pct = Math.round(((idx + (checkedState?.ok ? 1 : 0)) / words.length) * 100);
    const blankedSentence = item.example.replace(new RegExp(`\\b${item.word}\\b`, 'i'), '_______');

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
          <div style="font-size:0.92rem; color:var(--ink-secondary); margin:4px 0 12px;">${item.example}</div>
          <button class="btn btn-primary" id="btn-spell-next">${idx + 1 >= words.length ? '查看本次成績 →' : '下一個單字 →'}</button>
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
          <div style="margin-top:10px; display:flex; gap:8px; justify-content:center;">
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
            <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜2. 單字拼寫（無自動聯想防破梗鍵盤）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>單字進度</span>
              <span>${idx + 1} / ${words.length}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="segmented-tabs">
            <button class="seg-tab ${kbMode === 'guided' ? 'active' : ''}" data-kb-mode="guided">精簡鍵盤</button>
            <button class="seg-tab ${kbMode === 'qwerty' ? 'active' : ''}" data-kb-mode="qwerty">完整 A-Z</button>
          </div>
        </div>

        <div class="parent-tip-strip"><strong>陪練提示</strong><span>請孩子先「唸出聲音再按字母」，用自然發音拼字而非死背字母順序。</span></div>

        <div class="card practice-card">
          <div class="phonics-word-visual">
            <div class="phonics-meaning">${item.zh}（共 ${target.length} 個字母）</div>
            <div class="phonics-context-en">${checkedState?.ok ? item.example : blankedSentence}</div>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-primary btn-sm" id="btn-spell-hear">單字 1.0x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-slow">單字 0.75x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-xslow">單字 0.5x</button>
            <span style="width:1px; background:var(--border); margin:4px 4px;"></span>
            <button class="btn btn-soft btn-sm" id="btn-spell-example">例句 1.0x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-example-slow">例句 0.75x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-example-xslow">例句 0.5x</button>
          </div>

          ${
            showHint
              ? `<div style="font-size:0.88rem; color:var(--primary); font-weight:700;">
                   音素分段提示：共 ${item.chunks.length} 段（${item.chunks.map((c) => '_'.repeat(c.length)).join(' - ')}），開頭字母是「${target[0]}」
                 </div>`
              : ''
          }

          <div class="letter-boxes">${boxesHtml}</div>

          ${feedbackHtml}
          ${!checkedState?.ok ? keyboardHtml : ''}
        </div>
      </div>
    `;

    bindEvents(item);
  }

  function bindEvents(item) {
    container.querySelectorAll('[data-kb-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        kbMode = btn.dataset.kbMode;
        kid.defaultKeyboard = kbMode;
        saveState(state);
        render();
      });
    });

    container.querySelector('#btn-spell-hear')?.addEventListener('click', () => {
      speakText(item.word, { state, rate: 1.0 });
    });
    container.querySelector('#btn-spell-slow')?.addEventListener('click', () => {
      speakText(item.word, { state, rate: 0.75 });
    });
    container.querySelector('#btn-spell-xslow')?.addEventListener('click', () => {
      speakText(item.word, { state, rate: 0.5 });
    });
    container.querySelector('#btn-spell-example')?.addEventListener('click', () => {
      speakText(item.example, { state, rate: 1.0 });
    });
    container.querySelector('#btn-spell-example-slow')?.addEventListener('click', () => {
      speakText(item.example, { state, rate: 0.75 });
    });
    container.querySelector('#btn-spell-example-xslow')?.addEventListener('click', () => {
      speakText(item.example, { state, rate: 0.5 });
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
      // Keep matching prefix up to first wrong letter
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

  render();
  setTimeout(() => {
    if (document.body.contains(container) && words[0]) {
      speakText(words[0].word, { state, rate: 1.0 });
      prefetchCurrentExample();
    }
  }, 260);
}
