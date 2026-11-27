// =========================================================
// Everyday English Studio V3 — Main Application Controller
// - 3-Tier Difficulty Switcher (Lv.1 Entry Default / Lv.2 / Lv.3)
// - 3-Voice Human Teacher Picker (Coral / Sage / Ash) per Kid
// - Star Time Vault Passbook & One-Time PIN Vault Unlock
// =========================================================

import {
  getKidMapStars,
  getKidVaultStats,
  getUnitScores,
  hydratePersistentState,
  loadState,
  saveState,
  VOICE_PROFILES
} from './storage.js';
import { analyzeWordPhonics } from './curriculum/phonics.js';
import { buildUnitWordMap, DIFFICULTY_LEVELS, getUnitById, UNITS } from './curriculum/units.js';
import { getGenreLabel, getReadingById, LEVEL_BADGES, READING_GENRES, READINGS } from './curriculum/readings.js';
import { playSfx, speakText, stopSpeaking } from './audio.js';
import { renderSoundEar } from './modes/soundEar.js';
import { renderWordSpelling } from './modes/wordSpelling.js';
import { renderSpeakScore } from './modes/speakScore.js';
import { renderDailyReading } from './modes/dailyReading.js';
import { openPinGate, openSettingsModal, openStarVaultModal } from './parentPanel.js';

const UNIT_WORD_MAP = buildUnitWordMap();
const state = loadState();

let currentKidId = state.deviceDefaultKid || null;
let homeTab = 'units';
let libraryFilter = 'all';
let currentView = currentKidId ? 'home' : 'launcher';
let activeUnitId = null;
let activeReadingId = null;

// DOM refs
const topBar = document.getElementById('top-bar');
const mainView = document.getElementById('main-view');
const wordXrayModal = document.getElementById('word-xray-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalDialog = document.getElementById('modal-dialog');
const toastContainer = document.getElementById('toast-container');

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

function activeKidLevel() {
  if (!currentKidId) return 'lv1';
  return state.kids[currentKidId]?.level || 'lv1';
}

function hideWordXray() {
  wordXrayModal.classList.add('hidden');
}

function showWordXray(rawWord) {
  const lvl = activeKidLevel();
  const voice = activeKidVoice();
  const info = analyzeWordPhonics(rawWord, UNIT_WORD_MAP, lvl);
  if (!info) return;

  playSfx('tap');
  speakText(info.word, { state, voice, rate: 0.94 });

  let zhOpen = false;
  let activeChunkHint = info.mainHint;

  function draw() {
    const chunksHtml = info.chunks
      .map(
        (c, i) => `<button class="ph-tile type-${c.type}" data-xc="${i}" style="min-width:50px; min-height:52px; font-size:1.35rem; padding:6px 12px;" title="點看這段拼音規則">
          ${c.text}
        </button>`
      )
      .join('');

    wordXrayModal.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <strong style="font-family:var(--font-en); font-size:1.55rem;">${info.word}</strong>
        <button class="btn btn-secondary btn-sm" id="xray-close" style="min-height:34px; padding:4px 10px;">✕</button>
      </div>
      <div class="chunk-row" style="justify-content:flex-start; margin-bottom:12px;">${chunksHtml}</div>
      <div style="font-size:0.88rem; color:var(--ink-secondary); background:var(--bg-page); padding:10px 12px; border-radius:10px; margin-bottom:12px;">
        ${activeChunkHint}
      </div>
      ${
        info.example
          ? `<div style="font-family:var(--font-en); font-size:0.9rem; color:var(--ink-secondary); margin-bottom:12px;">短句：${info.example}</div>`
          : ''
      }
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button class="btn btn-primary btn-sm" id="xray-play">正常 1.0x</button>
        <button class="btn btn-secondary btn-sm" id="xray-slow">0.75x 慢速</button>
        <button class="btn btn-secondary btn-sm" id="xray-xslow">0.5x 超慢</button>
        ${info.example ? `<button class="btn btn-secondary btn-sm" id="xray-ex">聽短句</button>` : ''}
        ${
          info.zh
            ? `<button class="btn btn-soft btn-sm" id="xray-zh">${zhOpen ? `中文：${info.zh}` : '看中文'}</button>`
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
          activeChunkHint = ch.hint || `「${ch.text}」：和前後音素連成整個單字「${info.word}」一起唸，點下方 0.5x 聽完整慢速發音。`;
          draw();
        }
      });
    });
  }

  wordXrayModal.classList.remove('hidden');
  draw();
}

function renderKidControlStrip(kid) {
  const curLevel = kid.level || 'lv1';
  const curVoice = kid.voice || 'coral';

  const levelBtns = DIFFICULTY_LEVELS.map(
    (lv) => `<button class="seg-tab ${curLevel === lv.id ? 'active' : ''}" data-set-level="${lv.id}" title="${lv.desc}">
      ${lv.short}
    </button>`
  ).join('');

  const voiceBtns = VOICE_PROFILES.map(
    (vp) => `<button class="seg-tab ${curVoice === vp.id ? 'active' : ''}" data-set-voice="${vp.id}" title="${vp.desc}">
      🔊 ${vp.shortLabel}
    </button>`
  ).join('');

  return `
    <div class="kid-control-strip">
      <div class="kid-control-group">
        <span class="kid-control-label">學習階梯</span>
        <div class="segmented-tabs">${levelBtns}</div>
      </div>
      <div class="kid-control-group">
        <span class="kid-control-label">發音老師</span>
        <div class="segmented-tabs">${voiceBtns}</div>
      </div>
    </div>
  `;
}

function bindKidControlStrip(container, kid, onRefresh) {
  container.querySelectorAll('[data-set-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLvl = btn.dataset.setLevel;
      if (kid.level === nextLvl) return;
      kid.level = nextLvl;
      saveState(state);
      playSfx('tap');
      const lvObj = DIFFICULTY_LEVELS.find((l) => l.id === nextLvl);
      showToast(`已切換為 ${lvObj?.label || nextLvl}：${lvObj?.desc || ''}`);
      updateTopBar();
      onRefresh();
    });
  });

  container.querySelectorAll('[data-set-voice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextVoice = btn.dataset.setVoice;
      kid.voice = nextVoice;
      state.activeVoice = nextVoice;
      saveState(state);
      const vp = VOICE_PROFILES.find((v) => v.id === nextVoice) || VOICE_PROFILES[0];
      speakText(vp.sample, { state, voice: nextVoice, rate: 1.0 });
      showToast(`發音老師已切換為：${vp.label}`);
      onRefresh();
    });
  });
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
  document.getElementById('header-avatar').textContent = kid.name[0];
  document.getElementById('header-kid-name').textContent = kid.name;
  document.getElementById('header-kid-level').textContent = (kid.level || 'lv1').toUpperCase();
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
    if (['sound', 'spell', 'speak', 'read'].includes(currentView)) {
      const u = getUnitById(activeUnitId);
      backLabel.textContent = `返回 ${u.code}`;
    } else if (currentView === 'libraryRead') {
      backLabel.textContent = '返回閱讀室';
    } else {
      backLabel.textContent = '課程總覽';
    }
  }
}

function renderLauncher() {
  const sean = state.kids.sean;
  const kadrian = state.kids.kadrian;
  const seanVault = getKidVaultStats(sean);
  const kadVault = getKidVaultStats(kadrian);
  const hasKey = !!state.openrouter.apiKey;

  const voiceLabel = (vId) => VOICE_PROFILES.find((v) => v.id === vId)?.name || 'Coral';

  mainView.innerHTML = `
    <div class="launcher-wrap">
      <div class="launcher-header">
        <h1>Everyday English Studio</h1>
        <p>自然發音、單字拼寫、盲聽口說評分與分級故事閱讀</p>
      </div>

      <div class="profile-cards-grid">
        <button class="profile-select-card sean-card" data-pick="sean">
          <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
            <div class="profile-monogram">S</div>
            <span class="launcher-vault-pill">★ 時光金庫 ${seanVault.lifetime}</span>
          </div>
          <div>
            <h2>Sean</h2>
          </div>
          <div class="profile-select-stats">
            <span>${LEVEL_BADGES[sean.level || 'lv1']}</span>
            <span>聲音：${voiceLabel(sean.voice)}</span>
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
          </div>
          <div class="profile-select-stats">
            <span>${LEVEL_BADGES[kadrian.level || 'lv1']}</span>
            <span>聲音：${voiceLabel(kadrian.voice)}</span>
            <span>本輪 ${getKidMapStars(kadrian)} ★</span>
          </div>
        </button>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; align-items:center;">
        ${
          !hasKey
            ? `<button class="btn btn-soft btn-sm" id="launcher-unlock-vault">🔐 輸入 4 位數家庭密碼啟用雲端 AI（每台 iPad 只需一次）</button>`
            : `<span style="font-size:0.84rem; color:var(--success); font-weight:700;">✓ 雲端 AI 與三款真人語音已永久就緒</span>`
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
    });
  });

  mainView.querySelector('#launcher-unlock-vault')?.addEventListener('click', openQuickUnlockFlow);
  mainView.querySelector('#launcher-settings')?.addEventListener('click', openSettingsFlow);
}

function renderHome() {
  const kid = state.kids[currentKidId];
  const level = kid.level || 'lv1';
  const vStats = getKidVaultStats(kid);
  const stages = Array.from(new Set(UNITS.map((u) => u.stage)));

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
                  const sc = getUnitScores(kid, u.id);
                  const isCurrent = u.id === kid.currentUnitId;
                  const unitSum = sc.sound + sc.spell + sc.speak + sc.read;
                  return `
                    <button class="unit-card ${isCurrent ? 'current-focus' : ''}" data-open-unit="${u.id}">
                      <div>
                        <div class="unit-card-head">
                          <span class="unit-code ${u.priority ? 'priority' : ''}">${u.code}${u.priority ? '・重點' : ''}</span>
                          <span style="font-size:0.84rem; font-weight:700; color:${unitSum > 0 ? 'var(--star-gold)' : 'var(--ink-muted)'};">
                            ${unitSum} / 20 ★
                          </span>
                        </div>
                        <h3 style="margin-top:10px;">${u.title}</h3>
                        <p>${u.subtitle}</p>
                      </div>
                      <div class="unit-skill-dots">
                        <div class="mini-skill-score ${sc.sound ? 'has-score' : ''}"><span>辨音</span><strong>${sc.sound ? `${sc.sound}★` : '—'}</strong></div>
                        <div class="mini-skill-score ${sc.spell ? 'has-score' : ''}"><span>拼寫</span><strong>${sc.spell ? `${sc.spell}★` : '—'}</strong></div>
                        <div class="mini-skill-score ${sc.speak ? 'has-score' : ''}"><span>口說</span><strong>${sc.speak ? `${sc.speak}★` : '—'}</strong></div>
                        <div class="mini-skill-score ${sc.read ? 'has-score' : ''}"><span>讀聽</span><strong>${sc.read ? `${sc.read}★` : '—'}</strong></div>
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
    const rawReadings = [...(kid.savedAiReadings || []), ...READINGS];
    // Sort readings matching kid's current level first!
    const allReadings = rawReadings.sort((a, b) => {
      const am = (a.level || 'lv2') === level ? 0 : 1;
      const bm = (b.level || 'lv2') === level ? 0 : 1;
      return am - bm;
    });

    const filtered = allReadings.filter((r) => {
      if (libraryFilter === 'all') return true;
      if (libraryFilter === 'lv1') return (r.level || 'lv2') === 'lv1';
      if (libraryFilter === 'ai') return (r.id || '').startsWith('ai-');
      return (r.genreId || 'daily') === libraryFilter;
    });
    const aiCount = (kid.savedAiReadings || []).length;
    const lv1Count = allReadings.filter((r) => (r.level || 'lv2') === 'lv1').length;

    tabContent = `
      <div class="filter-row">
        <button class="btn ${libraryFilter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-filter="all">全部（${allReadings.length}）</button>
        <button class="btn ${libraryFilter === 'lv1' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-filter="lv1">🌱 入門短篇（${lv1Count}）</button>
        ${READING_GENRES.map((g) => {
          const cnt = allReadings.filter((r) => (r.genreId || 'daily') === g.id).length;
          return `<button class="btn ${libraryFilter === g.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-filter="${g.id}">${g.label}（${cnt}）</button>`;
        }).join('')}
        ${aiCount ? `<button class="btn ${libraryFilter === 'ai' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-filter="ai">AI 收藏（${aiCount}）</button>` : ''}
      </div>
      <div class="library-grid">
        ${filtered
          .map((r) => {
            const sc = kid.readingScores?.[r.id] || 0;
            const u = getUnitById(r.unitId);
            const gLabel = getGenreLabel(r.genreId || 'daily');
            const lvlBadge = LEVEL_BADGES[r.level || 'lv2'] || 'Lv.2 基礎';
            return `
              <button class="library-card" data-open-reading="${r.id}">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                    <div style="display:flex; gap:6px; align-items:center;">
                      <span class="reading-tag ${r.genreId && r.genreId !== 'daily' ? 'fact' : ''}">${gLabel}</span>
                      <span class="reading-tag">${lvlBadge}</span>
                    </div>
                    <span style="font-size:0.78rem; color:var(--ink-muted); font-weight:600;">${u.code}</span>
                  </div>
                  <div style="font-size:1.05rem; font-weight:700; color:var(--ink);">${r.titleZh}</div>
                  <div style="font-family:var(--font-en); font-size:0.88rem; color:var(--ink-secondary); margin-top:2px;">${r.titleEn}</div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; padding-top:10px; border-top:1px solid var(--border);">
                  <span>${sc > 0 ? renderStarsHtml(sc, 'sm') : '<span style="font-size:0.8rem; color:var(--ink-muted);">尚未測驗</span>'}</span>
                  <span style="font-size:0.84rem; font-weight:700; color:var(--primary);">閱讀與聽力 →</span>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  const totalLibCount = READINGS.length + (kid.savedAiReadings || []).length;
  mainView.innerHTML = `
    <div class="home-top-row">
      <div>
        <h1>${kid.name} 的英語訓練室</h1>
        <p>${homeTab === 'units' ? '從適合目前的難度階梯出發，每次練習獲得的星星都會自動存入上方的「時光金庫」。' : `探索 ${totalLibCount} 篇分級故事與真實小百科，也可隨時用 AI 生成新故事。`}</p>
      </div>
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <button class="btn btn-vault-home btn-sm" id="btn-home-vault">
          ★ 打開時光金庫存摺（${vStats.lifetime} ★）
        </button>
        <div class="segmented-tabs">
          <button class="seg-tab ${homeTab === 'units' ? 'active' : ''}" data-home-tab="units">課程路徑（12 單元）</button>
          <button class="seg-tab ${homeTab === 'library' ? 'active' : ''}" data-home-tab="library">故事與小百科（${totalLibCount} 篇）</button>
        </div>
      </div>
    </div>

    ${renderKidControlStrip(kid)}

    ${tabContent}
  `;

  bindKidControlStrip(mainView, kid, () => renderHome());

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

  mainView.querySelectorAll('[data-lib-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      libraryFilter = btn.dataset.libFilter;
      renderHome();
    });
  });

  mainView.querySelectorAll('[data-open-reading]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeReadingId = btn.dataset.openReading;
      const saved = (kid.savedAiReadings || []).find((x) => x.id === activeReadingId);
      const r = saved || getReadingById(activeReadingId);
      activeUnitId = r.unitId;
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
  const sc = getUnitScores(kid, unit.id);
  const unitTotal = sc.sound + sc.spell + sc.speak + sc.read;
  const lvlLabel = LEVEL_BADGES[kid.level || 'lv1'] || 'Lv.1 入門';

  mainView.innerHTML = `
    <div class="unit-banner">
      <div style="flex:1; min-width:260px;">
        <span class="unit-code ${unit.priority ? 'priority' : ''}">${unit.code}・${unit.stage}</span>
        <h1>${unit.title}</h1>
        <div style="font-size:0.94rem; color:var(--ink-secondary);">${unit.subtitle}</div>
        <div class="unit-banner-words">
          ${unit.words.map((w) => `<button class="word-pill" data-xray-pill="${w.word}">${w.word}</button>`).join('')}
        </div>
        <div style="font-size:0.78rem; color:var(--ink-muted); margin-top:6px;">點上方任一單字即刻聽真人秒發音，並查看自然發音音素拆解。</div>
      </div>
      <div style="text-align:right; min-width:130px;">
        <div style="font-size:0.8rem; color:var(--ink-muted); font-weight:600;">本單元本輪星數</div>
        <div style="font-size:1.85rem; font-weight:800; color:var(--star-gold);">${unitTotal} <span style="font-size:1rem; color:var(--ink-muted);">/ 20 ★</span></div>
      </div>
    </div>

    ${renderKidControlStrip(kid)}

    <div class="parent-tip-strip"><strong>陪練提示</strong><span>${unit.parentTip}</span></div>

    <div class="skills-grid">
      <button class="skill-launch-card" data-start-skill="sound">
        <div>
          <span class="skill-step-num">STEP 01｜聽與拼讀（${lvlLabel}）</span>
          <h3>發音與辨音（Sound &amp; Ear）</h3>
          <p>用音素積木拼出單字，並在易混詞對中訓練耳朵精準分辨，支援 AI 隨機出新詞。</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.sound, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.sound ? '再練存星星 →' : '開始練習 →'}</span>
        </div>
      </button>

      <button class="skill-launch-card" data-start-skill="spell">
        <div>
          <span class="skill-step-num">STEP 02｜寫（${lvlLabel}）</span>
          <h3>單字拼寫（Word Spelling）</h3>
          <p>聽極速真人發音與短句，用防破梗字母鍵盤拼出單字，支援 AI 換新單字。</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.spell, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.spell ? '再練存星星 →' : '開始練習 →'}</span>
        </div>
      </button>

      <button class="skill-launch-card" data-start-skill="speak">
        <div>
          <span class="skill-step-num">STEP 03｜說（AI 盲聽防吼評分・${lvlLabel}）</span>
          <h3>開口跟讀測驗（Speak &amp; Score）</h3>
          <p>${
            (kid.level || 'lv1') === 'lv1'
              ? '從單一單字、2–3 字短詞組到 4–5 字超簡單句循序開口，AI 盲聽音素誠實打分。'
              : '唸出重點詞對與生活實用短句，AI 盲聽音素細節並給出具體嘴型建議。'
          }</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.speak, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.speak ? '再練存星星 →' : '開始練習 →'}</span>
        </div>
      </button>

      <button class="skill-launch-card" data-start-skill="read">
        <div>
          <span class="skill-step-num">STEP 04｜讀與聽（5 大主題・${lvlLabel}）</span>
          <h3>分級故事與小百科（Reading &amp; Facts）</h3>
          <p>${
            (kid.level || 'lv1') === 'lv1'
              ? '預設從每句 4–6 個字的超簡單入門小故事開始，也能用 AI 無限生成入門新故事！'
              : '閱讀本單元 5 大主題故事與真實知識短文，並可無限生成新篇章。'
          }</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.read, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.read ? '再讀一篇 →' : '開始閱讀 →'}</span>
        </div>
      </button>
    </div>
  `;

  bindKidControlStrip(mainView, kid, () => renderUnitHub());

  mainView.querySelectorAll('[data-xray-pill]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      showWordXray(btn.dataset.xrayPill);
    });
  });

  mainView.querySelectorAll('[data-start-skill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentView = btn.dataset.startSkill;
      playSfx('tap');
      renderApp();
    });
  });
}

function openQuickUnlockFlow() {
  openPinGate({
    state,
    modalBackdrop,
    modalDialog,
    title: '啟用雲端 AI 與盲聽評分',
    subtitle: '輸入 4 位數家庭密碼（此 iPad 解鎖一次即永久保存）',
    onToast: showToast,
    onUnlocked: () => {
      modalBackdrop.classList.add('hidden');
      renderApp();
    }
  });
}

function openKidVaultFlow() {
  if (!currentKidId) return;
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
  openPinGate({
    state,
    modalBackdrop,
    modalDialog,
    onToast: showToast,
    onUnlocked: () => {
      openSettingsModal({
        state,
        activeKidId: currentKidId,
        modalBackdrop,
        modalDialog,
        onStateUpdated: () => renderApp(),
        onToast: showToast
      });
    }
  });
}

function renderApp() {
  stopSpeaking();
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

  if (currentView === 'home') {
    renderHome();
  } else if (currentView === 'unit') {
    renderUnitHub();
  } else if (currentView === 'sound') {
    renderSoundEar(mainView, {
      state,
      kid,
      unit,
      renderStarsHtml,
      onFinishUnitSkill: updateTopBar,
      onNextSkill: (next) => {
        currentView = next;
        renderApp();
      },
      onToast: showToast
    });
  } else if (currentView === 'spell') {
    renderWordSpelling(mainView, {
      state,
      kid,
      unit,
      renderStarsHtml,
      onFinishUnitSkill: updateTopBar,
      onNextSkill: (next) => {
        currentView = next;
        renderApp();
      },
      onToast: showToast
    });
  } else if (currentView === 'speak') {
    renderSpeakScore(mainView, {
      state,
      kid,
      unit,
      renderStarsHtml,
      onWordTap: showWordXray,
      onFinishUnitSkill: updateTopBar,
      onNextSkill: (next) => {
        currentView = next;
        renderApp();
      },
      onToast: showToast
    });
  } else if (currentView === 'read') {
    renderDailyReading(mainView, {
      state,
      kid,
      unit,
      renderStarsHtml,
      onWordTap: showWordXray,
      onFinishReading: updateTopBar,
      onToast: showToast
    });
  } else if (currentView === 'libraryRead') {
    const saved = (kid.savedAiReadings || []).find((x) => x.id === activeReadingId);
    const reading = saved || getReadingById(activeReadingId);
    renderDailyReading(mainView, {
      state,
      kid,
      unit: getUnitById(reading.unitId),
      initialReading: reading,
      renderStarsHtml,
      onWordTap: showWordXray,
      onFinishReading: updateTopBar,
      onToast: showToast
    });
  }
}

// Global Navigation Listeners
document.getElementById('btn-back').addEventListener('click', () => {
  playSfx('tap');
  if (['sound', 'spell', 'speak', 'read'].includes(currentView)) {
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
  if (e.target === modalBackdrop) modalBackdrop.classList.add('hidden');
});

document.addEventListener('click', (e) => {
  if (!wordXrayModal.classList.contains('hidden') && !wordXrayModal.contains(e.target)) {
    hideWordXray();
  }
});

if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Initial render + async triple-store recovery (recovers API key & Star Vault if Safari wiped localStorage!)
renderApp();
hydratePersistentState(state).then((recovered) => {
  if (recovered) {
    renderApp();
  }
});
