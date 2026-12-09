// =========================================================
// Module 2: Word Spelling V5 (Synced with Unit Level + Active 12-Word Batch)
// - Plural/tense-safe blanking (fixes pancake/pancakes spoiler)
// - Using "fill-one-letter" hint marks word as assisted (no free unaided 5★!)
// - Progress-Delta Star System v2 + clean keydown listener unmount hook
// =========================================================

import { PHONEME_HINTS } from '../curriculum/phonics.js';
import { getUnitWords } from '../curriculum/units.js';
import { playSfx, prefetchTextAudio, speakText, stopSpeaking, triggerStarCelebration } from '../audio.js';
import {
  markWordHeard,
  markWordTricky,
  recordTrickyItem,
  recordUnitSkillScore,
  saveState
} from '../storage.js';
import { accuracyToStars, blankWordInExample } from './soundEar.js';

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
  const smartPool = ['a', 'e', 'i', 'o', 'u', 's', 'h', 'c', 't', 'p', 'b', 'd', 'n', 'r', 'k', 'l', 'm'];
  const extras = [];
  if (needed.includes('a') && !needed.includes('e')) extras.push('e');
  if (needed.includes('e') && !needed.includes('a')) extras.push('a');
  if (needed.includes('s') && !needed.includes('c')) extras.push('c');
  if (needed.includes('t') && !needed.includes('s')) extras.push('s');

  for (const ch of shuffle(smartPool)) {
    if (needed.length + extras.length >= Math.max(9, needed.length + 3)) break;
    if (!needed.includes(ch) && !extras.includes(ch)) extras.push(ch);
  }
  return shuffle([...needed, ...extras]);
}

export function renderWordSpelling(
  container,
  {
    state,
    kid,
    unit,
    level = 'lv1',
    activePack = null,
    roundHalf = 0,
    renderStarsHtml,
    onFinishUnitSkill,
    onNextSkill
  }
) {
  const getVoice = () => kid.voice || 'coral';
  const all12 = activePack?.words?.length ? activePack.words : getUnitWords(unit, level);
  const batchLabel = activePack?.batchLabel || '課本標準 12 字';
  const batchId = activePack?.batchId || 'builtin';

  const sliceStart = roundHalf === 1 && all12.length > 6 ? 6 : 0;
  const sliceWords = all12.slice(sliceStart, sliceStart + 6);
  const words = shuffle(sliceWords.length ? sliceWords : all12.slice(0, 6));

  let idx = 0;
  let typed = [];
  let checkedState = null;
  let missedCurrent = false;
  let firstTryCount = 0;
  let missedWords = [];
  let hintStage = 0;
  let kbMode = level === 'lv1' ? 'guided' : kid.defaultKeyboard || 'qwerty';
  let guidedKeys = buildGuidedKeys(words[0].word);
  let finished = false;
  let finalScore = null;
  let introTimer = null;

  function activeExample(item) {
    return item.example || item.easyExample || '';
  }

  function prefetchCurrentExample() {
    const item = words[idx];
    const ex = item ? activeExample(item) : '';
    if (!ex) return;
    setTimeout(() => {
      if (document.body.contains(container) && !finished && words[idx]?.word === item.word) {
        prefetchTextAudio(ex, { state, voice: getVoice() }).catch(() => {});
      }
    }, 220);
  }

  function buildUsefulSpellingHint(item) {
    const target = item.word.toLowerCase();
    const chunks = Array.isArray(item.chunks) && item.chunks.length ? item.chunks : target.split('');
    const keyChunk = chunks.find((c) => c.length >= 2 && PHONEME_HINTS[c]) || chunks.find((c) => PHONEME_HINTS[c]);
    const shortCue = keyChunk ? (PHONEME_HINTS[keyChunk].cue || '').split('：')[0] : '';
    const firstPart = chunks[0] && chunks[0].length === 2 ? `「${chunks[0]}」` : `「${target[0]}」`;
    const lastCh = target[target.length - 1];
    if (shortCue) {
      return `開頭是 ${firstPart}、結尾是「${lastCh}」，裡面藏著 ${shortCue}！`;
    }
    return `開頭是 ${firstPart}、結尾是「${lastCh}」（共 ${target.length} 個字母），再點 0.5x 超慢速聽一次！`;
  }

  function loadWord(newIdx) {
    idx = newIdx;
    typed = [];
    checkedState = null;
    missedCurrent = false;
    hintStage = 0;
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
      markWordHeard(state, kid.id, item.word);
      if (!missedCurrent) {
        firstTryCount += 1;
        markWordTricky(state, kid.id, item.word, false);
      }
      playSfx('ok');
      speakText(item.word, { state, voice: getVoice(), rate: 0.94 });
    } else {
      missedCurrent = true;
      if (!missedWords.includes(item.word)) missedWords.push(item.word);
      markWordTricky(state, kid.id, item.word, true);
      recordTrickyItem(state, kid.id, `拼字：${item.word}`, 1);
      playSfx('miss');
      speakText(item.word, { state, voice: getVoice(), rate: 0.75 });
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

  function goNext() {
    if (idx + 1 < words.length) {
      loadWord(idx + 1);
      render();
      setTimeout(() => speakText(words[idx].word, { state, voice: getVoice(), rate: 1.0 }), 180);
    } else {
      window.removeEventListener('keydown', onHardwareKey);
      const stars = accuracyToStars(firstTryCount, words.length);
      finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'spell', stars, {
        unitCode: unit.code,
        level,
        batchLabel,
        batchId
      });
      finished = true;
      if (stars === 0) {
        playSfx('miss');
      } else {
        playSfx(
          finalScore.masteryBonus || finalScore.vaultReceipt?.newlyUnlocked?.length
            ? 'milestone'
            : stars === 5
            ? 'star5'
            : 'vault'
        );
      }
      if (onFinishUnitSkill) onFinishUnitSkill();
      render();
      if (finalScore.delta > 0 || finalScore.masteryBonus) {
        triggerStarCelebration({
          stars: Math.max(stars, finalScore.masteryBonus ? 5 : stars),
          vaultReceipt: finalScore.vaultReceipt || finalScore.masteryBonus?.receipt
        });
      }
    }
  }

  function render() {
    const lvlBadge = level.toUpperCase();

    if (finished && finalScore) {
      const receipt = finalScore.vaultReceipt;
      const mb = finalScore.masteryBonus;
      const otherHalf = roundHalf === 0 && all12.length > 6 ? 1 : 0;

      let statusBanner = '';
      if (finalScore.status === 'earned' && receipt) {
        statusBanner = `
          <div class="vault-receipt-banner">
            <span class="vault-receipt-icon">★</span>
            <div>
              <strong>+${receipt.deposited} 顆星已存入「${kid.name} 的星星時光金庫」！${
                finalScore.prevBest > 0 ? `（進步 ${finalScore.prevBest}★ → ${finalScore.best}★）` : ''
              }</strong>
              <div style="font-size:0.82rem; color:var(--ink-secondary);">歷史總累積：${receipt.lifetime} ★${
                receipt.newlyUnlocked?.length
                  ? ` ｜ 🎉 解鎖新紀念章：【${receipt.newlyUnlocked.map((m) => m.title).join('、')}】`
                  : ''
              }</div>
            </div>
          </div>`;
      } else if (finalScore.status === 'repeat') {
        statusBanner = `
          <div class="result-panel good" style="background:var(--bg-page); border-color:var(--border);">
            這關你已經拿過最高 <strong>${finalScore.best} ★</strong> 囉！這次是很紮實的複習；想賺新星星可以前往 STEP 03 開口挑戰，或換 AI 新詞組！
          </div>`;
      } else {
        statusBanner = `
          <div class="result-panel retry">
            這次獨立拼對的字還不夠拿星星，把下面標記的字再多聽幾次，下次一定能拿下高星！
          </div>`;
      }

      const masteryBanner = mb
        ? `<div class="mastery-bonus-banner">
             <span>🏅</span>
             <div>
               <strong>解鎖「${mb.label}」！額外獎勵 +${mb.stars} ★ 已存入時光金庫！</strong>
               <div style="font-size:0.8rem; color:var(--ink-secondary);">本階聽音、拼寫、開口三關全達 4★ 以上！</div>
             </div>
           </div>`
        : '';

      container.innerHTML = `
        <div class="stage-wrap">
          <div class="card practice-card">
            <div class="step-eyebrow-pill">${unit.code}・${lvlBadge}・${batchLabel}｜單字拼寫結算</div>
            <h2 style="margin:0;">本次拼寫成績</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.08rem; font-weight:700;">
              一次獨立拼對 ${firstTryCount} / ${words.length} 個單字（本輪獲得 ${finalScore.earned} 顆星${
        finalScore.improved ? `・刷新 ${lvlBadge} 紀錄！` : ''
      }）
            </div>
            ${statusBanner}
            ${masteryBanner}
            ${
              missedWords.length
                ? `<div class="result-panel retry">
                     <strong>本次需要多練習的單字（點一下再聽）：</strong>
                     <div class="unit-banner-words" style="justify-content:center; margin-top:10px;">
                       ${missedWords.map((w) => `<button class="word-pill" data-say="${w}">🔊 ${w}</button>`).join('')}
                     </div>
                   </div>`
                : `<div class="result-panel good">全部一次獨立拼寫正確！已經能把聽到的發音轉成正確字母了。</div>`
            }
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
              <button class="btn btn-secondary" id="btn-back-unit">← 返回單字牆／換 AI 新詞組</button>
              ${
                all12.length > 6
                  ? `<button class="btn btn-soft" id="btn-other-half">拼這組另外 6 個字（第 ${otherHalf === 1 ? '7–12' : '1–6'} 字）</button>`
                  : ''
              }
              <button class="btn btn-primary" id="btn-go-speak">前往 STEP 03：開口挑戰 →</button>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-say]').forEach((b) => {
        b.addEventListener('click', () => speakText(b.dataset.say, { state, voice: getVoice(), rate: 0.75 }));
      });
      container.querySelector('#btn-back-unit')?.addEventListener('click', () => onNextSkill('unit'));
      container.querySelector('#btn-other-half')?.addEventListener('click', () => {
        renderWordSpelling(container, {
          state,
          kid,
          unit,
          level,
          activePack,
          roundHalf: otherHalf,
          renderStarsHtml,
          onFinishUnitSkill,
          onNextSkill
        });
      });
      container.querySelector('#btn-go-speak')?.addEventListener('click', () => onNextSkill('speak'));
      return;
    }

    const item = words[idx];
    const target = item.word.toLowerCase();
    const exText = activeExample(item);
    const pct = Math.round(((idx + (checkedState?.ok ? 1 : 0)) / words.length) * 100);
    const blankedSentence = blankWordInExample(exText, item.word);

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

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header">
          <div>
            <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">${unit.code}｜STEP 02 單字拼寫（${lvlBadge}・${batchLabel}）</div>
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
            <button class="seg-tab ${kbMode === 'guided' ? 'active' : ''}" data-kbmode="guided">精選字母</button>
            <button class="seg-tab ${kbMode === 'qwerty' ? 'active' : ''}" data-kbmode="qwerty">標準全鍵盤</button>
          </div>
        </div>

        <div class="parent-tip-strip"><strong>陪練提示</strong><span>鼓勵孩子先唸一次聲音再一個音素一個音素拼出來，卡關時可點下方「看拼字小提示」。</span></div>

        <div class="card practice-card">
          <div>
            <div class="phonics-meaning">${item.zh} <span style="font-size:0.9rem; color:var(--ink-muted); font-weight:600;">（共 ${target.length} 個字母）</span></div>
            ${blankedSentence ? `<div class="phonics-context-en" style="margin-top:6px;">${blankedSentence}</div>` : ''}
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center; align-items:center;">
            <button class="btn btn-primary btn-sm" id="btn-spell-play">🔊 單字 1.0x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-slow">單字 0.75x</button>
            <button class="btn btn-secondary btn-sm" id="btn-spell-xslow">單字 0.5x</button>
            ${
              exText
                ? `<span style="color:var(--border-strong);">|</span>
                   <button class="btn btn-soft btn-sm" id="btn-spell-sent">聽例句 1.0x</button>
                   <button class="btn btn-secondary btn-sm" id="btn-spell-sent-slow">例句 0.75x</button>
                   <button class="btn btn-secondary btn-sm" id="btn-spell-sent-xslow">例句 0.5x</button>`
                : ''
            }
          </div>

          <div class="letter-boxes ${target.length >= 8 ? 'compact' : ''}">${boxesHtml}</div>

          ${
            hintStage >= 1
              ? `<div style="display:flex; flex-direction:column; gap:8px; align-items:center;">
                   <div style="font-size:0.92rem; color:var(--primary); font-weight:700; background:var(--primary-soft); padding:9px 14px; border-radius:10px;">
                     💡 拼字小提示：${buildUsefulSpellingHint(item)}
                   </div>
                   ${
                     hintStage === 1 && typed.length < target.length
                       ? `<button class="btn btn-secondary btn-sm" id="btn-fill-one-letter">還想不出來？幫我填下一個字母</button>`
                       : ''
                   }
                 </div>`
              : `<button class="btn btn-secondary btn-sm" id="btn-show-hint">💡 看拼字小提示</button>`
          }

          ${
            checkedState && checkedState.ok
              ? `<div class="result-panel good">
                   <div style="font-family:var(--font-en); font-size:1.5rem; font-weight:800; color:var(--success);">${item.word}</div>
                   ${exText ? `<div style="font-size:0.95rem; color:var(--ink-secondary); margin:4px 0 12px;">${exText}</div>` : ''}
                   <button class="btn btn-primary" id="btn-next-word">${idx + 1 >= words.length ? '記錄星星並看成績 →' : '下一個單字 →'}</button>
                 </div>`
              : checkedState && !checkedState.ok
              ? `<div class="result-panel retry">
                   <strong>紅色格子代表字母不太對喔！再聽一次 0.75x 慢速，退格改改看。</strong>
                 </div>`
              : ''
          }

          ${!(checkedState && checkedState.ok) ? keyboardHtml : ''}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-kbmode]').forEach((b) => {
      b.addEventListener('click', () => {
        kbMode = b.dataset.kbmode;
        kid.defaultKeyboard = kbMode;
        kid.updatedAt = Date.now();
        saveState(state, { changedKidId: kid.id });
        playSfx('tap');
        render();
      });
    });

    container.querySelector('#btn-spell-play')?.addEventListener('click', () => speakText(item.word, { state, voice: getVoice(), rate: 1.0 }));
    container.querySelector('#btn-spell-slow')?.addEventListener('click', () => speakText(item.word, { state, voice: getVoice(), rate: 0.75 }));
    container.querySelector('#btn-spell-xslow')?.addEventListener('click', () => speakText(item.word, { state, voice: getVoice(), rate: 0.5 }));
    container.querySelector('#btn-spell-sent')?.addEventListener('click', () => speakText(exText, { state, voice: getVoice(), rate: 1.0 }));
    container.querySelector('#btn-spell-sent-slow')?.addEventListener('click', () => speakText(exText, { state, voice: getVoice(), rate: 0.75 }));
    container.querySelector('#btn-spell-sent-xslow')?.addEventListener('click', () => speakText(exText, { state, voice: getVoice(), rate: 0.5 }));

    container.querySelector('#btn-show-hint')?.addEventListener('click', () => {
      hintStage = 1;
      playSfx('tap');
      render();
    });

    container.querySelector('#btn-fill-one-letter')?.addEventListener('click', () => {
      hintStage = 2;
      // Using letter-reveal hint counts as assisted (prevents farming unaided 5★!)
      missedCurrent = true;
      if (!missedWords.includes(item.word)) missedWords.push(item.word);
      if (typed.length < target.length) {
        const nextIdx = typed.findIndex((ch, i) => ch !== target[i]);
        if (nextIdx !== -1) {
          typed = typed.slice(0, nextIdx);
        }
        if (typed.length < target.length) {
          typed.push(target[typed.length]);
        }
        checkedState = null;
        playSfx('tap');
      }
      render();
    });

    container.querySelectorAll('[data-kb]').forEach((k) => {
      k.addEventListener('click', () => handleKeyPress(k.dataset.kb));
    });
    container.querySelector('#kb-clear')?.addEventListener('click', () => {
      typed = [];
      checkedState = null;
      playSfx('tap');
      render();
    });
    container.querySelector('#kb-back')?.addEventListener('click', handleBackspace);
    container.querySelector('#kb-submit')?.addEventListener('click', handleCheck);
    container.querySelector('#btn-next-word')?.addEventListener('click', goNext);
  }

  prefetchCurrentExample();
  render();
  introTimer = setTimeout(() => {
    if (document.body.contains(container) && words[0]) {
      speakText(words[0].word, { state, voice: getVoice(), rate: 1.0 });
    }
  }, 220);

  return function cleanup() {
    if (introTimer) clearTimeout(introTimer);
    window.removeEventListener('keydown', onHardwareKey);
    stopSpeaking();
  };
}
