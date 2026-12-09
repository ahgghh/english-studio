// =========================================================
// Module 3: Speak & Score V5 (Synced with Unit Level + Active 12-Word Batch)
// - Separates network errors (direct re-submit without re-recording) from shout/silent 0★
// - Overlap-free recording playback + strict mic hardware cleanup on unmount
// - Progress-Delta Star System v2 + Unit+Level Mastery Bonus (+2★)
// =========================================================

import { getUnitSpeakItems } from '../curriculum/units.js';
import { evaluateSpeechStrict } from '../openrouter.js';
import {
  playRecordingBlobUrl,
  playSfx,
  prefetchTextAudio,
  speakText,
  startMicRecording,
  stopSpeaking,
  triggerStarCelebration
} from '../audio.js';
import {
  markWordHeard,
  markWordTricky,
  recordTrickyItem,
  recordUnitSkillScore
} from '../storage.js';

function tokenizeClickable(sentence, focusWords = []) {
  const focusSet = new Set((focusWords || []).map((w) => w.toLowerCase()));
  return (sentence || '')
    .split(/(\s+)/)
    .map((part) => {
      if (!part.trim()) return part;
      const clean = part.toLowerCase().replace(/[^a-z]/g, '');
      if (!clean) return part;
      return `<span class="xray-word ${focusSet.has(clean) ? 'focus-word' : ''}" data-xray="${clean}">${part}</span>`;
    })
    .join('');
}

export function renderSpeakScore(
  container,
  {
    state,
    kid,
    unit,
    level = 'lv1',
    activePack = null,
    renderStarsHtml,
    onWordTap,
    onFinishUnitSkill,
    onNextSkill,
    onUpgradeLevel,
    onToast
  }
) {
  const getVoice = () => kid.voice || 'coral';
  const items = activePack?.speakItems?.length ? activePack.speakItems : getUnitSpeakItems(unit, level);
  const batchLabel = activePack?.batchLabel || '課本標準 12 字';
  const batchId = activePack?.batchId || 'builtin';
  const bestStarsPerItem = new Array(items.length).fill(0);

  let idx = 0;
  let isRecording = false;
  let isEvaluating = false;
  let liveClipWarning = false;
  let activeRecorder = null;
  let evalAbortCtrl = null;
  let lastRecPayload = null; // { base64, metrics, objectUrl }
  let lastResult = null;
  let finished = false;
  let finalScore = null;
  let introTimer = null;

  function revokeRecordingUrl() {
    if (lastRecPayload?.objectUrl) {
      try {
        URL.revokeObjectURL(lastRecPayload.objectUrl);
      } catch {}
    }
    lastRecPayload = null;
  }

  async function runEvaluationOnPayload(item, payload) {
    isEvaluating = true;
    evalAbortCtrl = new AbortController();
    render();

    try {
      const res = await evaluateSpeechStrict({
        state,
        expectedSentence: item.text,
        audioBase64: payload?.base64 || '',
        acousticMetrics: payload?.metrics || null,
        signal: evalAbortCtrl.signal
      });

      if (!document.body.contains(container) || res?.aborted) return;

      lastResult = res;
      if (!res.isNetworkError && typeof res.stars === 'number') {
        bestStarsPerItem[idx] = Math.max(bestStarsPerItem[idx], res.stars);

        (res.wordResults || []).forEach((wr) => {
          const cleanW = String(wr.word || '').toLowerCase().replace(/[^a-z]/g, '');
          if (!cleanW) return;
          if (wr.matched) {
            markWordHeard(state, kid.id, cleanW);
            markWordTricky(state, kid.id, cleanW, false);
          } else {
            markWordTricky(state, kid.id, cleanW, true);
          }
        });

        if (res.stars === 5) {
          playSfx('star5');
        } else if (res.stars >= 3) {
          playSfx('ok');
        } else {
          playSfx('miss');
          if (res.trickySound) recordTrickyItem(state, kid.id, res.trickySound, 1);
          else if (item.focus?.[0]) recordTrickyItem(state, kid.id, `口說：${item.focus[0]}`, 1);
        }
      } else if (res.isNetworkError) {
        playSfx('miss');
      }
    } catch (err) {
      if (onToast) onToast(`評分提示：${err?.message || '請再試一次'}`);
    } finally {
      isRecording = false;
      isEvaluating = false;
      evalAbortCtrl = null;
      if (document.body.contains(container)) render();
    }
  }

  async function stopAndEvaluate(item) {
    if (!activeRecorder) {
      isRecording = false;
      isEvaluating = false;
      render();
      return;
    }

    const recorderToStop = activeRecorder;
    activeRecorder = null;
    isRecording = false;
    isEvaluating = true;
    liveClipWarning = false;
    render();

    try {
      const rec = await Promise.race([
        recorderToStop.stop(),
        new Promise((resolve) => setTimeout(() => resolve(null), 1500))
      ]);
      if (!document.body.contains(container)) return;

      revokeRecordingUrl();
      if (rec) {
        lastRecPayload = {
          base64: rec.base64 || '',
          metrics: rec.metrics || null,
          objectUrl: rec.objectUrl || null
        };
      }
      await runEvaluationOnPayload(item, lastRecPayload);
    } catch (err) {
      isRecording = false;
      isEvaluating = false;
      if (onToast) onToast(`錄音提示：${err?.message || '請再試一次'}`);
      if (document.body.contains(container)) render();
    }
  }

  function render() {
    const lvlBadge = level.toUpperCase();

    if (finished && finalScore) {
      const receipt = finalScore.vaultReceipt;
      const mb = finalScore.masteryBonus;
      const avg = (
        bestStarsPerItem.reduce((a, b) => a + b, 0) / Math.max(1, items.length)
      ).toFixed(1);
      const nextLevelId = level === 'lv1' ? 'lv2' : level === 'lv2' ? 'lv3' : null;
      const nextLevelLabel = nextLevelId === 'lv2' ? 'Lv.2 進階詞組' : 'Lv.3 挑戰詞組';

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
            這關你已經拿過最高 <strong>${finalScore.best} ★</strong> 囉！這次開口練習超紮實；想賺新星星可以挑戰下一階或換 AI 新詞組！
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
            <div class="step-eyebrow-pill">${unit.code}・${lvlBadge}・${batchLabel}｜開口挑戰完成</div>
            <h2 style="margin:0;">🎉 完成本階三步闖關！</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.08rem; font-weight:700;">
              口說平均 ${avg} / 5 顆星（本輪獲得 ${finalScore.earned} 顆星${
        finalScore.improved ? `・刷新 ${lvlBadge} 紀錄！` : ''
      }）
            </div>
            ${statusBanner}
            ${masteryBanner}
            <div style="width:100%; max-width:560px; text-align:left; border:1px solid var(--border); border-radius:14px; padding:12px 16px; background:var(--bg-page);">
              ${items
                .map(
                  (it, i) => `<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 0; ${
                    i < items.length - 1 ? 'border-bottom:1px solid var(--border);' : ''
                  }">
                    <span style="font-family:var(--font-en); font-weight:700;">${it.text}</span>
                    <span>${renderStarsHtml(bestStarsPerItem[i], 'sm')}</span>
                  </div>`
                )
                .join('')}
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:6px;">
              <button class="btn btn-secondary" id="btn-retry-speak-all">重新挑戰刷 5★</button>
              <button class="btn btn-soft" id="btn-finish-unit">返回單元單字牆（可按 ✨ AI 換新 12 詞）</button>
              ${
                nextLevelId && typeof onUpgradeLevel === 'function'
                  ? `<button class="btn btn-primary" id="btn-upgrade-lvl">🚀 升級挑戰 ${nextLevelLabel} →</button>`
                  : `<button class="btn btn-primary" id="btn-back-map">完成本單元・回課程總覽 →</button>`
              }
            </div>
          </div>
        </div>
      `;
      container.querySelector('#btn-retry-speak-all')?.addEventListener('click', () => {
        revokeRecordingUrl();
        renderSpeakScore(container, {
          state,
          kid,
          unit,
          level,
          activePack,
          renderStarsHtml,
          onWordTap,
          onFinishUnitSkill,
          onNextSkill,
          onUpgradeLevel,
          onToast
        });
      });
      container.querySelector('#btn-finish-unit')?.addEventListener('click', () => {
        revokeRecordingUrl();
        onNextSkill('unit');
      });
      container.querySelector('#btn-upgrade-lvl')?.addEventListener('click', () => {
        revokeRecordingUrl();
        onUpgradeLevel(nextLevelId);
      });
      container.querySelector('#btn-back-map')?.addEventListener('click', () => {
        revokeRecordingUrl();
        onNextSkill('home');
      });
      return;
    }

    const item = items[idx];
    const pct = Math.round(((idx + (bestStarsPerItem[idx] > 0 ? 1 : 0)) / items.length) * 100);
    const hasOpenRouterKey = !!state.openrouter.apiKey;

    const engineBadge = hasOpenRouterKey
      ? '🎙️ 用平常說話的音量清楚唸出來，點畫面上的英文單字可看發音動作提示。'
      : '🔐 請點上方「解鎖 AI」輸入 4 位數家庭密碼，即可啟用發音評分。';

    let resultHtml = '';
    if (lastResult) {
      const isNetErr = !!lastResult.isNetworkError;
      const isBlockedZero = !isNetErr && lastResult.stars === 0;
      const panelCls = isNetErr ? 'retry' : lastResult.stars >= 4 ? 'good' : lastResult.stars === 3 ? 'retry' : 'low';
      const diffHtml = (lastResult.wordResults || [])
        .map((w) => `<span class="diff-chip ${w.matched ? 'hit' : 'miss'}">${w.word}</span>`)
        .join('');

      resultHtml = `
        <div class="result-panel ${panelCls}">
          ${
            isNetErr
              ? `<div style="font-weight:800; font-size:1.05rem; margin-bottom:6px;">📡 連線暫時中斷（尚未計分）</div>`
              : `<div style="margin-bottom:6px;">${renderStarsHtml(lastResult.stars, 'lg')}</div>
                 <div style="font-weight:800; font-size:1.08rem;">本次得分：${lastResult.stars} / 5 顆星${isBlockedZero ? '（需重新唸一次喔）' : ''}</div>
                 <div class="word-diff-row">${diffHtml}</div>`
          }
          <div style="font-size:0.95rem; font-weight:600; color:var(--ink); margin-top:6px;">
            ${lastResult.feedbackZh}
          </div>
          ${
            !isNetErr
              ? `<div style="font-size:0.84rem; color:var(--ink-secondary); margin-top:6px;">
                   系統聽到：${lastResult.heardText ? `“${lastResult.heardText}”` : '（未收到清晰語音）'}
                 </div>`
              : ''
          }
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
            ${lastRecPayload?.objectUrl ? `<button class="btn btn-secondary btn-sm" id="btn-play-mine">重聽我的錄音</button>` : ''}
            ${
              isNetErr && lastRecPayload?.base64
                ? `<button class="btn btn-primary btn-sm" id="btn-retry-eval">🔄 重送剛才錄音（免重唸）</button>`
                : ''
            }
            <button class="btn ${isBlockedZero ? 'btn-primary' : 'btn-soft'} btn-sm" id="btn-re-record">
              ${isBlockedZero ? '🎙️ 用正常音量重新唸一次' : isNetErr ? '重新錄音' : '再唸一次衝 5★'}
            </button>
            ${
              !isBlockedZero && !isNetErr
                ? `<button class="btn btn-primary btn-sm" id="btn-speak-next">
                     ${idx + 1 >= items.length ? '記錄星星並看總成績 →' : '下一題 →'}
                   </button>`
                : ''
            }
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header">
          <div>
            <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">${unit.code}｜STEP 03 開口挑戰（${lvlBadge}・${batchLabel}）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>題數進度</span>
              <span>${idx + 1} / ${items.length}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="cue-box">
          <strong>${engineBadge}</strong>
        </div>

        <div class="parent-tip-strip"><strong>陪練提示</strong><span>先聽 1 次示範，請孩子用自然音量清楚唸出母音與尾音；若遇到紅框字可點開看嘴型提示再挑戰。</span></div>

        <div class="card practice-card">
          <div class="speak-sentence-display">${tokenizeClickable(item.text, item.focus)}</div>
          <div style="font-size:0.98rem; color:var(--ink-secondary); font-weight:600;">${item.zh}</div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-secondary" id="btn-speak-demo" ${isRecording ? 'disabled' : ''}>🔊 示範 1.0x</button>
            <button class="btn btn-secondary" id="btn-speak-slow" ${isRecording ? 'disabled' : ''}>0.75x 慢速</button>
            <button class="btn btn-secondary" id="btn-speak-xslow" ${isRecording ? 'disabled' : ''}>0.5x 超慢速</button>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:10px; margin-top:4px;">
            <button class="mic-btn ${isRecording ? 'recording' : ''}" id="btn-mic-toggle" ${isEvaluating ? 'disabled' : ''} aria-label="錄音">
              ${isEvaluating ? '…' : isRecording ? '■' : '●'}
            </button>
            <div id="speak-status-line" style="font-size:0.92rem; font-weight:700; color:${isRecording ? 'var(--danger)' : 'var(--ink-secondary)'};">
              ${
                isEvaluating
                  ? 'AI 正在仔細聽你的發音細節...'
                  : isRecording
                  ? liveClipWarning
                    ? '⚠️ 聲音太大快破音囉！請放輕一點清楚唸'
                    : '錄音中——溫和清楚唸完後，再點一下停止'
                  : '點一下圓鈕開始錄音'
              }
            </div>
            <div class="volume-bar"><div class="volume-bar-fill" id="speak-vol-fill"></div></div>
            ${
              isEvaluating
                ? `<button class="btn btn-secondary btn-sm" id="btn-cancel-eval">取消並重錄</button>`
                : ''
            }
          </div>

          ${resultHtml}
        </div>
      </div>
    `;

    bindEvents(item);
  }

  function bindEvents(item) {
    container.querySelectorAll('[data-xray]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isRecording) onWordTap(el.dataset.xray);
      });
    });

    container.querySelector('#btn-speak-demo')?.addEventListener('click', () => {
      speakText(item.text, { state, voice: getVoice(), rate: 1.0 });
    });
    container.querySelector('#btn-speak-slow')?.addEventListener('click', () => {
      speakText(item.text, { state, voice: getVoice(), rate: 0.75 });
    });
    container.querySelector('#btn-speak-xslow')?.addEventListener('click', () => {
      speakText(item.text, { state, voice: getVoice(), rate: 0.5 });
    });

    container.querySelector('#btn-cancel-eval')?.addEventListener('click', () => {
      if (evalAbortCtrl) {
        try {
          evalAbortCtrl.abort();
        } catch {}
      }
      isEvaluating = false;
      render();
    });

    container.querySelector('#btn-retry-eval')?.addEventListener('click', () => {
      if (lastRecPayload?.base64 && !isEvaluating) {
        runEvaluationOnPayload(item, lastRecPayload);
      }
    });

    container.querySelector('#btn-mic-toggle')?.addEventListener('click', async () => {
      if (isEvaluating) return;
      if (!isRecording) {
        try {
          isRecording = true;
          liveClipWarning = false;
          lastResult = null;
          revokeRecordingUrl();
          render();
          activeRecorder = await startMicRecording({
            maxSeconds: 7.5,
            onLevel: (pct, isClipping) => {
              const bar = container.querySelector('#speak-vol-fill');
              if (bar) {
                bar.style.width = `${pct}%`;
                bar.style.background = isClipping ? 'var(--danger)' : 'var(--primary)';
              }
              if (isClipping && !liveClipWarning) {
                liveClipWarning = true;
                const st = container.querySelector('#speak-status-line');
                if (st) st.textContent = '⚠️ 聲音太大快破音囉！請放輕一點清楚唸';
              }
            },
            onAutoStop: () => {
              if (isRecording && activeRecorder) stopAndEvaluate(item);
            }
          });
        } catch (err) {
          isRecording = false;
          activeRecorder = null;
          if (onToast) onToast(err.message);
          render();
        }
      } else {
        await stopAndEvaluate(item);
      }
    });

    container.querySelector('#btn-play-mine')?.addEventListener('click', () => {
      if (lastRecPayload?.objectUrl) {
        playRecordingBlobUrl(lastRecPayload.objectUrl);
      }
    });

    container.querySelector('#btn-re-record')?.addEventListener('click', () => {
      lastResult = null;
      render();
    });

    container.querySelector('#btn-speak-next')?.addEventListener('click', () => {
      if (idx + 1 < items.length) {
        idx += 1;
        lastResult = null;
        revokeRecordingUrl();
        render();
        setTimeout(() => {
          if (document.body.contains(container)) {
            const v = getVoice();
            speakText(items[idx].text, { state, voice: v, rate: 1.0 });
            if (items[idx + 1]) prefetchTextAudio(items[idx + 1].text, { state, voice: v }).catch(() => {});
          }
        }, 200);
      } else {
        revokeRecordingUrl();
        const avgStars = Math.round(
          bestStarsPerItem.reduce((a, b) => a + b, 0) / Math.max(1, items.length)
        );
        const earned = Math.max(0, Math.min(5, avgStars));
        finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'speak', earned, {
          unitCode: unit.code,
          level,
          batchLabel,
          batchId
        });
        finished = true;
        playSfx(
          finalScore.masteryBonus || finalScore.vaultReceipt?.newlyUnlocked?.length
            ? 'milestone'
            : earned === 5
            ? 'star5'
            : 'vault'
        );
        if (onFinishUnitSkill) onFinishUnitSkill();
        render();
        if (finalScore.delta > 0 || finalScore.masteryBonus) {
          triggerStarCelebration({
            stars: Math.max(earned, finalScore.masteryBonus ? 5 : earned),
            vaultReceipt: finalScore.vaultReceipt || finalScore.masteryBonus?.receipt
          });
        }
      }
    });
  }

  render();
  introTimer = setTimeout(() => {
    if (document.body.contains(container) && items[0]) {
      speakText(items[0].text, { state, voice: getVoice(), rate: 1.0 });
    }
  }, 200);

  return function cleanup() {
    if (introTimer) clearTimeout(introTimer);
    if (evalAbortCtrl) {
      try {
        evalAbortCtrl.abort();
      } catch {}
    }
    if (activeRecorder) {
      try {
        activeRecorder.abort?.();
      } catch {}
      activeRecorder = null;
    }
    revokeRecordingUrl();
    stopSpeaking();
  };
}
