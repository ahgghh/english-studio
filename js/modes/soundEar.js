// =========================================================
// Module 1: Sound & Ear V3 (Lv.1-Lv.3 Adaptive + AI Fresh Set + Star Vault)
// Zero per-letter spoiler speech; 0.05s instant human voice; Star Vault VFX
// =========================================================

import { classifyChunk } from '../curriculum/phonics.js';
import { generateFreshPracticeSet } from '../openrouter.js';
import { playSfx, prebakeAudioBatch, speakText, triggerStarCelebration } from '../audio.js';
import { recordTrickyItem, recordUnitSkillScore } from '../storage.js';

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
  if (chunks.includes('th')) return 'sh';
  if (chunks.includes('i')) return 'e';
  if (chunks.includes('o')) return 'u';
  if (chunks.includes('u')) return 'o';
  if (chunks.includes('ck')) return 'ng';
  if (chunks.includes('ng')) return 'ck';
  return 's';
}

export function accuracyToStars(correct, total) {
  if (!total) return 1;
  const ratio = correct / total;
  if (ratio >= 0.99) return 5;
  if (ratio >= 0.82) return 4;
  if (ratio >= 0.65) return 3;
  if (ratio >= 0.45) return 2;
  return 1;
}

function pickWordsForLevel(words, level) {
  const sorted = [...words].sort((a, b) => a.word.length - b.word.length);
  if (level === 'lv1') return shuffle(sorted.slice(0, Math.min(8, sorted.length))).slice(0, 4);
  return shuffle(words).slice(0, 4);
}

function adaptEarPairsForLevel(earPairs, level) {
  const picked = shuffle(earPairs).slice(0, level === 'lv1' ? 4 : Math.min(5, earPairs.length));
  if (level !== 'lv1') return picked;
  // Lv.1 keeps 2 crisp binary choices so beginners focus purely on the target contrast
  return picked.map((ep) => {
    if (ep.options.length <= 2) return ep;
    const others = ep.options.filter((o) => o !== ep.target);
    return { ...ep, options: shuffle([ep.target, others[0]]) };
  });
}

export function renderSoundEar(
  container,
  { state, kid, unit, customSet = null, renderStarsHtml, onFinishUnitSkill, onNextSkill, onToast }
) {
  const level = kid.level || 'lv1';
  const voice = kid.voice || 'coral';
  const sourceWords = customSet?.words?.length ? customSet.words : unit.words;

  const blendWords = customSet?.words?.length
    ? customSet.words.slice(0, 4)
    : pickWordsForLevel(sourceWords, level);
  const earPairs = adaptEarPairsForLevel(unit.earPairs, level);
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
  let isGeneratingAi = false;
  let finished = false;
  let finalScore = null;

  const wordLookup = Object.fromEntries([...unit.words, ...sourceWords].map((w) => [w.word, w]));

  function exampleFor(item) {
    return level === 'lv1' ? item.easyExample || item.example || '' : item.example || item.easyExample || '';
  }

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

  async function handleGenerateAiSet() {
    if (isGeneratingAi) return;
    isGeneratingAi = true;
    render();
    try {
      const fresh = await generateFreshPracticeSet({ state, unit, level });
      const textsToBake = [];
      fresh.words.forEach((w) => {
        textsToBake.push(w.word);
        if (w.easyExample) textsToBake.push(w.easyExample);
      });
      await prebakeAudioBatch(textsToBake, { state, voice, timeoutMs: 5500 });
      playSfx('ok');
      if (onToast) onToast('AI 已生成一組全新辨音與拼讀題！');
      renderSoundEar(container, {
        state,
        kid,
        unit,
        customSet: fresh,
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

  function render() {
    if (finished && finalScore) {
      const receipt = finalScore.vaultReceipt;
      container.innerHTML = `
        <div class="stage-wrap">
          <div class="card practice-card">
            <div style="font-size:0.86rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜發音與辨音結算</div>
            <h2 style="margin:0;">本次得分</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.1rem; font-weight:700;">
              一次答對 ${firstTryCorrect} / ${totalSteps} 題（本輪獲得 ${finalScore.earned} 顆星${finalScore.improved ? '・刷新單元紀錄！' : ''}）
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
                     <strong>本次可多留意複習的字（點一下聽發音）：</strong>
                     <div class="unit-banner-words" style="justify-content:center; margin-top:10px;">
                       ${missedWords.map((w) => `<button class="word-pill" data-replay-missed="${w}">${w}</button>`).join('')}
                     </div>
                   </div>`
                : `<div class="result-panel good">全部一次答對！耳朵對這組音素的分辨非常敏銳。</div>`
            }
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:6px;">
              <button class="btn btn-secondary" id="btn-retry-sound">再練一組題目</button>
              <button class="btn btn-soft" id="btn-ai-sound" ${isGeneratingAi ? 'disabled' : ''}>
                ${isGeneratingAi ? 'AI 出題並錄音中...' : '✨ AI 隨機出新詞再練'}
              </button>
              <button class="btn btn-primary" id="btn-go-spell">前往下一步：單字拼寫 →</button>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-replay-missed]').forEach((b) => {
        b.addEventListener('click', () => speakText(b.dataset.replayMissed, { state, voice, rate: 0.9 }));
      });
      container.querySelector('#btn-retry-sound')?.addEventListener('click', () => {
        renderSoundEar(container, { state, kid, unit, renderStarsHtml, onFinishUnitSkill, onNextSkill, onToast });
      });
      container.querySelector('#btn-ai-sound')?.addEventListener('click', handleGenerateAiSet);
      container.querySelector('#btn-go-spell')?.addEventListener('click', () => onNextSkill('spell'));
      return;
    }

    const isBlend = stepIdx < blendWords.length;
    const pct = Math.round(((stepIdx + (stepSolved ? 1 : 0)) / totalSteps) * 100);
    const parentStrip = `<div class="parent-tip-strip"><strong>陪練提示</strong><span>${unit.parentTip}</span></div>`;

    let cardBody = '';

    if (isBlend) {
      const item = blendWords[stepIdx];
      const exSent = exampleFor(item);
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
            <small>${t.type === 'va' ? '短 a' : t.type === 've' ? '短 e' : t.type === 'd' ? '合體音' : '音素'}</small>
          </button>`
        )
        .join('');

      cardBody = `
        <div class="card practice-card">
          <div style="font-size:0.86rem; font-weight:700; color:var(--ink-muted);">
            階段 1 / 2・音素拼讀（聽單字發音，依序點選音素拼起來）
          </div>
          <div class="phonics-word-visual">
            <div class="phonics-meaning">${item.zh}</div>
            ${exSent ? `<div class="phonics-context-en">${exSent.replace(new RegExp(`\\b${item.word}\\b`, 'i'), '_____')}</div>` : ''}
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-primary" id="btn-hear-word">播放單字 1.0x</button>
            <button class="btn btn-secondary" id="btn-hear-slow">0.75x 慢速</button>
            <button class="btn btn-secondary" id="btn-hear-xslow">0.5x 超慢速</button>
          </div>
          <div class="slot-row">${slotsHtml}</div>
          <div class="chunk-row">${tilesHtml}</div>
          ${
            stepSolved
              ? `<div class="result-panel good">
                   <div style="font-family:var(--font-en); font-size:1.5rem; font-weight:800; color:var(--success);">
                     ${item.chunks.join(' · ')} = ${item.word}
                   </div>
                   ${exSent ? `<div style="font-size:0.94rem; color:var(--ink-secondary); margin:4px 0 14px;">${exSent}</div>` : ''}
                   <button class="btn btn-primary" id="btn-next-step">下一題 →</button>
                 </div>`
              : `<div style="font-size:0.84rem; color:var(--ink-muted);">點錯音素可點上方空格收回。</div>`
          }
        </div>
      `;
    } else {
      const q = earPairs[stepIdx - blendWords.length];
      const optsHtml = q.options
        .map((opt) => {
          const info = wordLookup[opt];
          const cls = stepSolved && opt === q.target ? 'correct' : wrongPickedOpt === opt ? 'wrong' : '';
          return `<button class="choice-card ${cls}" data-ear="${opt}">
            <span class="choice-word">${opt}</span>
            <small style="color:var(--ink-secondary);">${info ? info.zh : ''}</small>
          </button>`;
        })
        .join('');

      cardBody = `
        <div class="card practice-card">
          <div style="font-size:0.86rem; font-weight:700; color:var(--primary);">
            階段 2 / 2・辨音聽力（聚焦：${q.focusSound}）
          </div>
          <div style="font-size:1.06rem; font-weight:700;">仔細聽發音，選出你聽到的正確單字</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-primary" id="btn-ear-play">播放題目 1.0x</button>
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
                              ${stepIdx + 1 >= totalSteps ? '存入星星並查看成績 →' : '下一題 →'}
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
            <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜1. 發音與辨音（${level.toUpperCase()}）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>進度</span>
              <span>${stepIdx + 1} / ${totalSteps}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <button class="btn btn-soft btn-sm" id="btn-top-ai-sound" ${isGeneratingAi ? 'disabled' : ''}>
            ${isGeneratingAi ? 'AI 出題中...' : '✨ AI 換新詞'}
          </button>
        </div>
        <div class="cue-box"><strong>發音重點：</strong>${unit.mouthCue}</div>
        ${parentStrip}
        ${cardBody}
      </div>
    `;

    bind(isBlend);
  }

  function bind(isBlend) {
    container.querySelector('#btn-top-ai-sound')?.addEventListener('click', handleGenerateAiSet);

    if (isBlend) {
      const item = blendWords[stepIdx];
      container.querySelector('#btn-hear-word')?.addEventListener('click', () => {
        speakText(item.word, { state, voice, rate: 1.0 });
      });
      container.querySelector('#btn-hear-slow')?.addEventListener('click', () => {
        speakText(item.word, { state, voice, rate: 0.75 });
      });
      container.querySelector('#btn-hear-xslow')?.addEventListener('click', () => {
        speakText(item.word, { state, voice, rate: 0.5 });
      });

      container.querySelectorAll('[data-tile]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (stepSolved) return;
          const id = Number(btn.dataset.tile);
          const tile = tiles.find((t) => t.id === id);
          if (!tile || tile.used) return;
          playSfx('tap');
          tile.used = true;
          placedIds.push(id);

          if (placedIds.length === item.chunks.length) {
            const built = placedIds.map((tid) => tiles.find((t) => t.id === tid).text).join('');
            if (built === item.chunks.join('')) {
              stepSolved = true;
              if (!missedThisStep) firstTryCorrect += 1;
              playSfx('ok');
              setTimeout(() => speakText(item.word, { state, voice, rate: 0.94 }), 200);
            } else {
              missedThisStep = true;
              if (!missedWords.includes(item.word)) missedWords.push(item.word);
              recordTrickyItem(state, kid.id, `${item.word} (${unit.code})`, 1);
              playSfx('miss');
              setTimeout(() => {
                tiles.forEach((t) => (t.used = false));
                placedIds = [];
                render();
              }, 560);
            }
          }
          render();
        });
      });

      container.querySelectorAll('[data-rm-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (stepSolved) return;
          const idx = Number(btn.dataset.rmSlot);
          const tid = placedIds[idx];
          if (tid === undefined) return;
          const tile = tiles.find((t) => t.id === tid);
          if (tile) tile.used = false;
          placedIds.splice(idx, 1);
          playSfx('tap');
          render();
        });
      });
    } else {
      const q = earPairs[stepIdx - blendWords.length];
      container.querySelector('#btn-ear-play')?.addEventListener('click', () => {
        speakText(q.target, { state, voice, rate: 1.0 });
      });
      container.querySelector('#btn-ear-slow')?.addEventListener('click', () => {
        speakText(q.target, { state, voice, rate: 0.75 });
      });
      container.querySelector('#btn-ear-xslow')?.addEventListener('click', () => {
        speakText(q.target, { state, voice, rate: 0.5 });
      });
      container.querySelectorAll('[data-ear]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (stepSolved) return;
          const picked = btn.dataset.ear;
          if (picked === q.target) {
            stepSolved = true;
            wrongPickedOpt = '';
            if (!missedThisStep) firstTryCorrect += 1;
            recordTrickyItem(state, kid.id, q.focusSound, -1);
            playSfx('ok');
            earMsg = `答對了！就是 ${q.target}。`;
            speakText(q.target, { state, voice, rate: 0.94 });
          } else {
            missedThisStep = true;
            wrongPickedOpt = picked;
            if (!missedWords.includes(q.target)) missedWords.push(q.target);
            recordTrickyItem(state, kid.id, q.focusSound, 1);
            playSfx('miss');
            earMsg = `剛才選的是 ${picked}。提示：${q.hint}，再聽一次選選看！`;
            speakText(q.target, { state, voice, rate: 0.75 });
          }
          render();
        });
      });
    }

    container.querySelector('#btn-next-step')?.addEventListener('click', () => {
      stepIdx += 1;
      earMsg = '';
      wrongPickedOpt = '';
      if (stepIdx < blendWords.length) {
        setupBlend();
        render();
        setTimeout(() => speakText(blendWords[stepIdx].word, { state, voice, rate: 1.0 }), 200);
      } else if (stepIdx < totalSteps) {
        stepSolved = false;
        missedThisStep = false;
        render();
        const q = earPairs[stepIdx - blendWords.length];
        setTimeout(() => speakText(q.target, { state, voice, rate: 1.0 }), 200);
      } else {
        const stars = accuracyToStars(firstTryCorrect, totalSteps);
        finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'sound', stars, { unitCode: unit.code });
        finished = true;
        playSfx(finalScore.vaultReceipt?.newlyUnlocked?.length ? 'milestone' : stars === 5 ? 'star5' : 'vault');
        onFinishUnitSkill();
        render();
        triggerStarCelebration({ stars, vaultReceipt: finalScore.vaultReceipt });
      }
    });
  }

  render();
  setTimeout(() => {
    if (document.body.contains(container) && blendWords[0]) {
      speakText(blendWords[0].word, { state, voice, rate: 1.0 });
    }
  }, 180);
}
