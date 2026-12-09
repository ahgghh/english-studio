// =========================================================
// Everyday English Studio V4 — Main Application Controller
// - Two Distinct Learning Pillars:
//   1) 12 Phonics & Vocabulary Units (True Lv.1/Lv.2/Lv.3 12-word tiers + Header AI 12-word generator + 3 Steps)
//   2) Standalone Reading Studio ("分級故事與小百科" with strict Lv.1/Lv.2/Lv.3 shelves)
// - Kid Self-Coaching Cards, Enlarged 12-Word Tactile Wall & 30s Warmup Follow-Along Player
// =========================================================

import {
  getActiveBatchId,
  getAllSeenWordsForUnit,
  getKidMapStars,
  getKidVaultStats,
  getUnitActiveLevel,
  getUnitAiBatches,
  getUnitAllLevelsSummary,
  getUnitLevelScores,
  hydratePersistentState,
  loadState,
  markWordHeard,
  saveAiReading,
  saveState,
  saveUnitAiBatch,
  setActiveBatchId,
  setStateMutationListener,
  setUnitActiveLevel,
  VOICE_PROFILES
} from './storage.js';
import {
  isCloudSyncReady,
  pullCloudSync,
  pushAllKidsToCloud,
  schedulePushKid,
  subscribeSyncStatus
} from './cloudSync.js';
import { analyzeWordPhonics, renderColoredWordHtml } from './curriculum/phonics.js';
import {
  buildUnitWordMap,
  DIFFICULTY_LEVELS,
  getAllUnitBuiltInWords,
  getUnitById,
  getUnitLevelPack,
  UNITS
} from './curriculum/units.js';
import {
  filterReadings,
  getGenreLabel,
  getReadingById,
  LEVEL_BADGES,
  READING_GENRES,
  READINGS
} from './curriculum/readings.js';
import { generateFreshReading, generateUnitWordBatch } from './openrouter.js';
import {
  playSfx,
  prebakeAudioBatch,
  primeAudioForSequence,
  speakText,
  stopAllAudioAndMic,
  stopSpeaking
} from './audio.js';
import { renderSoundEar } from './modes/soundEar.js';
import { renderWordSpelling } from './modes/wordSpelling.js';
import { renderSpeakScore } from './modes/speakScore.js';
import { renderDailyReading } from './modes/dailyReading.js';
import { openPinGate, openSettingsModal, openStarVaultModal } from './parentPanel.js';

const state = loadState();
let UNIT_WORD_MAP = buildUnitWordMap(state.kids);

let currentKidId = state.deviceDefaultKid || null;
let homeTab = 'units'; // 'units' | 'library'
let libraryGenreFilter = 'all';
let libraryUnitFilter = 'all';
let isGeneratingShelfStory = false;

let currentView = currentKidId ? 'home' : 'launcher';
let activeUnitId = null;
let activeReadingId = null;

// Unit Hub transient states (12-word warmup player & AI batch generation)
let warmupRunId = 0;
let isWarmupPlaying = false;
let warmupHighlightIdx = -1;
let isGeneratingUnitBatch = false;
let unitBatchStatusText = '';
let currentViewCleanup = null;
let activeModalClose = null;

// DOM refs
const topBar = document.getElementById('top-bar');
const mainView = document.getElementById('main-view');
const wordXrayModal = document.getElementById('word-xray-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalDialog = document.getElementById('modal-dialog');
const toastContainer = document.getElementById('toast-container');

function refreshWordMap() {
  UNIT_WORD_MAP = buildUnitWordMap(state.kids);
}

export function renderStarsHtml(count = 0, size = 'md') {
  const n = Math.max(0, Math.min(5, Math.round(count)));
  let html = `<span class="stars-row ${size}" aria-label="${n} 顆星（滿分 5 顆）">`;
  for (let i = 1; i <= 5; i++) {
    html += `<span class="${i <= n ? 'star-on' : 'star-off'}">${i <= n ? '★' : '☆'}</span>`;
  }
  html += '</span>';
  return html;
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function activeKidVoice() {
  if (!currentKidId) return state.openrouter.ttsVoice || 'coral';
  return state.kids[currentKidId]?.voice || 'coral';
}

function stopWarmupLoop() {
  warmupRunId += 1;
  isWarmupPlaying = false;
  warmupHighlightIdx = -1;
}

function hideWordXray() {
  wordXrayModal.classList.add('hidden');
}

function showWordXray(rawWord, explicitLevel = null) {
  const kid = currentKidId ? state.kids[currentKidId] : null;
  const lvl = explicitLevel || (kid && activeUnitId ? getUnitActiveLevel(kid, activeUnitId) : kid?.level || 'lv1');
  const voice = activeKidVoice();
  const info = analyzeWordPhonics(rawWord, UNIT_WORD_MAP, lvl);
  if (!info) return;

  if (kid) markWordHeard(state, kid.id, info.word);
  playSfx('tap');
  speakText(info.word, { state, voice, rate: 0.94 });

  let zhOpen = true;
  let activeChunkHint = info.mainHint;

  function draw() {
    const chunksHtml = info.chunks
      .map(
        (c, i) => `<button class="ph-tile type-${c.type}" data-xc="${i}" style="min-width:52px; min-height:54px; font-size:1.38rem; padding:6px 13px;" title="點看這段發音動作">
          ${c.text}
        </button>`
      )
      .join('');

    wordXrayModal.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <div style="display:flex; align-items:baseline; gap:10px;">
          <strong style="font-family:var(--font-en); font-size:1.65rem;">${info.word}</strong>
          ${info.zh && zhOpen ? `<span style="font-size:0.95rem; font-weight:700; color:var(--primary);">${info.zh}</span>` : ''}
        </div>
        <button class="btn btn-secondary btn-sm" id="xray-close" style="min-height:34px; padding:4px 10px;">✕</button>
      </div>
      <div class="chunk-row" style="justify-content:flex-start; margin-bottom:12px;">${chunksHtml}</div>
      <div style="font-size:0.9rem; line-height:1.55; color:var(--ink); background:var(--bg-page); border:1px solid var(--border); padding:10px 13px; border-radius:12px; margin-bottom:12px;">
        ${activeChunkHint}
      </div>
      ${
        info.example
          ? `<div style="font-family:var(--font-en); font-size:0.94rem; font-weight:600; color:var(--ink-secondary); margin-bottom:12px;">例句：${info.example}</div>`
          : ''
      }
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button class="btn btn-primary btn-sm" id="xray-play">🔊 正常 1.0x</button>
        <button class="btn btn-secondary btn-sm" id="xray-slow">0.75x 慢速</button>
        <button class="btn btn-secondary btn-sm" id="xray-xslow">0.5x 超慢</button>
        ${info.example ? `<button class="btn btn-soft btn-sm" id="xray-ex">聽例句</button>` : ''}
        ${
          info.zh
            ? `<button class="btn btn-secondary btn-sm" id="xray-zh">${zhOpen ? '隱藏中文' : '看中文'}</button>`
            : ''
        }
      </div>
    `;

    wordXrayModal.querySelector('#xray-close')?.addEventListener('click', hideWordXray);
    wordXrayModal.querySelector('#xray-play')?.addEventListener('click', () => speakText(info.word, { state, voice, rate: 1.0 }));
    wordXrayModal.querySelector('#xray-slow')?.addEventListener('click', () => speakText(info.word, { state, voice, rate: 0.75 }));
    wordXrayModal.querySelector('#xray-xslow')?.addEventListener('click', () => speakText(info.word, { state, voice, rate: 0.5 }));
    wordXrayModal.querySelector('#xray-ex')?.addEventListener('click', () => speakText(info.example, { state, voice, rate: 0.92 }));
    wordXrayModal.querySelector('#xray-zh')?.addEventListener('click', () => {
      zhOpen = !zhOpen;
      draw();
    });
    wordXrayModal.querySelectorAll('[data-xc]').forEach((b) => {
      b.addEventListener('click', () => {
        const ch = info.chunks[Number(b.dataset.xc)];
        if (ch) {
          playSfx('tap');
          activeChunkHint =
            ch.hint ||
            `「${ch.text}」：跟前後的聲音像溜滑梯一樣連成整個字「${info.word}」一起唸，點下方 0.5x 超慢速聽聽看！`;
          draw();
        }
      });
    });
  }

  wordXrayModal.classList.remove('hidden');
  draw();
}

function renderVoicePickerHtml(kid) {
  const curVoice = kid.voice || 'coral';
  const btns = VOICE_PROFILES.map(
    (vp) => `<button class="seg-tab ${curVoice === vp.id ? 'active' : ''}" data-set-voice="${vp.id}" title="${vp.desc}">
      🔊 ${vp.shortLabel}
    </button>`
  ).join('');
  return `
    <div class="voice-picker-inline">
      <span class="kid-control-label">發音老師</span>
      <div class="segmented-tabs">${btns}</div>
    </div>
  `;
}

function bindVoicePicker(container, kid, onRefresh) {
  container.querySelectorAll('[data-set-voice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextVoice = btn.dataset.setVoice;
      kid.voice = nextVoice;
      state.activeVoice = nextVoice;
      kid.updatedAt = Date.now();
      saveState(state, { changedKidId: kid.id });
      const vp = VOICE_PROFILES.find((v) => v.id === nextVoice) || VOICE_PROFILES[0];
      speakText(vp.sample, { state, voice: nextVoice, rate: 1.0 });
      showToast(`發音老師已切換為：${vp.label}`);
      updateTopBar();
      onRefresh();
    });
  });
}

function resolveUnitActivePack(kid, unit, level) {
  const builtIn = getUnitLevelPack(unit, level);
  const chosenId = getActiveBatchId(kid, unit.id, level);
  if (chosenId !== 'builtin') {
    const batches = getUnitAiBatches(kid, unit.id, level);
    const found = batches.find((b) => b.id === chosenId);
    if (found && Array.isArray(found.words) && found.words.length) {
      return {
        isAi: true,
        batchId: found.id,
        batchLabel: `AI 新詞組 #${found.index}`,
        words: found.words,
        earPairs: found.earPairs || builtIn.earPairs,
        speakItems: found.speakItems || builtIn.speakItems
      };
    }
  }
  return {
    isAi: false,
    batchId: 'builtin',
    batchLabel: '課本標準 12 字',
    words: builtIn.words,
    earPairs: builtIn.earPairs,
    speakItems: builtIn.speakItems
  };
}

function updateTopBar() {
  if (!currentKidId || currentView === 'launcher') {
    topBar.classList.add('hidden');
    document.body.dataset.theme = 'neutral';
    return;
  }

  const kid = state.kids[currentKidId];
  state.activeVoice = kid.voice || 'coral';
  document.body.dataset.theme = kid.theme;
  topBar.classList.remove('hidden');

  const vStats = getKidVaultStats(kid);
  const voiceObj = VOICE_PROFILES.find((v) => v.id === kid.voice) || VOICE_PROFILES[0];
  document.getElementById('header-avatar').textContent = kid.name[0];
  document.getElementById('header-kid-name').textContent = kid.name;
  const voiceEl = document.getElementById('header-kid-voice');
  if (voiceEl) voiceEl.textContent = voiceObj.name;
  document.getElementById('header-vault-stars').textContent = vStats.lifetime;
  document.getElementById('header-stars').textContent = getKidMapStars(kid);

  const unlockBtn = document.getElementById('btn-unlock-ai');
  if (unlockBtn) {
    unlockBtn.classList.toggle('hidden', !!state.openrouter.apiKey);
  }

  const coBtn = document.getElementById('btn-coplay-toggle');
  coBtn.classList.toggle('active', !!state.coPlayTips);
  document.body.classList.toggle('hide-coplay', !state.coPlayTips);

  const backBtn = document.getElementById('btn-back');
  const backLabel = document.getElementById('btn-back-label');
  if (currentView === 'home') {
    backBtn.classList.add('hidden');
  } else {
    backBtn.classList.remove('hidden');
    if (['sound', 'spell', 'speak'].includes(currentView)) {
      const u = getUnitById(activeUnitId);
      backLabel.textContent = `返回 ${u.code}`;
    } else if (currentView === 'libraryRead') {
      backLabel.textContent = '返回故事書櫃';
    } else {
      backLabel.textContent = '返回訓練室';
    }
  }
}

function countClearedLevels(kid) {
  let cleared = 0;
  for (const u of UNITS) {
    const sum = getUnitAllLevelsSummary(kid, u.id);
    if (sum.lv1.total >= 9) cleared += 1;
    if (sum.lv2.total >= 9) cleared += 1;
    if (sum.lv3.total >= 9) cleared += 1;
  }
  return cleared;
}

function renderLauncher() {
  const sean = state.kids.sean;
  const kadrian = state.kids.kadrian;
  const seanVault = getKidVaultStats(sean);
  const kadVault = getKidVaultStats(kadrian);
  const hasKey = !!state.openrouter.apiKey;

  const voiceLabel = (vId) => VOICE_PROFILES.find((v) => v.id === vId)?.name || 'Ava';

  mainView.innerHTML = `
    <div class="launcher-wrap">
      <div class="launcher-header">
        <h1>Everyday English Studio</h1>
        <p>自然發音、單字拼寫、開口跟讀與分級故事閱讀</p>
      </div>

      <div class="profile-cards-grid">
        <button class="profile-select-card sean-card" data-pick="sean">
          <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
            <div class="profile-monogram">S</div>
            <span class="launcher-vault-pill">★ 時光金庫 ${seanVault.lifetime}</span>
          </div>
          <div>
            <h2>Sean</h2>
            <div style="font-size:0.88rem; color:var(--ink-secondary); margin-top:2px;">專屬松林綠學習桌</div>
          </div>
          <div class="profile-select-stats">
            <span>老師：${voiceLabel(sean.voice)}</span>
            <span>點亮階梯：${countClearedLevels(sean)}</span>
            <span>本輪 ${getKidMapStars(sean)} ★</span>
          </div>
        </button>

        <button class="profile-select-card kadrian-card" data-pick="kadrian">
          <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
            <div class="profile-monogram">K</div>
            <span class="launcher-vault-pill">★ 時光金庫 ${kadVault.lifetime}</span>
          </div>
          <div>
            <h2>Kadrian</h2>
            <div style="font-size:0.88rem; color:var(--ink-secondary); margin-top:2px;">專屬星空靛學習桌</div>
          </div>
          <div class="profile-select-stats">
            <span>老師：${voiceLabel(kadrian.voice)}</span>
            <span>點亮階梯：${countClearedLevels(kadrian)}</span>
            <span>本輪 ${getKidMapStars(kadrian)} ★</span>
          </div>
        </button>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; align-items:center;">
        ${
          !hasKey
            ? `<button class="btn btn-soft btn-sm" id="launcher-unlock-vault">🔐 輸入 4 位數家庭密碼啟用雲端 AI（每台 iPad 只需一次）</button>`
            : `<span style="font-size:0.86rem; color:var(--success); font-weight:700;">✓ 雲端 AI、即時發音評分與三款真人語音已就緒</span>`
        }
        <button class="btn btn-secondary btn-sm" id="launcher-settings">設定與學習紀錄</button>
      </div>
    </div>
  `;

  mainView.querySelectorAll('[data-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentKidId = btn.dataset.pick;
      currentView = 'home';
      playSfx('tap');
      renderApp();
      if (isCloudSyncReady(state)) {
        pullCloudSync(state, { force: true }).then((res) => {
          if (res?.changed) {
            refreshWordMap();
            renderApp();
          }
        });
      }
    });
  });

  mainView.querySelector('#launcher-unlock-vault')?.addEventListener('click', openQuickUnlockFlow);
  mainView.querySelector('#launcher-settings')?.addEventListener('click', openSettingsFlow);
}

function renderHome() {
  const kid = state.kids[currentKidId];
  const vStats = getKidVaultStats(kid);
  const stages = Array.from(new Set(UNITS.map((u) => u.stage)));
  const totalLibCount = READINGS.length + (kid.savedAiReadings || []).length;

  let tabContent = '';

  if (homeTab === 'units') {
    tabContent = stages
      .map((stageName) => {
        const stageUnits = UNITS.filter((u) => u.stage === stageName);
        return `
          <section class="stage-section">
            <h3 class="stage-label">${stageName}</h3>
            <div class="units-grid">
              ${stageUnits
                .map((u) => {
                  const sum = getUnitAllLevelsSummary(kid, u.id);
                  const curUnitLvl = getUnitActiveLevel(kid, u.id);
                  const isCurrent = u.id === kid.currentUnitId;
                  return `
                    <button class="unit-card ${isCurrent ? 'current-focus' : ''}" data-open-unit="${u.id}">
                      <div>
                        <div class="unit-card-head">
                          <span class="unit-code ${u.priority ? 'priority' : ''}">${u.code}${u.priority ? '・核心必練' : ''}</span>
                          <span class="unit-star-total ${sum.grandTotal > 0 ? 'lit' : ''}">
                            ${sum.grandTotal} / 45 ★
                          </span>
                        </div>
                        <h3 style="margin-top:10px;">${u.title}</h3>
                        <p>${u.subtitle}</p>
                      </div>
                      <div class="unit-tier-badges">
                        ${['lv1', 'lv2', 'lv3']
                          .map((lvKey, i) => {
                            const lvTot = sum[lvKey].total;
                            const isCleared = lvTot >= 12;
                            const isAct = curUnitLvl === lvKey;
                            return `<div class="tier-mini-pill ${lvTot > 0 ? 'has-score' : ''} ${isCleared ? 'cleared' : ''} ${isAct ? 'current-tier' : ''}">
                              <span>Lv.${i + 1}</span>
                              <strong>${lvTot > 0 ? `${lvTot}/15★` : '0/15'}</strong>
                            </div>`;
                          })
                          .join('')}
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </section>
        `;
      })
      .join('');
  } else {
    // Pillar 2: Standalone Reading Studio Shelf ("分級故事與小百科")
    // Built-in verified readings first; AI stories appear under "✨ AI 收藏" or after built-in stories
    const rawPool = [...READINGS, ...(kid.savedAiReadings || [])];
    const rLevelFilter = kid.readingLevel || 'lv1';
    const filtered = filterReadings({
      allReadings: rawPool,
      levelFilter: rLevelFilter,
      genreFilter: libraryGenreFilter,
      unitFilter: libraryUnitFilter
    });

    const countByLvl = (lv) => rawPool.filter((r) => (r.level || 'lv2') === lv).length;
    const aiCount = (kid.savedAiReadings || []).length;
    const activeLvlForGen = ['lv1', 'lv2', 'lv3'].includes(rLevelFilter) ? rLevelFilter : 'lv1';
    const activeGenLabel = LEVEL_BADGES[activeLvlForGen] || 'Lv.1 入門';

    tabContent = `
      <div class="reading-shelf-controls card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <strong style="font-size:0.95rem;">1. 選擇閱讀難度階梯（篇目嚴格依程度分級）</strong>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-shelf-ai-gen" ${isGeneratingShelfStory ? 'disabled' : ''}>
            ${isGeneratingShelfStory ? '✨ AI 正在寫新故事並預錄語音...' : `✨ 用 AI 新寫一篇（${activeGenLabel}）`}
          </button>
        </div>

        <div class="segmented-tabs" style="flex-wrap:wrap; justify-content:flex-start;">
          <button class="seg-tab ${rLevelFilter === 'lv1' ? 'active' : ''}" data-r-lvl="lv1">🌱 Lv.1 入門繪本（${countByLvl('lv1')}）</button>
          <button class="seg-tab ${rLevelFilter === 'lv2' ? 'active' : ''}" data-r-lvl="lv2">🌿 Lv.2 日常故事（${countByLvl('lv2')}）</button>
          <button class="seg-tab ${rLevelFilter === 'lv3' ? 'active' : ''}" data-r-lvl="lv3">🌳 Lv.3 知識百科（${countByLvl('lv3')}）</button>
          <button class="seg-tab ${rLevelFilter === 'all' ? 'active' : ''}" data-r-lvl="all">全部程度（${rawPool.length}）</button>
          ${aiCount ? `<button class="seg-tab ${rLevelFilter === 'ai' ? 'active' : ''}" data-r-lvl="ai">✨ AI 收藏（${aiCount}）</button>` : ''}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-top:6px; border-top:1px solid var(--border);">
          <div class="filter-row" style="margin:0;">
            <button class="btn ${libraryGenreFilter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-genre="all">全部主題</button>
            ${READING_GENRES.map(
              (g) => `<button class="btn ${libraryGenreFilter === g.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-genre="${g.id}">${g.label}</button>`
            ).join('')}
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:0.82rem; font-weight:700; color:var(--ink-muted);">搭配發音課：</span>
            <select id="sel-lib-unit" class="form-select" style="width:auto; min-width:170px; padding:6px 10px; font-size:0.85rem;">
              <option value="all" ${libraryUnitFilter === 'all' ? 'selected' : ''}>全部單元主題</option>
              ${UNITS.map(
                (u) => `<option value="${u.id}" ${libraryUnitFilter === u.id ? 'selected' : ''}>${u.code}｜${u.title.slice(0, 11)}</option>`
              ).join('')}
            </select>
          </div>
        </div>
      </div>

      ${
        filtered.length === 0
          ? `<div class="card practice-card" style="padding:36px 24px;">
               <div style="font-size:1.05rem; font-weight:700;">此篩選條件目前還沒有故事</div>
               <p style="margin:0; color:var(--ink-secondary); font-size:0.92rem;">點上方「✨ 用 AI 新寫一篇」，立刻為這個分類創作專屬故事！</p>
             </div>`
          : `<div class="library-grid">
               ${filtered
                 .map((r) => {
                   const sc = kid.readingScores?.[r.id] || 0;
                   const u = getUnitById(r.unitId);
                   const gLabel = getGenreLabel(r.genreId || 'daily');
                   const rLvl = r.level || 'lv2';
                   const lvlBadge = LEVEL_BADGES[rLvl] || 'Lv.2 基礎';
                   const firstLine = r.lines?.[0]?.en || '';
                   return `
                     <button class="library-card" data-open-reading="${r.id}">
                       <div>
                         <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                           <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
                             <span class="reading-tag level-pill-${rLvl}">${lvlBadge}</span>
                             <span class="reading-tag ${r.genreId && r.genreId !== 'daily' ? 'fact' : ''}">${gLabel}</span>
                           </div>
                           <span style="font-size:0.78rem; color:var(--ink-muted); font-weight:700;">${u.code}</span>
                         </div>
                         <div style="font-size:1.08rem; font-weight:800; color:var(--ink);">${r.titleZh}</div>
                         <div style="font-family:var(--font-en); font-size:0.9rem; font-weight:600; color:var(--primary); margin-top:2px;">${r.titleEn}</div>
                         <div style="font-family:var(--font-en); font-size:0.84rem; color:var(--ink-muted); margin-top:8px;">“${firstLine}”</div>
                       </div>
                       <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--border);">
                         <span>${sc > 0 ? renderStarsHtml(sc, 'sm') : '<span style="font-size:0.8rem; color:var(--ink-muted);">尚未測驗</span>'}</span>
                         <span style="font-size:0.86rem; font-weight:800; color:var(--primary);">開始閱讀 →</span>
                       </div>
                     </button>
                   `;
                 })
                 .join('')}
             </div>`
      }
    `;
  }

  mainView.innerHTML = `
    <div class="home-hero-banner">
      <div style="flex:1 1 340px;">
        <h1>${kid.name} 的英語訓練室</h1>
        <p>${
          homeTab === 'units'
            ? '選一課進入練習，可自由切換 Lv.1～Lv.3 單字難度或用 AI 換新單字。'
            : `共收錄 ${totalLibCount} 篇分級故事與科學小百科，也可隨時用 AI 寫新故事。`
        }</p>
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:8px; flex-shrink:0;">
        <button class="btn btn-vault-home btn-sm" id="btn-home-vault">
          ★ 打開時光金庫存摺（${vStats.lifetime} ★）
        </button>
        ${renderVoicePickerHtml(kid)}
      </div>
    </div>

    <div class="pillar-switcher">
      <button class="pillar-tab ${homeTab === 'units' ? 'active' : ''}" data-home-tab="units">
        <span class="pillar-icon">🎯</span>
        <div>
          <strong>自然發音與單字課（12 單元）</strong>
          <small>三階共 432 個單字 ＋ AI 無限擴充新詞</small>
        </div>
      </button>
      <button class="pillar-tab ${homeTab === 'library' ? 'active' : ''}" data-home-tab="library">
        <span class="pillar-icon">📖</span>
        <div>
          <strong>分級故事與小百科（${totalLibCount} 篇）</strong>
          <small>獨立閱讀訓練・Lv.1 入門到 Lv.3 科普</small>
        </div>
      </button>
    </div>

    ${tabContent}
  `;

  bindVoicePicker(mainView, kid, () => renderHome());
  mainView.querySelector('#btn-home-vault')?.addEventListener('click', openKidVaultFlow);

  mainView.querySelectorAll('[data-home-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeTab = btn.dataset.homeTab;
      playSfx('tap');
      renderHome();
    });
  });

  mainView.querySelectorAll('[data-open-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeUnitId = btn.dataset.openUnit;
      kid.currentUnitId = activeUnitId;
      saveState(state);
      currentView = 'unit';
      playSfx('tap');
      renderApp();
    });
  });

  mainView.querySelectorAll('[data-r-lvl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      kid.readingLevel = btn.dataset.rLvl;
      saveState(state);
      playSfx('tap');
      renderHome();
    });
  });

  mainView.querySelectorAll('[data-lib-genre]').forEach((btn) => {
    btn.addEventListener('click', () => {
      libraryGenreFilter = btn.dataset.libGenre;
      playSfx('tap');
      renderHome();
    });
  });

  mainView.querySelector('#sel-lib-unit')?.addEventListener('change', (e) => {
    libraryUnitFilter = e.target.value || 'all';
    playSfx('tap');
    renderHome();
  });

  mainView.querySelector('#btn-shelf-ai-gen')?.addEventListener('click', async () => {
    if (isGeneratingShelfStory) return;
    if (!state.openrouter.apiKey) {
      openQuickUnlockFlow();
      return;
    }
    const targetLvl = ['lv1', 'lv2', 'lv3'].includes(kid.readingLevel) ? kid.readingLevel : 'lv1';
    const targetGenre = libraryGenreFilter !== 'all' ? libraryGenreFilter : 'animals';
    const targetUnit = getUnitById(libraryUnitFilter !== 'all' ? libraryUnitFilter : kid.currentUnitId || 'u01-ae');
    isGeneratingShelfStory = true;
    renderHome();
    try {
      const passage = await generateFreshReading({
        state,
        unit: targetUnit,
        genreId: targetGenre,
        level: targetLvl
      });
      await prebakeAudioBatch(
        passage.lines.map((l) => l.en),
        { state, voice: kid.voice || 'coral', timeoutMs: 8000 }
      );
      saveAiReading(state, kid.id, passage);
      isGeneratingShelfStory = false;
      activeReadingId = passage.id;
      currentView = 'libraryRead';
      playSfx('ok');
      showToast(`已生成全新故事：${passage.titleZh}`);
      renderApp();
    } catch (err) {
      isGeneratingShelfStory = false;
      showToast(err.message);
      renderHome();
    }
  });

  mainView.querySelectorAll('[data-open-reading]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeReadingId = btn.dataset.openReading;
      currentView = 'libraryRead';
      playSfx('tap');
      renderApp();
    });
  });
}

function renderUnitHub() {
  const kid = state.kids[currentKidId];
  const unit = getUnitById(activeUnitId || kid.currentUnitId);
  activeUnitId = unit.id;

  const level = getUnitActiveLevel(kid, unit.id);
  const allSummary = getUnitAllLevelsSummary(kid, unit.id);
  const sc = getUnitLevelScores(kid, unit.id, level);
  const levelTotal = sc.sound + sc.spell + sc.speak;
  const lvlObj = DIFFICULTY_LEVELS.find((l) => l.id === level) || DIFFICULTY_LEVELS[0];

  const activePack = resolveUnitActivePack(kid, unit, level);
  const aiBatches = getUnitAiBatches(kid, unit.id, level);
  const voice = kid.voice || 'coral';

  // 1. Level Ladder Cards inside Unit
  const levelCardsHtml = DIFFICULTY_LEVELS.map((lv) => {
    const isCur = lv.id === level;
    const sumLv = allSummary[lv.id]?.total || 0;
    return `
      <button class="unit-lvl-card ${isCur ? 'active' : ''}" data-unit-lvl="${lv.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
          <strong>${lv.label}</strong>
          <span class="unit-lvl-stars ${sumLv > 0 ? 'lit' : ''}">${sumLv} / 15 ★</span>
        </div>
        <small>${lv.desc}</small>
      </button>
    `;
  }).join('');

  // 2. Kid-Friendly Self-Coaching Mouth/Action Cards
  const kidTipsHtml = (unit.kidTips || [])
    .map(
      (tip) => `
      <div class="kid-coach-card">
        <div class="kid-coach-head">
          <span class="kid-coach-icon">${tip.icon || '💡'}</span>
          <strong>${tip.title}</strong>
        </div>
        <p>${tip.desc}</p>
        ${
          Array.isArray(tip.demoWords) && tip.demoWords.length
            ? `<div class="kid-coach-demos">
                 ${tip.demoWords
                   .map((dw) => `<button class="demo-sound-chip" data-demo-word="${dw}">🔊 聽 ${dw}</button>`)
                   .join('')}
               </div>`
            : ''
        }
      </div>
    `
    )
    .join('');

  // 3. Batch Switcher Tabs ([課本標準 12 字] + [AI 新詞組 #1, #2...])
  const batchTabsHtml = `
    <div class="batch-tabs-row">
      <button class="batch-tab ${!activePack.isAi ? 'active' : ''}" data-pick-batch="builtin">
        📘 課本標準 12 字
      </button>
      ${aiBatches
        .map(
          (b) => `<button class="batch-tab ${activePack.batchId === b.id ? 'active' : ''}" data-pick-batch="${b.id}">
            ✨ AI 新詞組 #${b.index}
          </button>`
        )
        .join('')}
    </div>
  `;

  // 4. Enlarged 12-Word Tactile Wall
  const wordCardsHtml = activePack.words
    .map((wItem, idx) => {
      const wKey = wItem.word.toLowerCase();
      const isHeard = !!kid.heardWords?.[wKey];
      const isTricky = (kid.trickyWords?.[wKey] || 0) > 0;
      const isWarmupActive = isWarmupPlaying && warmupHighlightIdx === idx;
      return `
        <button class="word-wall-card ${isWarmupActive ? 'warmup-active' : ''} ${isTricky ? 'is-tricky' : ''}" data-wall-word="${wItem.word}">
          <div class="word-wall-top">
            <span class="word-wall-num">${String(idx + 1).padStart(2, '0')}</span>
            <span class="word-wall-badges">
              ${isTricky ? `<span class="ww-badge tricky">★ 多聽一次</span>` : ''}
              ${isHeard ? `<span class="ww-badge heard" title="已聽過發音">✓</span>` : `<span class="ww-speaker">🔊</span>`}
            </span>
          </div>
          <div class="word-wall-en">${renderColoredWordHtml(wItem)}</div>
          <div class="word-wall-zh">${wItem.zh}</div>
        </button>
      `;
    })
    .join('');

  mainView.innerHTML = `
    <div class="unit-hero-card">
      <div class="unit-hero-top">
        <div style="flex:1; min-width:260px;">
          <span class="unit-code ${unit.priority ? 'priority' : ''}">${unit.code}・${unit.stage}</span>
          <h1>${unit.title}</h1>
          <div class="unit-kid-intro">${unit.kidIntro || unit.subtitle}</div>
        </div>
        <div class="unit-score-badge-box">
          <div style="font-size:0.78rem; color:var(--ink-secondary); font-weight:700;">目前 ${lvlObj.short} 得分</div>
          <div style="font-size:1.95rem; font-weight:800; color:var(--star-gold); line-height:1.1;">
            ${levelTotal} <span style="font-size:0.95rem; color:var(--ink-muted);">/ 15 ★</span>
          </div>
          <div style="margin-top:6px;">${renderVoicePickerHtml(kid)}</div>
        </div>
      </div>

      <div class="unit-lvl-section">
        <div class="section-mini-title">STEP A｜先選擇本課挑戰難度（三個階梯各有全新 12 個單字與獨立星星！）</div>
        <div class="unit-lvl-grid">${levelCardsHtml}</div>
      </div>
    </div>

    <section class="coach-section card">
      <div class="coach-section-head">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <span class="step-eyebrow-pill">STEP B｜發音動作小撇步</span>
          <strong style="font-size:1.05rem;">先照著試試嘴巴跟舌頭怎麼擺！</strong>
        </div>
        ${
          Array.isArray(unit.compareWords) && unit.compareWords.length >= 2
            ? `<button class="btn btn-soft btn-sm" id="btn-play-compare">
                 🔊 連續聽差別（${unit.compareWords.slice(0, 3).join(' ↔ ')}）
               </button>`
            : ''
        }
      </div>
      <div class="kid-coach-grid">${kidTipsHtml}</div>
    </section>

    <section class="word-wall-section card">
      <div class="word-wall-header">
        <div>
          <span class="step-eyebrow-pill">STEP C｜${lvlObj.short}・本批 12 個目標單字（點字卡秒聽發音＆看拆解）</span>
          <h2 style="margin:4px 0 0; font-size:1.16rem;">先把這 12 個字點開聽熟，或按 AI 換新一批 12 個單字！</h2>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button class="btn ${isWarmupPlaying ? 'btn-primary' : 'btn-secondary'} btn-sm" id="btn-warmup-12">
            ${
              isWarmupPlaying
                ? `⏹ 停止帶唸（${warmupHighlightIdx + 1}/${activePack.words.length}）`
                : '▶ 帶我唸一輪（12 字暖身）'
            }
          </button>
          <button class="btn btn-ai-accent btn-sm" id="btn-ai-batch-12" ${isGeneratingUnitBatch ? 'disabled' : ''}>
            ${
              isGeneratingUnitBatch
                ? unitBatchStatusText || '✨ AI 正在挑選 12 個新單字...'
                : `✨ AI 換一批 12 新單字（${lvlObj.short}）`
            }
          </button>
        </div>
      </div>

      ${batchTabsHtml}

      <div class="word-wall-grid">${wordCardsHtml}</div>
    </section>

    <section class="unit-steps-section">
      <div class="unit-steps-heading">
        <div>
          <span class="step-eyebrow-pill">STEP D｜帶著「${activePack.batchLabel}」開始三步闖關</span>
          <h2 style="margin:4px 0 0; font-size:1.16rem;">準備好了嗎？依序完成拼讀、拼寫與開口挑戰！</h2>
        </div>
      </div>

      <div class="skills-grid-three">
        <button class="skill-launch-card" data-start-skill="sound">
          <div>
            <div class="skill-card-top">
              <span class="skill-icon-badge">🎧</span>
              <span class="skill-step-num">STEP 01｜聽與拼讀</span>
            </div>
            <h3>發音積木與聽力辨音</h3>
            <p>把「${activePack.batchLabel}」拆成彩色音素積木拼起來，並用耳朵分辨易混音。</p>
          </div>
          <div class="skill-card-footer">
            ${renderStarsHtml(sc.sound, 'md')}
            <span class="skill-go-label">${sc.sound ? '再練存星星 →' : '開始闖關 →'}</span>
          </div>
        </button>

        <button class="skill-launch-card" data-start-skill="spell">
          <div>
            <div class="skill-card-top">
              <span class="skill-icon-badge">⌨️</span>
              <span class="skill-step-num">STEP 02｜聽音拼字</span>
            </div>
            <h3>單字拼寫</h3>
            <p>聽真人發音與 ${lvlObj.short} 例句，親手把這批單字正確拼出來。</p>
          </div>
          <div class="skill-card-footer">
            ${renderStarsHtml(sc.spell, 'md')}
            <span class="skill-go-label">${sc.spell ? '再練存星星 →' : '開始闖關 →'}</span>
          </div>
        </button>

        <button class="skill-launch-card" data-start-skill="speak">
          <div>
            <div class="skill-card-top">
              <span class="skill-icon-badge">🎙️</span>
              <span class="skill-step-num">STEP 03｜開口挑戰</span>
            </div>
            <h3>開口跟讀測驗</h3>
            <p>自然清楚唸出單字與實用短句，即時檢查母音與尾音發音，挑戰 5 顆星！</p>
          </div>
          <div class="skill-card-footer">
            ${renderStarsHtml(sc.speak, 'md')}
            <span class="skill-go-label">${sc.speak ? '再練存星星 →' : '開始闖關 →'}</span>
          </div>
        </button>
      </div>

      <div class="parent-tip-strip" style="margin-top:8px;"><strong>家長陪練小點子</strong><span>${unit.parentTip}</span></div>
    </section>
  `;

  bindVoicePicker(mainView, kid, () => renderUnitHub());

  // Bind Level Switcher
  mainView.querySelectorAll('[data-unit-lvl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLvl = btn.dataset.unitLvl;
      if (nextLvl === level) return;
      stopWarmupLoop();
      stopSpeaking();
      setUnitActiveLevel(state, kid.id, unit.id, nextLvl);
      playSfx('tap');
      const nextObj = DIFFICULTY_LEVELS.find((l) => l.id === nextLvl);
      showToast(`已切換至 ${nextObj?.label}：12 個單字與三步測驗已同步更新！`);
      renderUnitHub();
    });
  });

  // Bind Compare Pair Demo Button
  mainView.querySelector('#btn-play-compare')?.addEventListener('click', async () => {
    stopWarmupLoop();
    stopSpeaking();
    const myRun = ++warmupRunId;
    for (const cw of unit.compareWords.slice(0, 4)) {
      if (myRun !== warmupRunId || currentView !== 'unit') break;
      await speakText(cw, { state, voice, rate: 0.92 });
      await new Promise((r) => setTimeout(r, 480));
    }
  });

  // Bind Kid Tip Demo Words
  mainView.querySelectorAll('[data-demo-word]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopWarmupLoop();
      speakText(btn.dataset.demoWord, { state, voice, rate: 0.9 });
    });
  });

  // Bind Batch Tabs
  mainView.querySelectorAll('[data-pick-batch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopWarmupLoop();
      stopSpeaking();
      setActiveBatchId(state, kid.id, unit.id, level, btn.dataset.pickBatch);
      playSfx('tap');
      renderUnitHub();
    });
  });

  // Bind 12-Word Follow-Along Warmup Player (in-place highlight — zero DOM flicker!)
  const syncWarmupDom = () => {
    const btn = mainView.querySelector('#btn-warmup-12');
    if (btn) {
      btn.classList.toggle('btn-primary', isWarmupPlaying);
      btn.classList.toggle('btn-secondary', !isWarmupPlaying);
      btn.textContent = isWarmupPlaying
        ? `⏹ 停止帶唸（${warmupHighlightIdx + 1}/${activePack.words.length}）`
        : '▶ 帶我唸一輪（12 字暖身）';
    }
    mainView.querySelectorAll('.word-wall-card').forEach((card, i) => {
      const isAct = isWarmupPlaying && warmupHighlightIdx === i;
      card.classList.toggle('warmup-active', isAct);
      if (isAct) {
        const sp = card.querySelector('.ww-speaker');
        if (sp) {
          sp.replaceWith(
            Object.assign(document.createElement('span'), {
              className: 'ww-badge heard',
              textContent: '✓'
            })
          );
        }
      }
    });
  };

  mainView.querySelector('#btn-warmup-12')?.addEventListener('click', async () => {
    if (isWarmupPlaying) {
      stopWarmupLoop();
      stopSpeaking();
      syncWarmupDom();
      return;
    }
    primeAudioForSequence();
    hideWordXray();
    stopSpeaking();
    const myRun = ++warmupRunId;
    isWarmupPlaying = true;
    for (let i = 0; i < activePack.words.length; i++) {
      if (myRun !== warmupRunId || currentView !== 'unit') break;
      warmupHighlightIdx = i;
      const wObj = activePack.words[i];
      markWordHeard(state, kid.id, wObj.word);
      syncWarmupDom();
      await speakText(wObj.word, { state, voice: kid.voice || 'coral', rate: 0.92 });
      if (myRun !== warmupRunId || currentView !== 'unit') break;
      await new Promise((r) => setTimeout(r, 1200));
    }
    if (myRun === warmupRunId) {
      stopWarmupLoop();
      if (currentView === 'unit') {
        playSfx('ok');
        showToast('太棒了！已完成 12 個單字跟讀暖身，去下面闖關吧！');
        syncWarmupDom();
      }
    }
  });

  // Bind Header AI 12-Word Batch Generator
  mainView.querySelector('#btn-ai-batch-12')?.addEventListener('click', async () => {
    if (isGeneratingUnitBatch) return;
    if (!state.openrouter.apiKey) {
      openQuickUnlockFlow();
      return;
    }
    stopWarmupLoop();
    stopSpeaking();
    isGeneratingUnitBatch = true;
    unitBatchStatusText = `✨ 正在挑選 ${lvlObj.short} 全新 12 單字...`;
    renderUnitHub();

    try {
      const builtIn36 = getAllUnitBuiltInWords(unit);
      const excludeWords = getAllSeenWordsForUnit(kid, unit, builtIn36);
      const generated = await generateUnitWordBatch({
        state,
        unit,
        level,
        excludeWords
      });

      unitBatchStatusText = '🔊 正在預錄 12 個新單字真人語音...';
      renderUnitHub();

      const textsToBake = [];
      generated.words.forEach((w) => {
        textsToBake.push(w.word);
        if (w.example) textsToBake.push(w.example);
      });
      (generated.speakItems || []).forEach((s) => {
        if (s.text) textsToBake.push(s.text);
      });
      await prebakeAudioBatch(textsToBake, { state, voice, timeoutMs: 8500 });

      const savedBatch = saveUnitAiBatch(state, kid.id, unit.id, level, generated);
      refreshWordMap();
      isGeneratingUnitBatch = false;
      unitBatchStatusText = '';
      playSfx('ok');
      showToast(`已生成「AI 新詞組 #${savedBatch.index}」（共 ${savedBatch.words.length} 個新單字），可直接點聽或闖關！`);
      renderUnitHub();
    } catch (err) {
      isGeneratingUnitBatch = false;
      unitBatchStatusText = '';
      showToast(err.message || 'AI 生成失敗，請再試一次');
      renderUnitHub();
    }
  });

  // Bind 12 Word Wall Cards
  mainView.querySelectorAll('[data-wall-word]').forEach((cardBtn) => {
    cardBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopWarmupLoop();
      const w = cardBtn.dataset.wallWord;
      showWordXray(w, level);
      // Re-render card checkmark subtly without closing X-Ray modal
      cardBtn.querySelector('.ww-speaker')?.replaceWith(
        Object.assign(document.createElement('span'), {
          className: 'ww-badge heard',
          textContent: '✓'
        })
      );
    });
  });

  // Bind 3 Step Launch Cards
  mainView.querySelectorAll('[data-start-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopWarmupLoop();
      currentView = btn.dataset.startSkill;
      playSfx('tap');
      renderApp();
    });
  });
}

function openQuickUnlockFlow() {
  activeModalClose = () => modalBackdrop.classList.add('hidden');
  openPinGate({
    state,
    modalBackdrop,
    modalDialog,
    title: '啟用雲端 AI 與即時發音評分',
    subtitle: '輸入 4 位數家庭密碼（此 iPad 解鎖一次即永久保存）',
    onToast: showToast,
    onUnlocked: () => {
      activeModalClose = null;
      modalBackdrop.classList.add('hidden');
      renderApp();
    }
  });
}

function openKidVaultFlow() {
  if (!currentKidId) return;
  activeModalClose = () => modalBackdrop.classList.add('hidden');
  openStarVaultModal({
    state,
    kid: state.kids[currentKidId],
    modalBackdrop,
    modalDialog,
    onStateUpdated: () => updateTopBar(),
    onToast: showToast
  });
}

function openSettingsFlow() {
  activeModalClose = () => modalBackdrop.classList.add('hidden');
  openPinGate({
    state,
    modalBackdrop,
    modalDialog,
    onToast: showToast,
    onUnlocked: () => {
      activeModalClose = openSettingsModal({
        state,
        activeKidId: currentKidId,
        modalBackdrop,
        modalDialog,
        onStateUpdated: () => {
          activeModalClose = null;
          refreshWordMap();
          renderApp();
        },
        onToast: showToast
      });
    }
  });
}

function renderApp() {
  if (typeof currentViewCleanup === 'function') {
    try {
      currentViewCleanup();
    } catch {}
    currentViewCleanup = null;
  }
  stopWarmupLoop();
  stopAllAudioAndMic();
  hideWordXray();
  updateTopBar();
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (!currentKidId || currentView === 'launcher') {
    renderLauncher();
    return;
  }

  const kid = state.kids[currentKidId];
  state.activeVoice = kid.voice || 'coral';
  const unit = getUnitById(activeUnitId || kid.currentUnitId);
  const unitLvl = getUnitActiveLevel(kid, unit.id);
  const activePack = resolveUnitActivePack(kid, unit, unitLvl);

  if (currentView === 'home') {
    renderHome();
  } else if (currentView === 'unit') {
    renderUnitHub();
  } else if (currentView === 'sound') {
    currentViewCleanup = renderSoundEar(mainView, {
      state,
      kid,
      unit,
      level: unitLvl,
      activePack,
      renderStarsHtml,
      onFinishUnitSkill: updateTopBar,
      onNextSkill: (next) => {
        currentView = next;
        renderApp();
      }
    });
  } else if (currentView === 'spell') {
    currentViewCleanup = renderWordSpelling(mainView, {
      state,
      kid,
      unit,
      level: unitLvl,
      activePack,
      renderStarsHtml,
      onFinishUnitSkill: updateTopBar,
      onNextSkill: (next) => {
        currentView = next;
        renderApp();
      }
    });
  } else if (currentView === 'speak') {
    currentViewCleanup = renderSpeakScore(mainView, {
      state,
      kid,
      unit,
      level: unitLvl,
      activePack,
      renderStarsHtml,
      onWordTap: (w) => showWordXray(w, unitLvl),
      onFinishUnitSkill: updateTopBar,
      onNextSkill: (next) => {
        currentView = next;
        renderApp();
      },
      onUpgradeLevel: (nextLvl) => {
        setUnitActiveLevel(state, kid.id, unit.id, nextLvl);
        currentView = 'unit';
        const lvObj = DIFFICULTY_LEVELS.find((l) => l.id === nextLvl);
        showToast(`🎉 已為你解鎖切換到 ${lvObj?.label}！來看看全新的 12 個單字吧！`);
        renderApp();
      },
      onToast: showToast
    });
  } else if (currentView === 'libraryRead') {
    const saved = (kid.savedAiReadings || []).find((x) => x.id === activeReadingId);
    const reading = saved || getReadingById(activeReadingId);
    currentViewCleanup = renderDailyReading(mainView, {
      state,
      kid,
      initialReading: reading,
      initialLevel: reading?.level || kid.readingLevel || 'lv1',
      initialGenre: reading?.genreId || libraryGenreFilter,
      unitFilter: libraryUnitFilter,
      renderStarsHtml,
      onWordTap: (w) => showWordXray(w, reading?.level || 'lv1'),
      onFinishReading: updateTopBar,
      onVoiceChanged: updateTopBar,
      onBackToShelf: () => {
        homeTab = 'library';
        currentView = 'home';
        renderApp();
      },
      onToast: showToast
    });
  }
}

// Global Navigation Listeners
document.getElementById('btn-back').addEventListener('click', () => {
  playSfx('tap');
  if (['sound', 'spell', 'speak'].includes(currentView)) {
    currentView = 'unit';
  } else if (currentView === 'libraryRead') {
    homeTab = 'library';
    currentView = 'home';
  } else {
    currentView = 'home';
  }
  renderApp();
});

document.getElementById('btn-switch-kid').addEventListener('click', () => {
  playSfx('tap');
  currentView = 'launcher';
  renderApp();
  if (isCloudSyncReady(state)) {
    pullCloudSync(state, { force: true }).then((res) => {
      if (res?.changed) {
        refreshWordMap();
        renderApp();
      }
    });
  }
});

document.getElementById('btn-vault-chip')?.addEventListener('click', openKidVaultFlow);
document.getElementById('btn-unlock-ai')?.addEventListener('click', openQuickUnlockFlow);

document.getElementById('btn-coplay-toggle').addEventListener('click', () => {
  state.coPlayTips = !state.coPlayTips;
  saveState(state);
  playSfx('tap');
  document.getElementById('btn-coplay-toggle').classList.toggle('active', !!state.coPlayTips);
  document.body.classList.toggle('hide-coplay', !state.coPlayTips);
  showToast(state.coPlayTips ? '已顯示家長陪練提示' : '已隱藏家長陪練提示');
});

document.getElementById('btn-settings').addEventListener('click', openSettingsFlow);

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) {
    if (typeof activeModalClose === 'function') {
      const fn = activeModalClose;
      activeModalClose = null;
      fn();
    } else {
      modalBackdrop.classList.add('hidden');
    }
  }
});

document.addEventListener('click', (e) => {
  if (!wordXrayModal.classList.contains('hidden') && !wordXrayModal.contains(e.target)) {
    hideWordXray();
  }
});

// Cloud Sync wiring: auto-push per kid on mutations + auto-pull on start/resume
setStateMutationListener(({ changedKidId }) => {
  if (!isCloudSyncReady(state)) return;
  if (changedKidId) {
    schedulePushKid(state, changedKidId);
  } else {
    pushAllKidsToCloud(state).catch(() => {});
  }
});

subscribeSyncStatus((s) => {
  const badge = document.getElementById('header-sync-badge');
  if (!badge) return;
  if (!isCloudSyncReady(state) || s.status === 'off') {
    badge.classList.add('hidden');
    return;
  }
  badge.classList.remove('hidden');
  badge.classList.toggle('is-syncing', s.status === 'syncing');
  badge.classList.toggle('is-error', s.status === 'error');
  badge.textContent =
    s.status === 'syncing'
      ? '☁️ 同步中'
      : s.status === 'error'
      ? '☁️ 離線暫存'
      : '☁️ 已同步';
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && isCloudSyncReady(state)) {
    pullCloudSync(state).then((res) => {
      if (res?.changed) {
        refreshWordMap();
        if (['launcher', 'home', 'unit'].includes(currentView)) {
          renderApp();
        } else {
          updateTopBar();
        }
      }
    });
  }
});

if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  navigator.serviceWorker
    .register('./sw.js')
    .then((reg) => {
      reg.update().catch(() => {});
    })
    .catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    try {
      if (!sessionStorage.getItem('ees_sw_reloaded_v501')) {
        sessionStorage.setItem('ees_sw_reloaded_v501', '1');
        window.location.reload();
      }
    } catch {}
  });
}

// Initial render + async triple-store recovery + cloud sync pull
renderApp();
hydratePersistentState(state).then((recovered) => {
  if (recovered) {
    refreshWordMap();
    renderApp();
  }
  if (isCloudSyncReady(state)) {
    pullCloudSync(state, { force: true }).then((res) => {
      if (res?.changed) {
        refreshWordMap();
        renderApp();
      }
    });
  }
});
