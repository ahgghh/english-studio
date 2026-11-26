// =========================================================
// Everyday English Studio V2 — Minimal 3-Tab Settings & Scores
// Tab 1: Scores Overview | Tab 2: OpenRouter & TTS | Tab 3: iPad Sync & Backup
// =========================================================

import { UNITS } from './curriculum/units.js';
import { fetchSpeechModelsCatalog, resetSpeechApiProbe, testOpenRouterConnection } from './openrouter.js';
import {
  clearAudioCache,
  getAudioCacheCount,
  getKidTotalStars,
  getUnitScores,
  resetAllProgress,
  resetKidProgress,
  saveState
} from './storage.js';
import { playSfx, speakText } from './audio.js';

export function openPinGate({ state, modalBackdrop, modalDialog, onUnlocked }) {
  let entered = '';
  let errMsg = '';

  function close() {
    modalBackdrop.classList.add('hidden');
  }

  function render() {
    const dots = [0, 1, 2, 3]
      .map((i) => `<span class="pin-dot ${i < entered.length ? 'filled' : ''}"></span>`)
      .join('');

    modalDialog.innerHTML = `
      <div class="modal-header">
        <h2>家長設定驗證</h2>
        <button class="btn btn-secondary btn-sm" id="pin-close">關閉</button>
      </div>
      <div style="text-align:center;">
        <p style="margin:0; font-size:0.92rem; color:var(--ink-secondary);">
          請輸入 4 位數密碼（預設為 <strong>1234</strong>）
        </p>
        <div class="pin-dots">${dots}</div>
        ${errMsg ? `<div style="color:var(--danger); font-weight:700; font-size:0.88rem;">${errMsg}</div>` : ''}
        <div class="pin-pad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, '清除', 0, '⌫']
            .map((k) => `<button class="pin-key" data-pk="${k}">${k}</button>`)
            .join('')}
        </div>
      </div>
    `;

    modalDialog.querySelector('#pin-close')?.addEventListener('click', close);
    modalDialog.querySelectorAll('[data-pk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.pk;
        playSfx('tap');
        errMsg = '';
        if (k === '清除') entered = '';
        else if (k === '⌫') entered = entered.slice(0, -1);
        else if (entered.length < 4) {
          entered += k;
          if (entered.length === 4) {
            if (entered === (state.parentPin || '1234')) {
              onUnlocked();
              return;
            }
            playSfx('miss');
            errMsg = '密碼不符，請重新輸入。';
            entered = '';
          }
        }
        render();
      });
    });
  }

  modalBackdrop.classList.remove('hidden');
  render();
}

export function openSettingsModal({ state, activeKidId, modalBackdrop, modalDialog, onStateUpdated, onToast }) {
  let tab = 'api'; // default to api if no key yet, else scores
  if (state.openrouter.apiKey) tab = 'scores';
  let viewKidId = activeKidId || 'sean';
  let cacheCount = 0;
  let statusMsg = '';

  getAudioCacheCount().then((c) => {
    cacheCount = c;
    if (tab === 'api') render();
  });

  function close() {
    modalBackdrop.classList.add('hidden');
  }

  function render() {
    let body = '';

    if (tab === 'scores') {
      const kid = state.kids[viewKidId];
      const trickyEntries = Object.entries(kid.trickyItems || {})
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);

      const rowsHtml = UNITS.map((u) => {
        const sc = getUnitScores(kid, u.id);
        const fmt = (n) => (n > 0 ? `${n} ★` : '—');
        return `<tr>
          <td><strong>${u.code}</strong> ${u.title}</td>
          <td>${fmt(sc.sound)}</td>
          <td>${fmt(sc.spell)}</td>
          <td>${fmt(sc.speak)}</td>
          <td>${fmt(sc.read)}</td>
        </tr>`;
      }).join('');

      body = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
          <div class="segmented-tabs">
            <button class="seg-tab ${viewKidId === 'sean' ? 'active' : ''}" data-vk="sean">Sean</button>
            <button class="seg-tab ${viewKidId === 'kadrian' ? 'active' : ''}" data-vk="kadrian">Kadrian</button>
          </div>
          <div style="font-size:0.88rem; color:var(--ink-secondary); font-weight:600;">
            累積星數：<strong>${getKidTotalStars(kid)} ★</strong>｜累積練習：<strong>${(kid.practiceDays || []).length} 天</strong>｜已讀篇數：<strong>${Object.keys(kid.readingScores || {}).length} 篇</strong>
          </div>
        </div>

        ${
          trickyEntries.length
            ? `<div style="padding:12px 14px; border-radius:10px; background:var(--warn-soft); border:1px solid var(--warn-border); margin-bottom:16px; font-size:0.88rem;">
                 <strong>近期較常答錯的發音／拼字：</strong>
                 ${trickyEntries.map(([label, cnt]) => `${label} (${cnt})`).join('、')}
               </div>`
            : ''
        }

        <div style="overflow-x:auto;">
          <table class="score-table">
            <thead>
              <tr>
                <th>單元</th>
                <th>發音辨音</th>
                <th>單字拼寫</th>
                <th>開口跟讀</th>
                <th>閱讀聽力</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    } else if (tab === 'api') {
      body = `
        <div style="padding:12px 14px; border-radius:10px; background:var(--bg-subtle); font-size:0.88rem; color:var(--ink-secondary); margin-bottom:16px;">
          API Key 僅儲存在這台裝置本機瀏覽器中，不會上傳至 GitHub。建議至 OpenRouter 後台建立設定月上限（例如 US$5）的專用子金鑰。
        </div>

        <div class="form-group">
          <label>OpenRouter API Key</label>
          <input id="inp-key" type="password" class="form-input" value="${state.openrouter.apiKey || ''}" placeholder="sk-or-v1-..." autocomplete="off" />
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
          <div class="form-group">
            <label>多模態口說評分＆新短文模型</label>
            <input id="inp-chat" class="form-input" value="${state.openrouter.chatModel}" />
          </div>
          <div class="form-group">
            <label>真人感語音朗讀模型（TTS）</label>
            <input id="inp-tts" class="form-input" value="${state.openrouter.ttsModel}" list="tts-model-suggestions" />
            <datalist id="tts-model-suggestions">
              <option value="openai/gpt-4o-mini-tts-2025-12-15"></option>
              <option value="openai/gpt-audio-mini"></option>
              <option value="google/gemini-2.5-flash-tts"></option>
            </datalist>
          </div>
          <div class="form-group">
            <label>朗讀聲線</label>
            <select id="sel-voice" class="form-select">
              ${['coral', 'nova', 'alloy', 'shimmer', 'echo', 'sage', 'ash', 'verse'].map(
                (v) => `<option value="${v}" ${state.openrouter.ttsVoice === v ? 'selected' : ''}>${v}</option>`
              ).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>每日 API 呼叫上限（本機自訂安全閥，快取重播不計次）</label>
            <input id="inp-limit" type="number" class="form-input" value="${state.openrouter.dailyLimit}" min="20" max="2000" />
          </div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
          <button class="btn btn-primary btn-sm" id="btn-save-api">儲存設定</button>
          <button class="btn btn-secondary btn-sm" id="btn-test-conn">測試連線</button>
          <button class="btn btn-soft btn-sm" id="btn-test-voice">試聽真人感語音</button>
          <button class="btn btn-secondary btn-sm" id="btn-check-tts-models">查詢可用語音模型</button>
        </div>

        ${statusMsg ? `<div style="margin-top:12px; padding:10px 12px; border-radius:10px; background:var(--bg-page); border:1px solid var(--border); font-size:0.88rem; font-weight:600; color:var(--ink);">${statusMsg}</div>` : ''}

        <div style="margin-top:18px; padding:12px 14px; border-radius:10px; background:var(--bg-page); border:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <span style="font-size:0.86rem; color:var(--ink-secondary);">
            今日成功呼叫：${state.openrouter.usageCount} / ${state.openrouter.dailyLimit} 次｜已快取音檔：${cacheCount} 筆（重播不重複收費、不扣次數）
          </span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-secondary btn-sm" id="btn-reset-usage">重設今日計數</button>
            <button class="btn btn-secondary btn-sm" id="btn-clear-audio">清除音檔快取</button>
          </div>
        </div>
      `;
    } else if (tab === 'ipads') {
      body = `
        <div class="form-group">
          <label>這台平板啟動時的預設學習者</label>
          <select id="sel-default-kid" class="form-select">
            <option value="" ${!state.deviceDefaultKid ? 'selected' : ''}>每次顯示選擇畫面</option>
            <option value="sean" ${state.deviceDefaultKid === 'sean' ? 'selected' : ''}>直接進入 Sean</option>
            <option value="kadrian" ${state.deviceDefaultKid === 'kadrian' ? 'selected' : ''}>直接進入 Kadrian</option>
          </select>
        </div>

        <div class="form-group" style="max-width:220px;">
          <label>家長設定 4 位數密碼</label>
          <input id="inp-pin" class="form-input" maxlength="4" value="${state.parentPin}" />
        </div>

        <button class="btn btn-primary btn-sm" id="btn-save-device">儲存裝置設定</button>

        <hr style="border:none; border-top:1px solid var(--border); margin:20px 0;" />

        <div style="padding:16px; border-radius:12px; background:var(--bg-page); border:1px solid var(--border); margin-bottom:16px;">
          <strong style="font-size:0.95rem;">備份與還原學習紀錄</strong>
          <p style="font-size:0.84rem; color:var(--ink-secondary); margin:6px 0 12px;">
            匯出成 JSON 檔保存（自動移除 API Key 確保安全），換裝置時可隨時匯入。
          </p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="btn-export">匯出學習紀錄（JSON）</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              匯入備份檔
              <input type="file" id="inp-import" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>

        <div style="padding:16px; border-radius:12px; background:var(--danger-soft); border:1px solid var(--danger-border);">
          <strong style="font-size:0.95rem; color:var(--danger);">重設學習進度（測試完正式交給孩子前可用）</strong>
          <p style="font-size:0.84rem; color:var(--ink-secondary); margin:6px 0 12px;">
            歸零星數、各單元成績、閱讀紀錄與錯題統計；<strong>不會刪除</strong>你的 OpenRouter API Key 與已快取的真人語音檔。
          </p>
          <label style="display:inline-flex; align-items:center; gap:8px; font-size:0.86rem; color:var(--ink); margin-bottom:12px; cursor:pointer;">
            <input type="checkbox" id="chk-clear-ai-readings" />
            一併清除已收藏的 AI 生成短文
          </label>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="btn-reset-sean">只重設 Sean 進度</button>
            <button class="btn btn-secondary btn-sm" id="btn-reset-kadrian">只重設 Kadrian 進度</button>
            <button class="btn btn-danger btn-sm" id="btn-reset-all">全部進度歸零</button>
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
        <button class="studio-tab ${tab === 'api' ? 'active' : ''}" data-tab="api">OpenRouter 與語音</button>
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
      modalDialog.querySelector('#btn-save-api')?.addEventListener('click', () => {
        state.openrouter.apiKey = modalDialog.querySelector('#inp-key').value.trim();
        state.openrouter.chatModel = modalDialog.querySelector('#inp-chat').value.trim() || 'google/gemini-2.5-flash';
        state.openrouter.ttsModel = modalDialog.querySelector('#inp-tts').value.trim() || 'openai/gpt-4o-mini-tts';
        state.openrouter.ttsVoice = modalDialog.querySelector('#sel-voice').value;
        state.openrouter.dailyLimit = Math.max(20, Number(modalDialog.querySelector('#inp-limit').value) || 300);
        resetSpeechApiProbe();
        saveState(state);
        onStateUpdated();
        statusMsg = '設定已安全儲存在本機瀏覽器。';
        onToast('API 設定已儲存');
        render();
      });

      modalDialog.querySelector('#btn-test-conn')?.addEventListener('click', async () => {
        const key = modalDialog.querySelector('#inp-key').value.trim();
        const model = modalDialog.querySelector('#inp-chat').value.trim() || 'google/gemini-2.5-flash';
        statusMsg = '正在測試 OpenRouter 連線...';
        render();
        try {
          const reply = await testOpenRouterConnection(key, model);
          statusMsg = `連線成功（模型回覆：${reply}）`;
          playSfx('ok');
        } catch (err) {
          statusMsg = `連線失敗：${err.message}`;
        }
        render();
      });

      modalDialog.querySelector('#btn-test-voice')?.addEventListener('click', async () => {
        const key = modalDialog.querySelector('#inp-key').value.trim();
        if (!key) {
          onToast('請先貼上 OpenRouter API Key 再試聽');
          return;
        }
        state.openrouter.apiKey = key;
        state.openrouter.ttsModel =
          modalDialog.querySelector('#inp-tts').value.trim() || 'openai/gpt-4o-mini-tts-2025-12-15';
        state.openrouter.ttsVoice = modalDialog.querySelector('#sel-voice').value;
        resetSpeechApiProbe();
        saveState(state);
        statusMsg = '正在呼叫 OpenRouter 產生真人感語音...';
        render();
        const t0 = performance.now();
        const res = await speakText('Pass me the red pen, please.', {
          state,
          rate: 1.0,
          skipCache: true
        });
        const sec = ((performance.now() - t0) / 1000).toFixed(1);
        cacheCount = await getAudioCacheCount();
        if (res.source === 'openrouter-tts' || res.source === 'openrouter-audio') {
          statusMsg = `✅ 真人感語音播放成功（耗時 ${sec} 秒，通道：${res.source}；已快取，重播將為 0 秒延遲）`;
        } else {
          statusMsg = `❌ OpenRouter 語音失敗（耗時 ${sec} 秒），改播系統備援。錯誤：${res.error || '請確認金鑰與餘額'}`;
        }
        render();
      });

      modalDialog.querySelector('#btn-check-tts-models')?.addEventListener('click', async () => {
        const key = modalDialog.querySelector('#inp-key').value.trim();
        statusMsg = '正在查詢 OpenRouter 目前可用的語音模型清單...';
        render();
        try {
          const list = await fetchSpeechModelsCatalog(key);
          const ids = list.map((m) => m.id).slice(0, 10);
          statusMsg = ids.length
            ? `可用語音模型（前 ${ids.length} 個）：${ids.join(' 、 ')}`
            : 'OpenRouter /audio/speech/models 目前未回傳列表，可直接使用備援模型 openai/gpt-audio-mini。';
        } catch (err) {
          statusMsg = `查詢失敗：${err.message}（可直接將 TTS 模型改為 openai/gpt-audio-mini 使用原生語音串流）`;
        }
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
        onToast('已清除本機音檔快取');
        render();
      });
    } else if (tab === 'ipads') {
      modalDialog.querySelector('#btn-save-device')?.addEventListener('click', () => {
        state.deviceDefaultKid = modalDialog.querySelector('#sel-default-kid').value || null;
        const pin = modalDialog.querySelector('#inp-pin').value.trim();
        if (/^\d{4}$/.test(pin)) state.parentPin = pin;
        saveState(state);
        onStateUpdated();
        onToast('裝置設定已儲存');
      });

      const shouldClearAi = () => !!modalDialog.querySelector('#chk-clear-ai-readings')?.checked;

      modalDialog.querySelector('#btn-reset-sean')?.addEventListener('click', () => {
        if (!confirm('確定要歸零 Sean 的所有學習成績與紀錄嗎？（API Key 與語音快取會保留）')) return;
        resetKidProgress(state, 'sean', { clearAiReadings: shouldClearAi() });
        onStateUpdated();
        playSfx('ok');
        onToast('Sean 的學習進度已重設歸零');
        render();
      });

      modalDialog.querySelector('#btn-reset-kadrian')?.addEventListener('click', () => {
        if (!confirm('確定要歸零 Kadrian 的所有學習成績與紀錄嗎？（API Key 與語音快取會保留）')) return;
        resetKidProgress(state, 'kadrian', { clearAiReadings: shouldClearAi() });
        onStateUpdated();
        playSfx('ok');
        onToast('Kadrian 的學習進度已重設歸零');
        render();
      });

      modalDialog.querySelector('#btn-reset-all')?.addEventListener('click', () => {
        if (!confirm('確定要將 Sean 與 Kadrian 的所有測試進度全部歸零嗎？（API Key 與語音快取會保留）')) return;
        resetAllProgress(state, { clearAiReadings: shouldClearAi() });
        onStateUpdated();
        playSfx('ok');
        onToast('全部學習進度已重設歸零');
        render();
      });

      modalDialog.querySelector('#btn-export')?.addEventListener('click', () => {
        const safeCopy = { ...state, openrouter: { ...state.openrouter, apiKey: '' } };
        const blob = new Blob([JSON.stringify(safeCopy, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `english-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        onToast('備份檔已匯出（不含 API Key）');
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
            Object.assign(state, imported);
            if (keepKey) state.openrouter.apiKey = keepKey;
            saveState(state);
            onStateUpdated();
            onToast('學習紀錄已還原');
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
}
