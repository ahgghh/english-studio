// =========================================================
// Module 3: Speak & Score V3 (Anti-Shouting + True Blind AI Grading + Freeze-Proof)
// - Lv.1 starts gently with single words -> 2-word chunks -> 3-5 word sentences
// - Real-time clipping indicator prevents shouting exploit
// - Guaranteed try/finally + AbortController so recording UI can NEVER freeze!
// =========================================================

import { getUnitSpeakItems } from '../curriculum/units.js';
import { evaluateSpeechStrict, generateFreshPracticeSet } from '../openrouter.js';
import {
  playSfx,
  prebakeAudioBatch,
  prefetchTextAudio,
  speakText,
  startMicRecording,
  triggerStarCelebration
} from '../audio.js';
import { recordTrickyItem, recordUnitSkillScore } from '../storage.js';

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
  { state, kid, unit, customItems = null, renderStarsHtml, onWordTap, onFinishUnitSkill, onNextSkill, onToast }
) {
  const level = kid.level || 'lv1';
  const voice = kid.voice || 'coral';
  const items = customItems?.length ? customItems : getUnitSpeakItems(unit, level);
  const bestStarsPerItem = new Array(items.length).fill(0);

  let idx = 0;
  let isRecording = false;
  let isEvaluating = false;
  let liveClipWarning = false;
  let activeRecorder = null;
  let evalAbortCtrl = null;
  let lastRecordingUrl = null;
  let lastResult = null;
  let isGeneratingAi = false;
  let finished = false;
  let finalScore = null;

  function revokeRecordingUrl() {
    if (lastRecordingUrl) {
      try {
        URL.revokeObjectURL(lastRecordingUrl);
      } catch {}
      lastRecordingUrl = null;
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
    evalAbortCtrl = new AbortController();
    render();

    try {
      // Hard 1.5s race on stop() so hardware mic release can NEVER deadlock
      const rec = await Promise.race([
        recorderToStop.stop(),
        new Promise((resolve) => setTimeout(() => resolve(null), 1500))
      ]);

      if (!document.body.contains(container)) return;

      revokeRecordingUrl();
      if (rec?.objectUrl) lastRecordingUrl = rec.objectUrl;

      const res = await evaluateSpeechStrict({
        state,
        expectedSentence: item.text,
        audioBase64: rec?.base64 || '',
        acousticMetrics: rec?.metrics || null,
        signal: evalAbortCtrl.signal
      });

      if (!document.body.contains(container) || res?.aborted) return;

      lastResult = res;
      bestStarsPerItem[idx] = Math.max(bestStarsPerItem[idx], res.stars);

      if (res.stars === 5) {
        playSfx('star5');
      } else if (res.stars >= 3) {
        playSfx('ok');
      } else {
        playSfx('miss');
        if (res.trickySound) recordTrickyItem(state, kid.id, res.trickySound, 1);
        else if (item.focus?.[0]) recordTrickyItem(state, kid.id, `口說：${item.focus[0]}`, 1);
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

  async function handleGenerateAiSpeak() {
    if (isGeneratingAi || isRecording || isEvaluating) return;
    isGeneratingAi = true;
    render();
    try {
      const fresh = await generateFreshPracticeSet({ state, unit, level });
      if (!Array.isArray(fresh.speakItems) || !fresh.speakItems.length) {
        throw new Error('AI 未回傳口說題目，請再試一次');
      }
      await prebakeAudioBatch(
        fresh.speakItems.map((s) => s.text),
        { state, voice, timeoutMs: 6500 }
      );
      revokeRecordingUrl();
      playSfx('ok');
      if (onToast) onToast('AI 已生成一組新的跟讀題目並備妥真人示範音！');
      renderSpeakScore(container, {
        state,
        kid,
        unit,
        customItems: fresh.speakItems,
        renderStarsHtml,
        onWordTap,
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
      const avg = (
        bestStarsPerItem.reduce((a, b) => a + b, 0) / Math.max(1, items.length)
      ).toFixed(1);

      container.innerHTML = `
        <div class="stage-wrap">
          <div class="card practice-card">
            <div style="font-size:0.86rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜開口跟讀測驗結算</div>
            <h2 style="margin:0;">本次口說成績</h2>
            <div>${renderStarsHtml(finalScore.earned, 'lg')}</div>
            <div style="font-size:1.08rem; font-weight:700;">
              平均 ${avg} / 5 顆星（本輪獲得 ${finalScore.earned} 顆星${finalScore.improved ? '・刷新單元紀錄！' : ''}）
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
            <div style="width:100%; max-width:560px; text-align:left; border:1px solid var(--border); border-radius:12px; padding:12px 16px;">
              ${items
                .map(
                  (it, i) => `<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 0; ${
                    i < items.length - 1 ? 'border-bottom:1px solid var(--border);' : ''
                  }">
                    <span style="font-family:var(--font-en); font-weight:600;">${it.text}</span>
                    <span>${renderStarsHtml(bestStarsPerItem[i], 'sm')}</span>
                  </div>`
                )
                .join('')}
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
              <button class="btn btn-secondary" id="btn-retry-speak-all">重新挑戰刷 5 顆星</button>
              <button class="btn btn-soft" id="btn-ai-speak-end" ${isGeneratingAi ? 'disabled' : ''}>
                ${isGeneratingAi ? 'AI 出題中...' : '✨ AI 再出一組新跟讀題'}
              </button>
              <button class="btn btn-primary" id="btn-go-reading">前往下一步：日常閱讀與聽力 →</button>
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
          renderStarsHtml,
          onWordTap,
          onFinishUnitSkill,
          onNextSkill,
          onToast
        });
      });
      container.querySelector('#btn-ai-speak-end')?.addEventListener('click', handleGenerateAiSpeak);
      container.querySelector('#btn-go-reading')?.addEventListener('click', () => {
        revokeRecordingUrl();
        onNextSkill('read');
      });
      return;
    }

    const item = items[idx];
    const pct = Math.round(((idx + (bestStarsPerItem[idx] > 0 ? 1 : 0)) / items.length) * 100);
    const hasOpenRouterKey = !!state.openrouter.apiKey;

    const engineBadge = hasOpenRouterKey
      ? '評分引擎：AI 雙階段盲聽音素檢測 ＋ 防大吼破音保護（誠實評分、不腦補放水）'
      : '提醒：請點上方「解鎖雲端 AI」輸入 4 位數家庭密碼（每台 iPad 只需一次），即可啟用真實盲聽發音評分。';

    let resultHtml = '';
    if (lastResult) {
      const panelCls = lastResult.stars >= 4 ? 'good' : lastResult.stars === 3 ? 'retry' : 'low';
      const diffHtml = (lastResult.wordResults || [])
        .map((w) => `<span class="diff-chip ${w.matched ? 'hit' : 'miss'}">${w.word}</span>`)
        .join('');

      resultHtml = `
        <div class="result-panel ${panelCls}">
          <div style="margin-bottom:6px;">${renderStarsHtml(lastResult.stars, 'lg')}</div>
          <div style="font-weight:800; font-size:1.08rem;">本次得分：${lastResult.stars} / 5 顆星</div>
          <div class="word-diff-row">${diffHtml}</div>
          <div style="font-size:0.94rem; font-weight:600; color:var(--ink); margin-top:6px;">
            ${lastResult.feedbackZh}
          </div>
          <div style="font-size:0.84rem; color:var(--ink-secondary); margin-top:6px;">
            系統盲聽結果：${lastResult.heardText ? `“${lastResult.heardText}”` : '（未收到清晰語音）'}
          </div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
            ${lastRecordingUrl ? `<button class="btn btn-secondary btn-sm" id="btn-play-mine">重聽我的錄音</button>` : ''}
            <button class="btn btn-soft btn-sm" id="btn-re-record">再唸一次衝 5★</button>
            <button class="btn btn-primary btn-sm" id="btn-speak-next">
              ${idx + 1 >= items.length ? '存入星星並計算總成績 →' : '下一題 →'}
            </button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header">
          <div>
            <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜3. 開口跟讀與測驗（${level.toUpperCase()}）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>題數進度</span>
              <span>${idx + 1} / ${items.length}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <button class="btn btn-soft btn-sm" id="btn-top-ai-speak" ${isGeneratingAi || isRecording || isEvaluating ? 'disabled' : ''}>
            ${isGeneratingAi ? 'AI 出題中...' : '✨ AI 出新題'}
          </button>
        </div>

        <div class="cue-box">
          <strong>${engineBadge}</strong><br />
          <span style="font-size:0.86rem; color:var(--ink-secondary);">像平常說話一樣溫和清楚唸即可（大吼破音會被扣到 1★ 喔）；點任何英文單字可看音素拆解。</span>
        </div>

        <div class="parent-tip-strip"><strong>陪練提示</strong><span>先聽 1 次示範，請孩子用自然音量清楚唸出母音與尾音；若遇到紅框字可點開看嘴型提示再挑戰。</span></div>

        <div class="card practice-card">
          <div class="speak-sentence-display">${tokenizeClickable(item.text, item.focus)}</div>
          <div style="font-size:0.96rem; color:var(--ink-secondary); font-weight:600;">${item.zh}</div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-secondary" id="btn-speak-demo" ${isRecording ? 'disabled' : ''}>示範 1.0x</button>
            <button class="btn btn-secondary" id="btn-speak-slow" ${isRecording ? 'disabled' : ''}>0.75x 慢速</button>
            <button class="btn btn-secondary" id="btn-speak-xslow" ${isRecording ? 'disabled' : ''}>0.5x 超慢速</button>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:10px; margin-top:4px;">
            <button class="mic-btn ${isRecording ? 'recording' : ''}" id="btn-mic-toggle" ${isEvaluating ? 'disabled' : ''} aria-label="錄音">
              ${isEvaluating ? '…' : isRecording ? '■' : '●'}
            </button>
            <div id="speak-status-line" style="font-size:0.9rem; font-weight:700; color:${isRecording ? 'var(--danger)' : 'var(--ink-secondary)'};">
              ${
                isEvaluating
                  ? 'AI 正在盲聽比對你的發音細節...'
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
    container.querySelector('#btn-top-ai-speak')?.addEventListener('click', handleGenerateAiSpeak);

    container.querySelectorAll('[data-xray]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isRecording) onWordTap(el.dataset.xray);
      });
    });

    container.querySelector('#btn-speak-demo')?.addEventListener('click', () => {
      speakText(item.text, { state, voice, rate: 1.0 });
    });
    container.querySelector('#btn-speak-slow')?.addEventListener('click', () => {
      speakText(item.text, { state, voice, rate: 0.75 });
    });
    container.querySelector('#btn-speak-xslow')?.addEventListener('click', () => {
      speakText(item.text, { state, voice, rate: 0.5 });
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
      if (lastRecordingUrl) {
        const a = new Audio(lastRecordingUrl);
        a.play().catch(() => {});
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
            speakText(items[idx].text, { state, voice, rate: 1.0 });
            if (items[idx + 1]) prefetchTextAudio(items[idx + 1].text, { state, voice }).catch(() => {});
          }
        }, 200);
      } else {
        revokeRecordingUrl();
        const avgStars = Math.round(
          bestStarsPerItem.reduce((a, b) => a + b, 0) / Math.max(1, items.length)
        );
        const earned = Math.max(1, avgStars);
        finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'speak', earned, { unitCode: unit.code });
        finished = true;
        playSfx(finalScore.vaultReceipt?.newlyUnlocked?.length ? 'milestone' : earned === 5 ? 'star5' : 'vault');
        onFinishUnitSkill();
        render();
        triggerStarCelebration({ stars: earned, vaultReceipt: finalScore.vaultReceipt });
      }
    });
  }

  render();
  setTimeout(() => {
    if (document.body.contains(container) && items[0]) {
      speakText(items[0].text, { state, voice, rate: 1.0 });
    }
  }, 200);
}
