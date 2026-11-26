// =========================================================
// Everyday English Studio V2 — Main Application Controller
// Clean 2-Tab Home: 12 Progressive Units + 24-Passage Library
// =========================================================

import {
  getKidTotalStars,
  getUnitScores,
  loadState,
  saveState
} from './storage.js';
import { analyzeWordPhonics } from './curriculum/phonics.js';
import { buildUnitWordMap, getUnitById, UNITS } from './curriculum/units.js';
import { getGenreLabel, getReadingById, READING_GENRES, READINGS } from './curriculum/readings.js';
import { playSfx, speakText, stopSpeaking } from './audio.js';
import { renderSoundEar } from './modes/soundEar.js';
import { renderWordSpelling } from './modes/wordSpelling.js';
import { renderSpeakScore } from './modes/speakScore.js';
import { renderDailyReading } from './modes/dailyReading.js';
import { openPinGate, openSettingsModal } from './parentPanel.js';

const UNIT_WORD_MAP = buildUnitWordMap();
const state = loadState();

let currentKidId = state.deviceDefaultKid || null;
let homeTab = 'units'; // 'units' | 'library'
let libraryFilter = 'all'; // 'all' | 'fact' | 'daily'
let currentView = currentKidId ? 'home' : 'launcher';
// Views: 'launcher' | 'home' | 'unit' | 'sound' | 'spell' | 'speak' | 'read' | 'libraryRead'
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
  setTimeout(() => el.remove(), 3000);
}

function hideWordXray() {
  wordXrayModal.classList.add('hidden');
}

function showWordXray(rawWord) {
  const info = analyzeWordPhonics(rawWord, UNIT_WORD_MAP);
  if (!info) return;

  playSfx('tap');
  speakText(info.word, { state, rate: 0.9 });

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
          ? `<div style="font-family:var(--font-en); font-size:0.88rem; color:var(--ink-secondary); margin-bottom:12px;">例句：${info.example}</div>`
          : ''
      }
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
        <button class="btn btn-primary btn-sm" id="xray-play">正常 1.0x</button>
        <button class="btn btn-secondary btn-sm" id="xray-slow">0.75x 慢速</button>
        <button class="btn btn-secondary btn-sm" id="xray-xslow">0.5x 超慢</button>
        ${
          info.zh
            ? `<button class="btn btn-soft btn-sm" id="xray-zh">${zhOpen ? `中文：${info.zh}` : '查看中文意思'}</button>`
            : ''
        }
      </div>
    `;

    wordXrayModal.querySelector('#xray-close')?.addEventListener('click', hideWordXray);
    wordXrayModal.querySelector('#xray-play')?.addEventListener('click', () => speakText(info.word, { state, rate: 1.0 }));
    wordXrayModal.querySelector('#xray-slow')?.addEventListener('click', () => speakText(info.word, { state, rate: 0.75 }));
    wordXrayModal.querySelector('#xray-xslow')?.addEventListener('click', () => speakText(info.word, { state, rate: 0.5 }));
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

function updateTopBar() {
  if (!currentKidId || currentView === 'launcher') {
    topBar.classList.add('hidden');
    document.body.dataset.theme = 'neutral';
    return;
  }

  const kid = state.kids[currentKidId];
  document.body.dataset.theme = kid.theme;
  topBar.classList.remove('hidden');

  document.getElementById('header-avatar').textContent = kid.name[0];
  document.getElementById('header-kid-name').textContent = kid.name;
  document.getElementById('header-stars').textContent = getKidTotalStars(kid);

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

  mainView.innerHTML = `
    <div class="launcher-wrap">
      <div class="launcher-header">
        <h1>Everyday English Studio</h1>
        <p>自然發音、單字拼寫、真實口說評分與日常閱讀百科</p>
      </div>

      <div class="profile-cards-grid">
        <button class="profile-select-card sean-card" data-pick="sean">
          <div class="profile-monogram">S</div>
          <div>
            <h2>Sean</h2>
          </div>
          <div class="profile-select-stats">
            <span>累積 ${getKidTotalStars(sean)} ★</span>
            <span>已讀 ${Object.keys(sean.readingScores || {}).length} 篇</span>
          </div>
        </button>

        <button class="profile-select-card kadrian-card" data-pick="kadrian">
          <div class="profile-monogram">K</div>
          <div>
            <h2>Kadrian</h2>
          </div>
          <div class="profile-select-stats">
            <span>累積 ${getKidTotalStars(kadrian)} ★</span>
            <span>已讀 ${Object.keys(kadrian.readingScores || {}).length} 篇</span>
          </div>
        </button>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
        <button class="btn btn-secondary btn-sm" id="launcher-settings">設定與 API 金鑰</button>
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

  mainView.querySelector('#launcher-settings')?.addEventListener('click', openSettingsFlow);
}

function renderHome() {
  const kid = state.kids[currentKidId];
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
    const allReadings = [...(kid.savedAiReadings || []), ...READINGS];
    const filtered = allReadings.filter((r) => {
      if (libraryFilter === 'all') return true;
      if (libraryFilter === 'ai') return (r.id || '').startsWith('ai-');
      return (r.genreId || 'daily') === libraryFilter;
    });
    const aiCount = (kid.savedAiReadings || []).length;
    tabContent = `
      <div class="filter-row">
        <button class="btn ${libraryFilter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lib-filter="all">全部（${allReadings.length}）</button>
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
            return `
              <button class="library-card" data-open-reading="${r.id}">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                    <span class="reading-tag ${r.genreId && r.genreId !== 'daily' ? 'fact' : ''}">${gLabel}</span>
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
        <p>${homeTab === 'units' ? '點選任何一個單元即可直接開始聽、寫、說、讀四項練習。' : `自由探索 ${totalLibCount} 篇生活日常、科普小知識與 AI 收藏短文，點字即可拆解發音。`}</p>
      </div>
      <div class="segmented-tabs">
        <button class="seg-tab ${homeTab === 'units' ? 'active' : ''}" data-home-tab="units">課程路徑（12 單元）</button>
        <button class="seg-tab ${homeTab === 'library' ? 'active' : ''}" data-home-tab="library">小百科＆日常閱讀（${totalLibCount} 篇）</button>
      </div>
    </div>
    ${tabContent}
  `;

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

  mainView.innerHTML = `
    <div class="unit-banner">
      <div style="flex:1; min-width:260px;">
        <span class="unit-code ${unit.priority ? 'priority' : ''}">${unit.code}・${unit.stage}</span>
        <h1>${unit.title}</h1>
        <div style="font-size:0.94rem; color:var(--ink-secondary);">${unit.subtitle}</div>
        <div class="unit-banner-words">
          ${unit.words.map((w) => `<button class="word-pill" data-xray-pill="${w.word}">${w.word}</button>`).join('')}
        </div>
        <div style="font-size:0.78rem; color:var(--ink-muted); margin-top:6px;">點上方任一核心單字，可預聽發音並查看自然發音音素拆解。</div>
      </div>
      <div style="text-align:right; min-width:130px;">
        <div style="font-size:0.8rem; color:var(--ink-muted); font-weight:600;">本單元累計星數</div>
        <div style="font-size:1.85rem; font-weight:800; color:var(--star-gold);">${unitTotal} <span style="font-size:1rem; color:var(--ink-muted);">/ 20 ★</span></div>
      </div>
    </div>

    <div class="parent-tip-strip"><strong>陪練提示</strong><span>${unit.parentTip}</span></div>

    <div class="skills-grid">
      <button class="skill-launch-card" data-start-skill="sound">
        <div>
          <span class="skill-step-num">STEP 01｜聽與拼讀</span>
          <h3>發音與辨音（Sound &amp; Ear）</h3>
          <p>用音素積木拼出單字，並在易混淆詞對中訓練耳朵精準分辨。</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.sound, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.sound ? '再練衝 5★ →' : '開始練習 →'}</span>
        </div>
      </button>

      <button class="skill-launch-card" data-start-skill="spell">
        <div>
          <span class="skill-step-num">STEP 02｜寫（從單字開始）</span>
          <h3>單字拼寫（Word Spelling）</h3>
          <p>聽發音與生活例句，使用無自動聯想防破梗字母鍵盤拼出正確單字。</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.spell, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.spell ? '再練衝 5★ →' : '開始練習 →'}</span>
        </div>
      </button>

      <button class="skill-launch-card" data-start-skill="speak">
        <div>
          <span class="skill-step-num">STEP 03｜說（真實 1–5 顆星評分）</span>
          <h3>開口跟讀測驗（Speak &amp; Score）</h3>
          <p>唸出重點單字與生活實用短句，系統誠實逐字比對並給 1–5 顆星。</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.speak, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.speak ? '再練衝 5★ →' : '開始練習 →'}</span>
        </div>
      </button>

      <button class="skill-launch-card" data-start-skill="read">
        <div>
          <span class="skill-step-num">STEP 04｜讀與聽（日常＋真實知識）</span>
          <h3>日常閱讀與聽力（Reading &amp; Facts）</h3>
          <p>閱讀本單元 2 篇專屬文章（1 篇生活日常 ＋ 1 篇真實科學小知識）並完成 3 題理解測驗。</p>
        </div>
        <div class="skill-card-footer">
          ${renderStarsHtml(sc.read, 'md')}
          <span style="font-size:0.88rem; font-weight:700; color:var(--primary);">${sc.read ? '再讀一篇 →' : '開始閱讀 →'}</span>
        </div>
      </button>
    </div>
  `;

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

function openSettingsFlow() {
  openPinGate({
    state,
    modalBackdrop,
    modalDialog,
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
      }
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
      }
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
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

renderApp();
