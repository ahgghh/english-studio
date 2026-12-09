// =========================================================
// Everyday English Studio V3 — Vault PIN Gate, Star Time Vault & Parent Settings
// 1. Entering 4-digit family PIN decrypts built-in API key & locks across 3 stores!
// 2. Romantic "星星時光金庫" (Star Time Vault): lifetime stars, wax stamps, wishes & passbook
// 3. Two-tier reset: reset active map cycle WITHOUT touching lifetime Star Vault!
// =========================================================

import { UNITS } from './curriculum/units.js';
import { testOpenRouterConnection } from './openrouter.js';
import {
  CHAT_MODEL_OPTIONS,
  clearAudioCache,
  DEFAULT_CHAT_MODEL,
  depositToStarVault,
  exportVaultCode,
  getAudioCacheCount,
  getKidMapStars,
  getKidVaultStats,
  getUnitAllLevelsSummary,
  importVaultCode,
  normalizeChatModel,
  normalizeTtsModel,
  redeemStarWish,
  resetAllProgress,
  resetKidProgress,
  saveState,
  TTS_MODEL_OPTIONS,
  VAULT_MILESTONES,
  VOICE_PROFILES
} from './storage.js';
import {
  connectWithPairingCode,
  createFamilySyncGist,
  disconnectCloudSync,
  encodeSyncPairingCode,
  isCloudSyncReady,
  pullCloudSync,
  pushAllKidsToCloud,
  pushKidToCloud
} from './cloudSync.js';
import { hashPinSimple, unlockBuiltInVault } from './vault.js';
import { playSfx, speakText, triggerStarCelebration } from './audio.js';

export function openPinGate({
  state,
  modalBackdrop,
  modalDialog,
  title = '家庭密碼驗證',
  subtitle = '請輸入 4 位數家庭密碼',
  onUnlocked,
  onToast
}) {
  let entered = '';
  let errMsg = '';
  let busy = false;

  function close() {
    modalBackdrop.classList.add('hidden');
  }

  async function verifyPin(pinStr) {
    busy = true;
    render();
    try {
      const decryptedKey = await unlockBuiltInVault(pinStr);
      const customMatches =
        state.customPinHash && state.customPinHash === hashPinSimple(pinStr);

      if (decryptedKey || customMatches) {
        const wasLocked = !state.openrouter.apiKey;
        if (decryptedKey && !state.openrouter.apiKey) {
          state.openrouter.apiKey = decryptedKey;
        }
        saveState(state);
        playSfx('ok');
        if (wasLocked && state.openrouter.apiKey && onToast) {
          onToast('已成功解鎖內建 AI 金鑰並永久綁定於此裝置！');
        }
        onUnlocked({ unlockedApiKey: wasLocked && !!state.openrouter.apiKey });
        return;
      }

      playSfx('miss');
      errMsg = '密碼不正確，請重新輸入。';
      entered = '';
    } finally {
      busy = false;
      if (!modalBackdrop.classList.contains('hidden') && errMsg) render();
    }
  }

  function render() {
    const dots = [0, 1, 2, 3]
      .map((i) => `<span class="pin-dot ${i < entered.length ? 'filled' : ''}"></span>`)
      .join('');

    modalDialog.innerHTML = `
      <div class="modal-header">
        <h2>${title}</h2>
        <button class="btn btn-secondary btn-sm" id="pin-close">關閉</button>
      </div>
      <div style="text-align:center;">
        <p style="margin:0; font-size:0.92rem; color:var(--ink-secondary);">
          ${busy ? '正在解鎖加密金庫...' : subtitle}
        </p>
        <div class="pin-dots">${dots}</div>
        ${errMsg ? `<div style="color:var(--danger); font-weight:700; font-size:0.88rem;">${errMsg}</div>` : ''}
        <div class="pin-pad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, '清除', 0, '⌫']
            .map((k) => `<button class="pin-key" data-pk="${k}" ${busy ? 'disabled' : ''}>${k}</button>`)
            .join('')}
        </div>
      </div>
    `;

    modalDialog.querySelector('#pin-close')?.addEventListener('click', close);
    modalDialog.querySelectorAll('[data-pk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return;
        const k = btn.dataset.pk;
        playSfx('tap');
        errMsg = '';
        if (k === '清除') entered = '';
        else if (k === '⌫') entered = entered.slice(0, -1);
        else if (entered.length < 4) {
          entered += k;
          if (entered.length === 4) {
            verifyPin(entered);
            return;
          }
        }
        render();
      });
    });
  }

  modalBackdrop.classList.remove('hidden');
  render();
}

// =========================================================
// Romantic "星星時光金庫 ＆ 努力存摺" Modal (Kid & Parent View)
// =========================================================

export function openStarVaultModal({
  state,
  kid,
  modalBackdrop,
  modalDialog,
  onStateUpdated,
  onToast
}) {
  let parentToolsOpen = false;
  let syncCodeShown = '';

  function close() {
    modalBackdrop.classList.add('hidden');
  }

  function render() {
    const stats = getKidVaultStats(kid);
    const nextM = stats.nextMilestone;
    const prevTarget =
      VAULT_MILESTONES.slice()
        .reverse()
        .find((m) => m.stars <= stats.lifetime)?.stars || 0;
    const progressPct = nextM
      ? Math.min(100, Math.round(((stats.lifetime - prevTarget) / Math.max(1, nextM.stars - prevTarget)) * 100))
      : 100;

    const stampsHtml = VAULT_MILESTONES.map((m) => {
      const unlocked = stats.lifetime >= m.stars;
      return `
        <div class="vault-stamp-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="vault-stamp-seal">${unlocked ? '★' : '☆'}</div>
          <div class="vault-stamp-title">${m.title}</div>
          <div class="vault-stamp-req">${m.stars} ★ ${unlocked ? '已蓋章' : '待解鎖'}</div>
          <div class="vault-stamp-desc">${m.desc}</div>
        </div>
      `;
    }).join('');

    const wishesHtml = stats.wishes.length
      ? `<div class="vault-wishes-list">
           ${stats.wishes
             .slice(0, 10)
             .map(
               (w) => `<div class="vault-wish-item">
                 <span>✨ <strong>${w.title}</strong>（紀念使用 ${w.cost} ★）</span>
                 <small>${w.ts}</small>
               </div>`
             )
             .join('')}
         </div>`
      : `<div style="font-size:0.86rem; color:var(--ink-muted); padding:8px 0;">尚未登記兌換紀錄。累積星星後可和爸爸媽媽約定一個小願望蓋章紀念喔！</div>`;

    const ledgerHtml = stats.ledger.length
      ? stats.ledger
          .slice(0, 35)
          .map((tx) => {
            const isWish = tx.kind === 'wish';
            const isBonus = tx.kind === 'bonus';
            return `
              <div class="passbook-row ${isWish ? 'wish' : isBonus ? 'bonus' : ''}">
                <div class="passbook-left">
                  <span class="passbook-tag">${tx.unitCode || '練習'}</span>
                  <div>
                    <div class="passbook-label">${tx.label}</div>
                    <div class="passbook-date">${tx.ts}</div>
                  </div>
                </div>
                <div class="passbook-amount ${isWish ? 'wish-amt' : ''}">
                  ${isWish ? `紀念 ${tx.stars} ★` : `+${tx.stars} ★`}
                </div>
              </div>
            `;
          })
          .join('')
      : `<div style="text-align:center; padding:22px; color:var(--ink-muted); font-size:0.9rem;">
           完成任何一項發音、拼寫、跟讀或閱讀練習，第一筆努力星星就會自動存進這裡！
         </div>`;

    const parentPanelHtml = parentToolsOpen
      ? `
        <div class="vault-parent-box">
          <div style="font-weight:800; font-size:0.95rem; margin-bottom:10px;">家長專屬：榮譽加蓋章 ＆ 心願達成登記</div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:12px;">
            <div style="padding:12px; border-radius:12px; background:var(--bg-surface); border:1px solid var(--border);">
              <strong style="font-size:0.88rem;">1. 加蓋爸媽特別鼓勵章</strong>
              <p style="font-size:0.8rem; color:var(--ink-secondary); margin:4px 0 8px;">孩子今天特別認真或主動開口時，可手動加蓋榮譽星星。</p>
              <input id="inp-bonus-note" class="form-input" style="margin-bottom:8px; padding:8px 10px; font-size:0.86rem;" placeholder="例如：今天主動練習 20 分鐘超棒！" />
              <div style="display:flex; gap:8px; align-items:center;">
                <select id="sel-bonus-stars" class="form-select" style="width:95px; padding:8px;">
                  <option value="2">+2 ★</option>
                  <option value="3" selected>+3 ★</option>
                  <option value="5">+5 ★</option>
                  <option value="10">+10 ★</option>
                </select>
                <button class="btn btn-primary btn-sm" id="btn-add-bonus">蓋章存入</button>
              </div>
            </div>

            <div style="padding:12px; border-radius:12px; background:var(--bg-surface); border:1px solid var(--border);">
              <strong style="font-size:0.88rem;">2. 登記家庭心願達成（可用：${stats.available} ★）</strong>
              <p style="font-size:0.8rem; color:var(--ink-secondary); margin:4px 0 8px;">只扣「可用兌換餘額」，孩子的「歷史總累積星數」永遠不會減少！</p>
              <input id="inp-wish-title" class="form-input" style="margin-bottom:8px; padding:8px 10px; font-size:0.86rem;" placeholder="例如：週末去吃草莓聖代！" />
              <div style="display:flex; gap:8px; align-items:center;">
                <input id="inp-wish-cost" type="number" class="form-input" style="width:95px; padding:8px;" value="${Math.min(30, Math.max(5, stats.available || 20))}" min="1" max="999" />
                <button class="btn btn-soft btn-sm" id="btn-redeem-wish">登記心願章</button>
              </div>
            </div>
          </div>

          <div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border); display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <button class="btn btn-secondary btn-sm" id="btn-gen-vault-code">產生跨 iPad 金庫保存碼</button>
            <input id="inp-import-vault-code" class="form-input" style="max-width:240px; padding:6px 10px; font-size:0.84rem;" placeholder="貼上 ESV3-... 保存碼匯入" />
            <button class="btn btn-secondary btn-sm" id="btn-apply-vault-code">匯入保存碼</button>
          </div>
          ${
            syncCodeShown
              ? `<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:var(--bg-surface); font-family:monospace; font-size:0.8rem; word-break:break-all;">
                   保存碼（可複製到另一台 iPad 貼上）：<strong>${syncCodeShown}</strong>
                 </div>`
              : ''
          }
        </div>
      `
      : '';

    modalDialog.innerHTML = `
      <div class="modal-header">
        <h2>${kid.name} 的星星時光金庫</h2>
        <button class="btn btn-secondary btn-sm" id="vault-close">完成</button>
      </div>

      <div class="vault-hero-card">
        <div class="vault-hero-top">
          <div>
            <div class="vault-hero-eyebrow">STAR TIME VAULT・永久珍藏努力存摺</div>
            <div class="vault-hero-number">${stats.lifetime} <span>★</span></div>
            <div class="vault-hero-sub">
              這座金庫專門守護你每一次認真練習的光芒——就算重新挑戰關卡或軟體升級，這裡的星星永遠為你保留。
            </div>
          </div>
          <div class="vault-mini-metrics">
            <div class="vault-mini-box">
              <span>可兌換心願餘額</span>
              <strong>${stats.available} ★</strong>
            </div>
            <div class="vault-mini-box">
              <span>完成練習回數</span>
              <strong>${stats.totalSessions} 回</strong>
            </div>
            <div class="vault-mini-box">
              <span>累積練習天數</span>
              <strong>${(kid.practiceDays || []).length} 天</strong>
            </div>
          </div>
        </div>

        <div class="vault-milestone-bar-wrap">
          <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700; margin-bottom:5px;">
            <span>${nextM ? `下一枚榮譽印章：${nextM.title}（目標 ${nextM.stars} ★）` : '🎉 已解鎖全部最高榮譽印章！'}</span>
            <span>${nextM ? `還差 ${nextM.stars - stats.lifetime} ★` : 'MAX'}</span>
          </div>
          <div class="vault-progress-track">
            <div class="vault-progress-fill" style="width:${progressPct}%"></div>
          </div>
        </div>
      </div>

      <div style="margin-top:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 style="margin:0; font-size:1rem;">金庫榮譽紀念印章（${stats.unlockedMilestones.length} / ${VAULT_MILESTONES.length}）</h3>
          ${
            !parentToolsOpen
              ? `<button class="btn btn-soft btn-sm" id="btn-open-parent-vault">家長蓋章／心願登記</button>`
              : ''
          }
        </div>
        <div class="vault-stamps-grid">${stampsHtml}</div>
      </div>

      ${parentPanelHtml}

      <div style="margin-top:20px;">
        <h3 style="margin:0 0 8px; font-size:1rem;">家庭心願紀念簿</h3>
        ${wishesHtml}
      </div>

      <div style="margin-top:20px;">
        <h3 style="margin:0 0 8px; font-size:1rem;">星星存摺明細（最近紀錄）</h3>
        <div class="passbook-list">${ledgerHtml}</div>
      </div>
    `;

    modalDialog.querySelector('#vault-close')?.addEventListener('click', close);

    modalDialog.querySelector('#btn-open-parent-vault')?.addEventListener('click', () => {
      openPinGate({
        state,
        modalBackdrop,
        modalDialog,
        title: '家長印章與心願驗證',
        subtitle: '請輸入 4 位數家庭密碼開啟蓋章台',
        onToast,
        onUnlocked: () => {
          parentToolsOpen = true;
          modalBackdrop.classList.remove('hidden');
          render();
        }
      });
    });

    modalDialog.querySelector('#btn-add-bonus')?.addEventListener('click', () => {
      const note = modalDialog.querySelector('#inp-bonus-note')?.value.trim() || '爸爸媽媽特別鼓勵章！';
      const amt = Number(modalDialog.querySelector('#sel-bonus-stars')?.value) || 3;
      const receipt = depositToStarVault(state, kid.id, {
        stars: amt,
        unitCode: '榮譽章',
        label: note,
        kind: 'bonus'
      });
      playSfx('vault');
      onStateUpdated();
      render();
      triggerStarCelebration({ stars: amt, vaultReceipt: receipt });
      if (onToast) onToast(`已為 ${kid.name} 加蓋 +${amt} ★ 榮譽章！`);
    });

    modalDialog.querySelector('#btn-redeem-wish')?.addEventListener('click', () => {
      const title = modalDialog.querySelector('#inp-wish-title')?.value.trim();
      const cost = Number(modalDialog.querySelector('#inp-wish-cost')?.value) || 10;
      if (!title) {
        if (onToast) onToast('請先寫下達成的心願內容喔！');
        return;
      }
      try {
        redeemStarWish(state, kid.id, { title, cost });
        playSfx('milestone');
        onStateUpdated();
        render();
        if (onToast) onToast(`已蓋上心願達成紀念章：${title}`);
      } catch (err) {
        if (onToast) onToast(err.message);
      }
    });

    modalDialog.querySelector('#btn-gen-vault-code')?.addEventListener('click', () => {
      syncCodeShown = exportVaultCode(kid);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(syncCodeShown).catch(() => {});
      }
      if (onToast) onToast('已產生保存碼並複製到剪貼簿');
      render();
    });

    modalDialog.querySelector('#btn-apply-vault-code')?.addEventListener('click', () => {
      const raw = modalDialog.querySelector('#inp-import-vault-code')?.value.trim();
      try {
        const res = importVaultCode(state, raw);
        playSfx('vault');
        onStateUpdated();
        render();
        if (onToast) onToast(`已同步 ${res.kidName} 的金庫（總累積 ${res.lifetime} ★）`);
      } catch (err) {
        if (onToast) onToast(err.message);
      }
    });
  }

  modalBackdrop.classList.remove('hidden');
  playSfx('tap');
  render();
}

// =========================================================
// Parent Settings & Scores Modal
// =========================================================

export function openSettingsModal({ state, activeKidId, modalBackdrop, modalDialog, onStateUpdated, onToast }) {
  let tab = state.openrouter.apiKey ? 'scores' : 'api';
  let viewKidId = activeKidId || 'sean';
  let cacheCount = 0;
  let statusMsg = '';
  let syncStatusMsg = '';
  let syncBusy = false;
  let shownPairingCode = '';

  getAudioCacheCount().then((c) => {
    cacheCount = c;
    if (tab === 'api') render();
  });

  function close() {
    modalBackdrop.classList.add('hidden');
    onStateUpdated();
  }

  function persistApiFieldsFromDom(syncParentView = false) {
    const keyInput = modalDialog.querySelector('#inp-key');
    const chatInput = modalDialog.querySelector('#inp-chat');
    const ttsInput = modalDialog.querySelector('#sel-tts-model');
    const voiceSel = modalDialog.querySelector('#sel-voice');
    const limitInput = modalDialog.querySelector('#inp-limit');
    if (keyInput) state.openrouter.apiKey = keyInput.value.trim();
    if (chatInput) state.openrouter.chatModel = normalizeChatModel(chatInput.value);
    if (ttsInput) state.openrouter.ttsModel = normalizeTtsModel(ttsInput.value);
    if (voiceSel) {
      state.openrouter.ttsVoice = voiceSel.value;
      state.activeVoice = voiceSel.value;
      if (activeKidId && state.kids[activeKidId]) {
        state.kids[activeKidId].voice = voiceSel.value;
        state.kids[activeKidId].updatedAt = Date.now();
      }
    }
    if (limitInput) state.openrouter.dailyLimit = Math.max(50, Number(limitInput.value) || 300);
    saveState(state, { changedKidId: activeKidId || null });
    if (syncParentView) onStateUpdated();
  }

  function render() {
    let body = '';

    if (tab === 'scores') {
      const kid = state.kids[viewKidId];
      const vStats = getKidVaultStats(kid);
      const trickyEntries = Object.entries(kid.trickyItems || {})
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);

      const rowsHtml = UNITS.map((u) => {
        const sum = getUnitAllLevelsSummary(kid, u.id);
        const fmtLvl = (l) => (l.total > 0 ? `${l.total} / 15 ★` : '—');
        return `<tr>
          <td><strong>${u.code}</strong> ${u.title}</td>
          <td>${fmtLvl(sum.lv1)}</td>
          <td>${fmtLvl(sum.lv2)}</td>
          <td>${fmtLvl(sum.lv3)}</td>
        </tr>`;
      }).join('');
      const readDoneCount = Object.keys(kid.readingScores || {}).length;

      body = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div class="segmented-tabs">
            <button class="seg-tab ${viewKidId === 'sean' ? 'active' : ''}" data-vk="sean">Sean</button>
            <button class="seg-tab ${viewKidId === 'kadrian' ? 'active' : ''}" data-vk="kadrian">Kadrian</button>
          </div>
          <div style="font-size:0.88rem; color:var(--ink-secondary); font-weight:600;">
            時光金庫總累積：<strong style="color:var(--star-gold);">${vStats.lifetime} ★</strong>｜本輪星數：<strong>${getKidMapStars(kid)} ★</strong>｜完成閱讀：<strong>${readDoneCount} 篇</strong>｜練習天數：<strong>${(kid.practiceDays || []).length} 天</strong>
          </div>
        </div>

        ${
          trickyEntries.length
            ? `<div style="padding:12px 14px; border-radius:10px; background:var(--warn-soft); border:1px solid var(--warn-border); margin-bottom:16px; font-size:0.88rem;">
                 <strong>近期可多陪練加強的發音／拼字：</strong>
                 ${trickyEntries.map(([label, cnt]) => `${label} (${cnt})`).join('、')}
               </div>`
            : ''
        }

        <div style="overflow-x:auto;">
          <table class="score-table">
            <thead>
              <tr>
                <th>自然發音單元</th>
                <th>Lv.1 入門</th>
                <th>Lv.2 進階</th>
                <th>Lv.3 挑戰</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    } else if (tab === 'api') {
      const hasKey = !!state.openrouter.apiKey;
      const curModel = normalizeChatModel(state.openrouter.chatModel);
      const curTtsModel = normalizeTtsModel(state.openrouter.ttsModel);
      const curVoice = (activeKidId && state.kids[activeKidId]?.voice) || state.openrouter.ttsVoice || 'coral';
      const hasPresetModel = CHAT_MODEL_OPTIONS.some((m) => m.id === curModel);

      body = `
        <div style="padding:12px 16px; border-radius:12px; background:${hasKey ? 'var(--success-soft)' : 'var(--warn-soft)'}; border:1px solid ${hasKey ? 'var(--success-border)' : 'var(--warn-border)'}; font-size:0.88rem; margin-bottom:16px;">
          <strong>${
            hasKey
              ? '✅ 家庭金鑰已安全綁定於此裝置，下次開啟不需重新輸入。'
              : '🔐 尚未解鎖金鑰：輸入 4 位數家庭密碼後將自動保存於此裝置。'
          }</strong>
          <div style="margin-top:4px; color:var(--ink-secondary);">
            內建 432 個單字與 60 篇故事皆使用離線真人 MP3；AI 新故事與新單字全面採用 OpenRouter 專用語音合成（自動備援，絕不亂回話）。
          </div>
        </div>

        <div class="form-group">
          <label>OpenRouter API Key（修改即自動存檔）</label>
          <input id="inp-key" type="password" class="form-input" value="${state.openrouter.apiKey || ''}" placeholder="已由家庭密碼保護解鎖" autocomplete="off" />
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
          <div class="form-group">
            <label>即時 AI 語音引擎（AI 故事與新單字朗讀）</label>
            <select id="sel-tts-model" class="form-select">
              ${TTS_MODEL_OPTIONS.map(
                (m) => `<option value="${m.id}" ${curTtsModel === m.id ? 'selected' : ''}>${m.label}</option>`
              ).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>AI 口說評分與出題模型</label>
            <select id="inp-chat" class="form-select">
              ${CHAT_MODEL_OPTIONS.map(
                (m) => `<option value="${m.id}" ${curModel === m.id ? 'selected' : ''}>${m.label}</option>`
              ).join('')}
              ${!hasPresetModel ? `<option value="${curModel}" selected>${curModel}</option>` : ''}
            </select>
          </div>
          <div class="form-group">
            <label>朗讀老師聲線</label>
            <select id="sel-voice" class="form-select">
              ${VOICE_PROFILES.map(
                (vp) => `<option value="${vp.id}" ${curVoice === vp.id ? 'selected' : ''}>${vp.label}</option>`
              ).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>每日 AI 呼叫安全上限</label>
            <input id="inp-limit" type="number" class="form-input" value="${state.openrouter.dailyLimit}" min="50" max="2000" />
          </div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
          <button class="btn btn-primary btn-sm" id="btn-save-api">儲存設定</button>
          <button class="btn btn-secondary btn-sm" id="btn-test-conn">測試 AI 連線</button>
          <button class="btn btn-soft btn-sm" id="btn-test-voice">試聽離線老師語音</button>
          <button class="btn btn-secondary btn-sm" id="btn-test-live-tts">測試 AI 即時語音引擎</button>
        </div>

        ${statusMsg ? `<div style="margin-top:12px; padding:10px 12px; border-radius:10px; background:var(--bg-page); border:1px solid var(--border); font-size:0.88rem; font-weight:600; color:var(--ink);">${statusMsg}</div>` : ''}

        <div style="margin-top:18px; padding:12px 14px; border-radius:10px; background:var(--bg-page); border:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <span style="font-size:0.86rem; color:var(--ink-secondary);">
            今日 AI 呼叫：${state.openrouter.usageCount} / ${state.openrouter.dailyLimit} 次｜AI 語音快取：${cacheCount} 筆
          </span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-secondary btn-sm" id="btn-reset-usage">重設今日計數</button>
            <button class="btn btn-secondary btn-sm" id="btn-clear-audio">清除 AI 音檔快取</button>
          </div>
        </div>
      `;
    } else if (tab === 'ipads') {
      const syncOn = isCloudSyncReady(state);
      body = `
        <div class="form-group">
          <label>這台 iPad 啟動時的預設學習者</label>
          <select id="sel-default-kid" class="form-select">
            <option value="" ${!state.deviceDefaultKid ? 'selected' : ''}>每次顯示 Sean / Kadrian 選擇畫面</option>
            <option value="sean" ${state.deviceDefaultKid === 'sean' ? 'selected' : ''}>直接進入 Sean</option>
            <option value="kadrian" ${state.deviceDefaultKid === 'kadrian' ? 'selected' : ''}>直接進入 Kadrian</option>
          </select>
        </div>

        <button class="btn btn-primary btn-sm" id="btn-save-device">儲存此 iPad 預設設定</button>

        <hr style="border:none; border-top:1px solid var(--border); margin:20px 0;" />

        <div class="sync-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <strong style="font-size:0.98rem;">☁️ 雙 iPad 雲端自動同步（Sean / Kadrian 跨機即時同步）</strong>
            <span style="font-size:0.82rem; font-weight:700; color:${syncOn ? 'var(--success)' : 'var(--ink-muted)'};">
              ${syncOn ? `✅ 已連線${state.cloudSync.lastSyncAt ? `・上次同步 ${state.cloudSync.lastSyncAt}` : ''}` : '尚未啟用'}
            </span>
          </div>
          <p style="font-size:0.84rem; color:var(--ink-secondary); margin:0 0 12px;">
            <strong>小孩的 iPad 完全不需要登入 GitHub！</strong>您只要在<strong>爸媽自己的電腦或手機</strong>打開本網站建立一次並取得配對碼，再透過 AirDrop／訊息把同一串配對碼貼進兩台小孩的 iPad 即可永久自動同步（Sean 與 Kadrian 分檔同步，絕不互蓋）。
          </p>

          ${
            syncOn
              ? `
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                  <button class="btn btn-primary btn-sm" id="btn-sync-now" ${syncBusy ? 'disabled' : ''}>🔄 立即雙向同步</button>
                  <button class="btn btn-soft btn-sm" id="btn-copy-pair">📋 產生配對碼給其他裝置</button>
                  <button class="btn btn-secondary btn-sm" id="btn-sync-disconnect">中斷此裝置同步</button>
                </div>
                ${
                  shownPairingCode
                    ? `<div style="padding:10px 12px; border-radius:10px; background:var(--bg-surface); border:1px solid var(--border-strong); font-size:0.82rem; word-break:break-all; margin-top:8px;">
                         <div style="font-weight:700; margin-bottom:4px;">請複製以下配對碼到小孩的 iPad「設定 → 裝置與同步」直接貼上即可（免登 GitHub）：</div>
                         <code style="font-family:monospace;">${shownPairingCode}</code>
                       </div>`
                    : ''
                }
              `
              : `
                <div style="padding:12px; border-radius:12px; background:var(--bg-surface); border:1px solid var(--border); margin-bottom:10px;">
                  <strong style="font-size:0.88rem;">📱 小孩的 iPad 直接用這裡：貼上配對碼連線（免登 GitHub！）</strong>
                  <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
                    <input id="inp-pair-code" type="text" class="form-input" style="flex:1; min-width:200px; padding:8px 10px; font-size:0.86rem;" placeholder="貼上爸媽產生的 EESYNC1-... 配對碼" autocomplete="off" />
                    <button class="btn btn-primary btn-sm" id="btn-connect-pair" ${syncBusy ? 'disabled' : ''}>一鍵連線同步</button>
                  </div>
                </div>

                <div style="padding:12px; border-radius:12px; background:var(--bg-surface); border:1px solid var(--border);">
                  <strong style="font-size:0.88rem;">💻 爸媽的電腦／手機（只需建立一次產生配對碼）</strong>
                  <div style="font-size:0.81rem; color:var(--ink-secondary); margin:4px 0 8px;">
                    在爸媽裝置點此開啟 <a href="https://github.com/settings/tokens/new?scopes=gist&description=EverydayEnglishStudioSync" target="_blank" rel="noopener" style="color:var(--primary); font-weight:700; text-decoration:underline;">GitHub Token 產生頁</a>（已預勾只開 <code>gist</code> 單一權限）→ 產生後複製 Token 貼到下方：
                  </div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <input id="inp-gh-token" type="password" class="form-input" style="flex:1; min-width:200px; padding:8px 10px; font-size:0.86rem;" placeholder="貼上 ghp_... Token" autocomplete="off" />
                    <button class="btn btn-soft btn-sm" id="btn-create-sync" ${syncBusy ? 'disabled' : ''}>建立雲端並產生配對碼</button>
                  </div>
                </div>
              `
          }
          ${
            syncStatusMsg
              ? `<div style="margin-top:10px; padding:8px 12px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border); font-size:0.84rem; font-weight:600;">${syncStatusMsg}</div>`
              : ''
          }
        </div>

        <div style="padding:16px; border-radius:12px; background:var(--bg-page); border:1px solid var(--border); margin-bottom:16px;">
          <strong style="font-size:0.95rem;">完整備份與還原（含星星時光金庫存摺）</strong>
          <p style="font-size:0.84rem; color:var(--ink-secondary); margin:6px 0 12px;">
            匯出成 JSON 備份檔（自動隱藏 API Key 與同步 Token），換平板時可完整還原所有金庫紀錄與 AI 收藏故事。
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="btn-export">匯出完整備份（JSON）</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              匯入備份檔
              <input type="file" id="inp-import" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>

        <div style="padding:16px; border-radius:12px; background:var(--bg-subtle); border:1px solid var(--border-strong);">
          <strong style="font-size:0.95rem; color:var(--ink);">重設當期課程地圖星數（金庫存款安心保留！）</strong>
          <p style="font-size:0.84rem; color:var(--ink-secondary); margin:6px 0 12px;">
            讓孩子把 12 個單元的當期星數歸零、重新闖關；<strong>「星星時光金庫」裡的歷史總星數、紀念印章與 API Key 均 100% 永久保留！</strong>
          </p>
          <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; color:var(--ink); margin-bottom:8px; cursor:pointer;">
            <input type="checkbox" id="chk-clear-ai-readings" />
            同時清除已收藏的 AI 生成短文
          </label>
          <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; color:var(--danger); margin-bottom:14px; cursor:pointer;">
            <input type="checkbox" id="chk-reset-vault-too" />
            家長測試清理：連同「星星時光金庫」歷史存款也一併歸零（正式交給孩子後請勿勾選）
          </label>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="btn-reset-sean">重設 Sean 當期進度</button>
            <button class="btn btn-secondary btn-sm" id="btn-reset-kadrian">重設 Kadrian 當期進度</button>
            <button class="btn btn-danger btn-sm" id="btn-reset-all">兩人當期進度歸零</button>
          </div>
        </div>
      `;
    }

    modalDialog.innerHTML = `
      <div class="modal-header">
        <h2>設定與學習紀錄</h2>
        <button class="btn btn-secondary btn-sm" id="settings-close">完成</button>
      </div>
      <div class="studio-tabs">
        <button class="studio-tab ${tab === 'scores' ? 'active' : ''}" data-tab="scores">學習成績總覽</button>
        <button class="studio-tab ${tab === 'api' ? 'active' : ''}" data-tab="api">AI 金鑰與真人語音</button>
        <button class="studio-tab ${tab === 'ipads' ? 'active' : ''}" data-tab="ipads">裝置、備份與重設</button>
      </div>
      <div>${body}</div>
    `;

    bindEvents();
  }

  function bindEvents() {
    modalDialog.querySelector('#settings-close')?.addEventListener('click', close);
    modalDialog.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tab = btn.dataset.tab;
        render();
      });
    });

    if (tab === 'scores') {
      modalDialog.querySelectorAll('[data-vk]').forEach((btn) => {
        btn.addEventListener('click', () => {
          viewKidId = btn.dataset.vk;
          render();
        });
      });
    } else if (tab === 'api') {
      // Auto-save immediately on any input/change so closing the modal never loses edits!
      ['#inp-key', '#inp-chat', '#sel-tts-model', '#sel-voice', '#inp-limit'].forEach((sel) => {
        modalDialog.querySelector(sel)?.addEventListener('change', () => {
          persistApiFieldsFromDom();
        });
      });

      modalDialog.querySelector('#btn-save-api')?.addEventListener('click', () => {
        persistApiFieldsFromDom(false);
        statusMsg = '✅ 設定已自動保存！';
        onToast('設定已儲存');
        render();
      });

      modalDialog.querySelector('#btn-test-conn')?.addEventListener('click', async () => {
        persistApiFieldsFromDom(false);
        const key = state.openrouter.apiKey;
        const model = state.openrouter.chatModel;
        statusMsg = '正在測試 OpenRouter 連線...';
        render();
        try {
          const reply = await testOpenRouterConnection(key, model, state);
          statusMsg = `✅ 連線成功（${reply}）`;
          playSfx('ok');
        } catch (err) {
          statusMsg = `❌ 連線失敗：${err.message}`;
        }
        render();
      });

      modalDialog.querySelector('#btn-test-voice')?.addEventListener('click', async () => {
        persistApiFieldsFromDom(false);
        const vId = state.openrouter.ttsVoice || 'coral';
        const vp = VOICE_PROFILES.find((x) => x.id === vId) || VOICE_PROFILES[0];
        statusMsg = `🔊 正在試聽 ${vp.label}...`;
        render();
        const t0 = performance.now();
        const res = await speakText(vp.sample, { state, voice: vId, rate: 1.0 });
        const sec = ((performance.now() - t0) / 1000).toFixed(2);
        const srcLabel =
          res.source === 'static-mp3'
            ? '離線真人 MP3'
            : res.source === 'openrouter-tts'
            ? `雲端專用語音 ${res.model || ''}`
            : res.source === 'cache'
            ? '本機快取'
            : `裝置語音（${res.error || '離線'}）`;
        statusMsg =
          res.source === 'aborted'
            ? '試聽已切換中斷，請再點一次試聽。'
            : `✅ 已播放 ${vp.label}（${srcLabel}・${sec} 秒）`;
        render();
      });

      modalDialog.querySelector('#btn-test-live-tts')?.addEventListener('click', async () => {
        persistApiFieldsFromDom(false);
        const vId = state.openrouter.ttsVoice || 'coral';
        const vp = VOICE_PROFILES.find((x) => x.id === vId) || VOICE_PROFILES[0];
        statusMsg = `🔊 正在測試雲端即時語音引擎（${state.openrouter.ttsModel}）...`;
        render();
        const t0 = performance.now();
        const res = await speakText('The ring has white ice.', { state, voice: vId, rate: 1.0, skipCache: true });
        const sec = ((performance.now() - t0) / 1000).toFixed(2);
        statusMsg =
          res.source === 'openrouter-tts'
            ? `✅ 雲端專用語音成功播放！（${res.model}・${vp.name}・${sec} 秒）`
            : res.source === 'aborted'
            ? '試聽已中斷，請再點一次。'
            : `⚠️ 雲端語音未成功（${res.error || '請確認 API Key 與網路'}），已暫用裝置語音。`;
        render();
      });

      modalDialog.querySelector('#btn-reset-usage')?.addEventListener('click', () => {
        state.openrouter.usageCount = 0;
        saveState(state);
        onToast('今日計數已重設為 0');
        render();
      });

      modalDialog.querySelector('#btn-clear-audio')?.addEventListener('click', async () => {
        await clearAudioCache();
        cacheCount = 0;
        onToast('已清除 AI 動態音檔快取');
        render();
      });
    } else if (tab === 'ipads') {
      modalDialog.querySelector('#btn-save-device')?.addEventListener('click', () => {
        state.deviceDefaultKid = modalDialog.querySelector('#sel-default-kid').value || null;
        saveState(state, { skipSync: true });
        onStateUpdated();
        onToast('此 iPad 預設設定已儲存');
      });

      modalDialog.querySelector('#btn-create-sync')?.addEventListener('click', async () => {
        const token = modalDialog.querySelector('#inp-gh-token')?.value.trim();
        if (!token) {
          syncStatusMsg = '請先貼上 GitHub Token（只勾選 gist 權限）';
          render();
          return;
        }
        syncBusy = true;
        syncStatusMsg = '正在建立家庭雲端同步金庫...';
        render();
        try {
          const { pairingCode } = await createFamilySyncGist(state, token);
          shownPairingCode = pairingCode;
          syncStatusMsg = '✅ 已建立並啟用雲端同步！請把下方配對碼複製到另一台 iPad。';
          playSfx('ok');
          if (onToast) onToast('雙 iPad 雲端同步已啟用！');
        } catch (err) {
          syncStatusMsg = `❌ ${err.message}`;
        } finally {
          syncBusy = false;
          render();
        }
      });

      modalDialog.querySelector('#btn-connect-pair')?.addEventListener('click', async () => {
        const code = modalDialog.querySelector('#inp-pair-code')?.value.trim();
        if (!code) {
          syncStatusMsg = '請先貼上配對碼（EESYNC1-...）';
          render();
          return;
        }
        syncBusy = true;
        syncStatusMsg = '正在連線並同步兩位孩子的最新進度...';
        render();
        try {
          await connectWithPairingCode(state, code);
          syncStatusMsg = '✅ 已成功連線並同步兩位孩子的最新星星與故事！';
          playSfx('ok');
          onStateUpdated();
          if (onToast) onToast('已完成跨 iPad 同步連線！');
        } catch (err) {
          syncStatusMsg = `❌ ${err.message}`;
        } finally {
          syncBusy = false;
          render();
        }
      });

      modalDialog.querySelector('#btn-sync-now')?.addEventListener('click', async () => {
        syncBusy = true;
        syncStatusMsg = '正在雙向同步中...';
        render();
        try {
          const res = await pullCloudSync(state, { force: true });
          await pushAllKidsToCloud(state);
          syncStatusMsg = res.error ? `⚠️ ${res.error}` : '✅ 已完成雙向同步！';
          if (!res.error) {
            playSfx('ok');
            onStateUpdated();
          }
        } finally {
          syncBusy = false;
          render();
        }
      });

      modalDialog.querySelector('#btn-copy-pair')?.addEventListener('click', () => {
        shownPairingCode = encodeSyncPairingCode(state.cloudSync.token, state.cloudSync.gistId);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(shownPairingCode).catch(() => {});
        }
        syncStatusMsg = '📋 已產生配對碼並複製到剪貼簿，可直接傳給另一台 iPad 貼上！';
        render();
      });

      modalDialog.querySelector('#btn-sync-disconnect')?.addEventListener('click', () => {
        if (!confirm('確定要中斷這台 iPad 的雲端同步嗎？（本機資料不會遺失）')) return;
        disconnectCloudSync(state);
        shownPairingCode = '';
        syncStatusMsg = '已中斷此裝置的雲端同步。';
        render();
      });

      const getResetOpts = () => ({
        clearAiReadings: !!modalDialog.querySelector('#chk-clear-ai-readings')?.checked,
        resetVault: !!modalDialog.querySelector('#chk-reset-vault-too')?.checked
      });

      modalDialog.querySelector('#btn-reset-sean')?.addEventListener('click', () => {
        const opts = getResetOpts();
        const msg = opts.resetVault
          ? '⚠️ 注意：你勾選了「連同星星時光金庫一併歸零」！確定要清除 Sean 的所有當期成績與金庫存款嗎？'
          : '確定要重設 Sean 的當期單元星數嗎？（Sean 的「星星時光金庫」歷史存款會 100% 保留！）';
        if (!confirm(msg)) return;
        resetKidProgress(state, 'sean', opts);
        if (isCloudSyncReady(state)) pushKidToCloud(state, 'sean').catch(() => {});
        onStateUpdated();
        playSfx('ok');
        onToast(opts.resetVault ? 'Sean 的當期進度與金庫已全部歸零' : 'Sean 當期進度已歸零（金庫星數已完整保留！）');
        render();
      });

      modalDialog.querySelector('#btn-reset-kadrian')?.addEventListener('click', () => {
        const opts = getResetOpts();
        const msg = opts.resetVault
          ? '⚠️ 注意：你勾選了「連同星星時光金庫一併歸零」！確定要清除 Kadrian 的所有當期成績與金庫存款嗎？'
          : '確定要重設 Kadrian 的當期單元星數嗎？（Kadrian 的「星星時光金庫」歷史存款會 100% 保留！）';
        if (!confirm(msg)) return;
        resetKidProgress(state, 'kadrian', opts);
        if (isCloudSyncReady(state)) pushKidToCloud(state, 'kadrian').catch(() => {});
        onStateUpdated();
        playSfx('ok');
        onToast(opts.resetVault ? 'Kadrian 的當期進度與金庫已全部歸零' : 'Kadrian 當期進度已歸零（金庫星數已完整保留！）');
        render();
      });

      modalDialog.querySelector('#btn-reset-all')?.addEventListener('click', () => {
        const opts = getResetOpts();
        const msg = opts.resetVault
          ? '⚠️ 確定要將兩位孩子的當期進度與「星星時光金庫」全部清空歸零嗎？'
          : '確定要將兩位孩子的當期單元地圖歸零嗎？（兩人的「星星時光金庫」歷史存款與 API Key 都會完整保留！）';
        if (!confirm(msg)) return;
        resetAllProgress(state, opts);
        if (isCloudSyncReady(state)) pushAllKidsToCloud(state).catch(() => {});
        onStateUpdated();
        playSfx('ok');
        onToast(opts.resetVault ? '全部進度與金庫已歸零' : '當期單元進度已歸零（金庫存款完整保留！）');
        render();
      });

      modalDialog.querySelector('#btn-export')?.addEventListener('click', () => {
        const safeCopy = {
          ...state,
          openrouter: { ...state.openrouter, apiKey: '' },
          cloudSync: { ...(state.cloudSync || {}), token: '' }
        };
        const blob = new Blob([JSON.stringify(safeCopy, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `english-studio-v5-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        onToast('備份檔已匯出（已自動隱藏金鑰與同步 Token）');
      });

      modalDialog.querySelector('#inp-import')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(reader.result);
            if (!imported?.kids?.sean || !imported?.kids?.kadrian) throw new Error('備份檔格式不符');
            const keepKey = state.openrouter.apiKey;
            const keepSync = state.cloudSync;
            Object.assign(state, imported);
            if (keepKey) state.openrouter.apiKey = keepKey;
            if (keepSync?.token) state.cloudSync = keepSync;
            saveState(state);
            onStateUpdated();
            onToast('學習紀錄與星星時光金庫已還原');
            render();
          } catch (err) {
            onToast(`匯入失敗：${err.message}`);
          }
        };
        reader.readAsText(file);
      });
    }
  }

  modalBackdrop.classList.remove('hidden');
  render();
  return close;
}
