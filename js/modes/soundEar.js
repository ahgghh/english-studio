// =========================================================
// Module 1: Sound & Ear V5 (Synced with Unit Level + Active 12-Word Batch)
// - Honest Star System v2 (0★ for <20% accuracy, progress-delta vault deposits, +2★ mastery bonus)
// - Plural/tense-safe example blanking (never spoils answer like pancakes)
// - Dynamic kid voice lookup + clean unmount hook
// =========================================================

import { classifyChunk } from '../curriculum/phonics.js';
import { getUnitEarPairs, getUnitWords } from '../curriculum/units.js';
import { playSfx, speakText, stopSpeaking, triggerStarCelebration } from '../audio.js';
import {
  markWordHeard,
  markWordTricky,
  recordTrickyItem,
  recordUnitSkillScore
} from '../storage.js';

function escapeRegExp(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function blankWordInExample(sentence, word) {
  if (!sentence || !word) return sentence || '';
  const re = new RegExp(`\\b${escapeRegExp(word)}(?:s|es|ed|ing)?\\b`, 'gi');
  return sentence.replace(re, '_______');
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSmartDistractor(chunks) {
  if (chunks.includes('a')) return 'e';
  if (chunks.includes('e')) return 'a';
  if (chunks.includes('sh')) return 'ch';
  if (chunks.includes('ch')) return 'sh';
  if (chunks.includes('th')) return 's';
  if (chunks.includes('i')) return 'e';
  if (chunks.includes('o')) return 'u';
  if (chunks.includes('u')) return 'o';
  if (chunks.includes('ck')) return 'ng';
  if (chunks.includes('ng')) return 'ck';
  if (chunks.includes('ai') || chunks.includes('ay')) return 'ee';
  if (chunks.includes('ee') || chunks.includes('ea')) return 'oa';
  if (chunks.includes('ar')) return 'or';
  if (chunks.includes('or')) return 'ar';
  if (chunks.includes('oo')) return 'ou';
  if (chunks.includes('ou')) return 'oi';
  return 's';
}

// Anti-Farming Star System v2: requires >= 20% real correct answers to earn stars!
export function accuracyToStars(correct, total) {
  if (!total || correct <= 0) return 0;
  const ratio = correct / total;
  if (ratio >= 0.99) return 5;
  if (ratio >= 0.8) return 4;
  if (ratio >= 0.6) return 3;
  if (ratio >= 0.4) return 2;
  if (ratio >= 0.2) return 1;
  return 0;
}

function adaptEarPairsForLevel(rawEarPairs, words, level) {
  const optCount = level === 'lv1' ? 2 : 3;
  const wordNames = words.map((w) => w.word);
  return shuffle(rawEarPairs)
    .slice(0, Math.min(5, rawEarPairs.length))
    .map((ep) => {
      const others = (ep.options || []).filter((o) => o !== ep.target);
      const pool = [...others, ...wordNames.filter((w) => w !== ep.target && !others.includes(w))];
      const chosen = [ep.target, ...pool.slice(0, optCount - 1)];
      return {
        ...ep,
        options: shuffle(chosen)
      };
    });
}

const CHUNK_TYPE_LABEL = {
  va: '大嘴 a',
  ve: '微笑 e',
  v: '短母音',
  d: '合體音',
  m: '長/雙母音',
  c: '子音'
};

export function renderSoundEar(
  container,
  {
    state,
    kid,
    unit,
    level = 'lv1',
    activePack = null,
    renderStarsHtml,
    onFinishUnitSkill,
    onNextSkill
  }
) {
  const getVoice = () => kid.voice || 'coral';
  const sourceWords = activePack?.words?.length ? activePack.words : getUnitWords(unit, level);
  const rawEarPairs = activePack?.earPairs?.length ? activePack.earPairs : getUnitEarPairs(unit, level);
  const batchLabel = activePack?.batchLabel || '課本標準 12 字';
  const batchId = activePack?.batchId || 'builtin';

  const prioritized = [...sourceWords].sort(
    (a, b) => (kid.trickyWords?.[b.word] || 0) - (kid.trickyWords?.[a.word] || 0)
  );
  const blendWords = shuffle(prioritized.slice(0, 8)).slice(0, 5);
  const earPairs = adaptEarPairsForLevel(rawEarPairs, sourceWords, level);
  const totalSteps = blendWords.length + earPairs.length;

  let stepIdx = 0;
  let firstTryCorrect = 0;
  let missedThisStep = false;
  let missedWords = [];
  let stepSolved = false;
  let placedIds = [];
  let tiles = [];
  let earMsg = '';
  let wrongPickedOpt = '';
  let finished = false;
  let finalScore = null;
  let introTimer = null;

  const wordLookup = Object.fromEntries(sourceWords.map((w) => [w.word.toLowerCase(), w]));

  function setupBlend() {
    const item = blendWords[stepIdx];
    const chunks = Array.isArray(item.chunks) && item.chunks.length ? item.chunks : item.word.split('');
    item.chunks = chunks;
    const dist = getSmartDistractor(chunks);
    tiles = shuffle([...chunks, dist]).map((text, id) => ({
      id,
      text,
      type: classifyChunk(text),
      used: false
    }));
    placedIds = [];
    stepSolved = false;
    missedThisStep = false;
  }

  setupBlend();

  function finishSession() {
    const stars = accuracyToStars(firstTryCorrect, totalSteps);
    finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'sound', stars, {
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

  function render() {
    const lvlBadge = level.toUpperCase();

    if (finished && finalScore) {
      const receipt = finalScore.vaultReceipt;
      const mb = finalScore.masteryBonus;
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
            你已經在這關拿過最高 <strong>${finalScore.best} ★</strong> 囉！這次是很棒的實力複習；想賺新星星可以往下一關、升級 Lv.2/Lv.3，或按「AI 換新 12 單字」！
          </div>`;
      } else {
        statusBanner = `
          <div class="result-panel retry">
            這次答對題數還不夠拿星星，別灰心！先回單字牆點開多聽幾次，再回來挑戰一定進步！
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
            <div class="step-eyebrow-pill">${unit.code}・${lvlBadge}・${batchLabel}｜聽音拼讀結算</div>
            <h2 style="margin:0;">本次聽音拼讀成績</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.08rem; font-weight:700;">
              一次答對 ${firstTryCorrect} / ${totalSteps} 題（本輪獲得 ${finalScore.earned} 顆星${
        finalScore.improved ? `・刷新 ${lvlBadge} 紀錄！` : ''
      }）
            </div>
            ${statusBanner}
            ${masteryBanner}
            ${
              missedWords.length
                ? `<div class="result-panel retry">
                     <strong>這幾個字已幫你在單字牆標上小提醒（點一下再聽慢速）：</strong>
                     <div class="unit-banner-words" style="justify-content:center; margin-top:10px;">
                       ${missedWords
                         .map((w) => `<button class="word-pill" data-replay-missed="${w}">🔊 ${w}</button>`)
                         .join('')}
                     </div>
                   </div>`
                : `<div class="result-panel good">全部一次答對！你的耳朵已經完全抓到這組發音細節了！</div>`
            }
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:6px;">
              <button class="btn btn-secondary" id="btn-back-unit">← 返回單字牆／換 AI 新詞組</button>
              <button class="btn btn-soft" id="btn-retry-sound">再練一輪</button>
              <button class="btn btn-primary" id="btn-go-spell">前往 STEP 02：單字拼寫 →</button>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-replay-missed]').forEach((b) => {
        b.addEventListener('click', () => speakText(b.dataset.replayMissed, { state, voice: getVoice(), rate: 0.75 }));
      });
      container.querySelector('#btn-back-unit')?.addEventListener('click', () => onNextSkill('unit'));
      container.querySelector('#btn-retry-sound')?.addEventListener('click', () => {
        renderSoundEar(container, {
          state,
          kid,
          unit,
          level,
          activePack,
          renderStarsHtml,
          onFinishUnitSkill,
          onNextSkill
        });
      });
      container.querySelector('#btn-go-spell')?.addEventListener('click', () => onNextSkill('spell'));
      return;
    }

    const isBlend = stepIdx < blendWords.length;
    const pct = Math.round(((stepIdx + (stepSolved ? 1 : 0)) / totalSteps) * 100);

    let cardBody = '';

    if (isBlend) {
      const item = blendWords[stepIdx];
      const exSent = item.example || item.easyExample || '';
      const slotsHtml = item.chunks
        .map((_, idx) => {
          const tid = placedIds[idx];
          const tile = tid !== undefined ? tiles.find((t) => t.id === tid) : null;
          return `<button class="ph-slot ${tile ? 'filled' : ''}" data-rm-slot="${idx}">${tile ? tile.text : ''}</button>`;
        })
        .join('');

      const tilesHtml = tiles
        .map(
          (t) => `<button class="ph-tile type-${t.type} ${t.used ? 'used' : ''}" data-tile="${t.id}" ${t.used ? 'disabled' : ''}>
            <span>${t.text}</span>
            <small>${CHUNK_TYPE_LABEL[t.type] || '音素'}</small>
          </button>`
        )
        .join('');

      cardBody = `
        <div class="card practice-card">
          <div class="step-eyebrow-pill">前半場・音素積木拼讀（聽聲音，把發音積木照順序排好）</div>
          <div class="phonics-word-visual">
            <div class="phonics-meaning">${item.zh}</div>
            ${exSent ? `<div class="phonics-context-en">${blankWordInExample(exSent, item.word)}</div>` : ''}
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-primary" id="btn-hear-word">🔊 聽單字 1.0x</button>
            <button class="btn btn-secondary" id="btn-hear-slow">0.75x 慢速</button>
            <button class="btn btn-secondary" id="btn-hear-xslow">0.5x 超慢速</button>
          </div>
          <div class="slot-row">${slotsHtml}</div>
          <div class="chunk-row">${tilesHtml}</div>
          ${
            stepSolved
              ? `<div class="result-panel good">
                   <div style="font-family:var(--font-en); font-size:1.55rem; font-weight:800; color:var(--success);">
                     ${item.chunks.join(' · ')} = ${item.word}
                   </div>
                   ${exSent ? `<div style="font-size:0.96rem; color:var(--ink-secondary); margin:4px 0 14px;">${exSent}</div>` : ''}
                   <button class="btn btn-primary" id="btn-next-step">下一題 →</button>
                 </div>`
              : `<div style="font-size:0.85rem; color:var(--ink-muted);">點錯積木沒關係，點上方格子就能收回來重選。</div>`
          }
        </div>
      `;
    } else {
      const q = earPairs[stepIdx - blendWords.length];
      const optsHtml = q.options
        .map((opt) => {
          const info = wordLookup[opt.toLowerCase()];
          const cls = stepSolved && opt === q.target ? 'correct' : wrongPickedOpt === opt ? 'wrong' : '';
          return `<button class="choice-card ${cls}" data-ear="${opt}">
            <span class="choice-word">${opt}</span>
            <small style="color:var(--ink-secondary); font-weight:600;">${info ? info.zh : ''}</small>
          </button>`;
        })
        .join('');

      cardBody = `
        <div class="card practice-card">
          <div class="step-eyebrow-pill">後半場・耳朵辨音挑戰（${q.focusSound}）</div>
          <div style="font-size:1.1rem; font-weight:700;">仔細聽老師唸哪一個字，把它選出來！</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-primary" id="btn-ear-play">🔊 播放題目 1.0x</button>
            <button class="btn btn-secondary" id="btn-ear-slow">0.75x 慢速</button>
            <button class="btn btn-secondary" id="btn-ear-xslow">0.5x 超慢速</button>
          </div>
          <div class="choice-grid">${optsHtml}</div>
          ${
            earMsg
              ? `<div class="result-panel ${stepSolved ? 'good' : 'retry'}">
                   <div style="font-weight:700;">${earMsg}</div>
                   ${
                     stepSolved
                       ? `<div style="margin-top:12px;">
                            <button class="btn btn-primary" id="btn-next-step">
                              ${stepIdx + 1 >= totalSteps ? '記錄星星並看成績 →' : '下一題 →'}
                            </button>
                          </div>`
                       : ''
                   }
                 </div>`
              : ''
          }
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header">
          <div>
            <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">${unit.code}｜STEP 01 聽音拼讀（${lvlBadge}・${batchLabel}）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>闖關進度</span>
              <span>${stepIdx + 1} / ${totalSteps}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
        <div class="parent-tip-strip"><strong>陪練提示</strong><span>${unit.parentTip}</span></div>
        ${cardBody}
      </div>
    `;

    if (isBlend) {
      const item = blendWords[stepIdx];
      container.querySelector('#btn-hear-word')?.addEventListener('click', () => {
        markWordHeard(state, kid.id, item.word);
        speakText(item.word, { state, voice: getVoice(), rate: 1.0 });
      });
      container.querySelector('#btn-hear-slow')?.addEventListener('click', () => {
        markWordHeard(state, kid.id, item.word);
        speakText(item.word, { state, voice: getVoice(), rate: 0.75 });
      });
      container.querySelector('#btn-hear-xslow')?.addEventListener('click', () => {
        markWordHeard(state, kid.id, item.word);
        speakText(item.word, { state, voice: getVoice(), rate: 0.5 });
      });

      container.querySelectorAll('[data-rm-slot]').forEach((slotBtn) => {
        slotBtn.addEventListener('click', () => {
          if (stepSolved) return;
          const slotIdx = Number(slotBtn.dataset.rmSlot);
          const tid = placedIds[slotIdx];
          if (tid === undefined) return;
          const tile = tiles.find((t) => t.id === tid);
          if (tile) tile.used = false;
          placedIds.splice(slotIdx, 1);
          playSfx('tap');
          render();
        });
      });

      container.querySelectorAll('[data-tile]').forEach((tileBtn) => {
        tileBtn.addEventListener('click', () => {
          if (stepSolved) return;
          const tid = Number(tileBtn.dataset.tile);
          const tile = tiles.find((t) => t.id === tid);
          if (!tile || tile.used) return;
          if (placedIds.length >= item.chunks.length) return;

          playSfx('tap');
          tile.used = true;
          placedIds.push(tid);

          if (placedIds.length === item.chunks.length) {
            const formed = placedIds.map((id) => tiles.find((x) => x.id === id)?.text || '').join('');
            if (formed.toLowerCase() === item.word.toLowerCase()) {
              stepSolved = true;
              markWordHeard(state, kid.id, item.word);
              if (!missedThisStep) {
                firstTryCorrect += 1;
                markWordTricky(state, kid.id, item.word, false);
              }
              playSfx('ok');
              speakText(item.word, { state, voice: getVoice(), rate: 0.95 });
            } else {
              missedThisStep = true;
              if (!missedWords.includes(item.word)) missedWords.push(item.word);
              markWordTricky(state, kid.id, item.word, true);
              recordTrickyItem(state, kid.id, `拼讀：${item.word}`, 1);
              playSfx('miss');
              tiles.forEach((t) => (t.used = false));
              placedIds = [];
              speakText(item.word, { state, voice: getVoice(), rate: 0.75 });
            }
          }
          render();
        });
      });
    } else {
      const q = earPairs[stepIdx - blendWords.length];
      container.querySelector('#btn-ear-play')?.addEventListener('click', () =>
        speakText(q.target, { state, voice: getVoice(), rate: 1.0 })
      );
      container.querySelector('#btn-ear-slow')?.addEventListener('click', () =>
        speakText(q.target, { state, voice: getVoice(), rate: 0.75 })
      );
      container.querySelector('#btn-ear-xslow')?.addEventListener('click', () =>
        speakText(q.target, { state, voice: getVoice(), rate: 0.5 })
      );

      container.querySelectorAll('[data-ear]').forEach((choiceBtn) => {
        choiceBtn.addEventListener('click', () => {
          if (stepSolved) return;
          const picked = choiceBtn.dataset.ear;
          if (picked === q.target) {
            stepSolved = true;
            wrongPickedOpt = '';
            markWordHeard(state, kid.id, q.target);
            if (!missedThisStep) {
              firstTryCorrect += 1;
              markWordTricky(state, kid.id, q.target, false);
            }
            earMsg = `答對了！就是「${q.target}」—— ${q.hint}`;
            playSfx('ok');
            speakText(q.target, { state, voice: getVoice(), rate: 0.95 });
          } else {
            missedThisStep = true;
            wrongPickedOpt = picked;
            if (!missedWords.includes(q.target)) missedWords.push(q.target);
            markWordTricky(state, kid.id, q.target, true);
            recordTrickyItem(state, kid.id, `聽辨：${q.target} vs ${picked}`, 1);
            earMsg = `差一點點！再點 0.75x 慢速仔細聽「${q.focusSound}」的差別喔！`;
            playSfx('miss');
            speakText(q.target, { state, voice: getVoice(), rate: 0.75 });
          }
          render();
        });
      });
    }

    container.querySelector('#btn-next-step')?.addEventListener('click', () => {
      if (stepIdx + 1 >= totalSteps) {
        finishSession();
        return;
      }
      stepIdx += 1;
      earMsg = '';
      wrongPickedOpt = '';
      stepSolved = false;
      missedThisStep = false;
      if (stepIdx < blendWords.length) {
        setupBlend();
        render();
        setTimeout(() => speakText(blendWords[stepIdx].word, { state, voice: getVoice(), rate: 1.0 }), 180);
      } else {
        const nextQ = earPairs[stepIdx - blendWords.length];
        render();
        setTimeout(() => speakText(nextQ.target, { state, voice: getVoice(), rate: 1.0 }), 180);
      }
    });
  }

  render();
  introTimer = setTimeout(() => {
    if (document.body.contains(container) && blendWords[0]) {
      speakText(blendWords[0].word, { state, voice: getVoice(), rate: 1.0 });
    }
  }, 220);

  return function cleanup() {
    if (introTimer) clearTimeout(introTimer);
    stopSpeaking();
  };
}
