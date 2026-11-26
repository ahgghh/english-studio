// =========================================================
// Module 3: Speak & Score (Real, Honest 1-5 Star Verification)
// Word-by-word green/red breakdown; zero fake encouragement!
// =========================================================

import { evaluateSpeechStrict } from '../openrouter.js';
import { playSfx, prefetchTextAudio, speakText, startMicRecording } from '../audio.js';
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
  { state, kid, unit, renderStarsHtml, onWordTap, onFinishUnitSkill, onNextSkill, onToast }
) {
  const items = unit.speakItems || [];
  const bestStarsPerItem = new Array(items.length).fill(0);

  let idx = 0;
  let isRecording = false;
  let isEvaluating = false;
  let activeRecorder = null;
  let lastRecordingUrl = null;
  let lastResult = null; // { stars, heardText, wordResults, feedbackZh, source }
  let finished = false;
  let finalScore = null;

  const hasBrowserSpeechRec = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const hasOpenRouterKey = !!state.openrouter.apiKey;

  function render() {
    if (finished && finalScore) {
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
              平均 ${avg} / 5 顆星（紀錄：${finalScore.earned} 顆星${finalScore.improved ? '・新紀錄' : ''}）
            </div>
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
              <button class="btn btn-primary" id="btn-go-reading">前往下一步：日常閱讀與聽力 →</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#btn-retry-speak-all')?.addEventListener('click', () => {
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
      container.querySelector('#btn-go-reading')?.addEventListener('click', () => onNextSkill('read'));
      return;
    }

    const item = items[idx];
    const pct = Math.round(((idx + (bestStarsPerItem[idx] > 0 ? 1 : 0)) / items.length) * 100);

    const engineBadge = hasOpenRouterKey
      ? '評分引擎：OpenRouter 多模態 AI 真實語音聆聽'
      : hasBrowserSpeechRec
      ? '評分引擎：本機即時逐字語音比對（填入 OpenRouter Key 可升級細部發音評分）'
      : '提醒：此瀏覽器未支援離線語音辨識，請至「設定」填入 OpenRouter API Key 啟用真實口說評分。';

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
            系統聽到：${lastResult.heardText ? `“${lastResult.heardText}”` : '（未收到清晰語音）'}
          </div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:14px;">
            ${lastRecordingUrl ? `<button class="btn btn-secondary btn-sm" id="btn-play-mine">重聽我的錄音</button>` : ''}
            <button class="btn btn-soft btn-sm" id="btn-re-record">再唸一次衝高分</button>
            <button class="btn btn-primary btn-sm" id="btn-speak-next">
              ${idx + 1 >= items.length ? '完成並計算總成績 →' : '下一句 →'}
            </button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="stage-wrap">
        <div class="stage-header">
          <div>
            <div style="font-size:0.8rem; font-weight:700; color:var(--ink-muted);">${unit.code}｜3. 開口跟讀與測驗（真實 1–5 顆星）</div>
            <h2 style="margin:2px 0 0; font-size:1.22rem;">${unit.title}</h2>
          </div>
          <div class="stage-progress-box">
            <div class="stage-progress-meta">
              <span>句數進度</span>
              <span>${idx + 1} / ${items.length}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="cue-box">
          <strong>${engineBadge}</strong><br />
          <span style="font-size:0.86rem; color:var(--ink-secondary);">點選句子裡的任何英文單字，都能展開自然發音拆解。</span>
        </div>

        <div class="parent-tip-strip"><strong>陪練提示</strong><span>先聽 1 次示範，再請孩子大聲唸出來；如果只拿 1–3 顆星，可對照紅框單字一起再挑戰 5 顆星。</span></div>

        <div class="card practice-card">
          <div class="speak-sentence-display">${tokenizeClickable(item.text, item.focus)}</div>
          <div style="font-size:0.96rem; color:var(--ink-secondary); font-weight:600;">${item.zh}</div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-secondary" id="btn-speak-demo">示範 1.0x</button>
            <button class="btn btn-secondary" id="btn-speak-slow">0.75x 慢速</button>
            <button class="btn btn-secondary" id="btn-speak-xslow">0.5x 超慢速</button>
          </div>

          <div style="display:flex; flex-direction:column; align-items:center; gap:10px; margin-top:4px;">
            <button class="mic-btn ${isRecording ? 'recording' : ''}" id="btn-mic-toggle" ${isEvaluating ? 'disabled' : ''} aria-label="錄音">
              ${isEvaluating ? '…' : isRecording ? '■' : '●'}
            </button>
            <div style="font-size:0.9rem; font-weight:700; color:${isRecording ? 'var(--danger)' : 'var(--ink-secondary)'};">
              ${
                isEvaluating
                  ? '正在仔細比對你的發音...'
                  : isRecording
                  ? '錄音中——唸完請再點一下停止並評分'
                  : '點一下開始錄音唸出上方句子'
              }
            </div>
            <div class="volume-bar"><div class="volume-bar-fill" id="speak-vol-fill"></div></div>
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
        onWordTap(el.dataset.xray);
      });
    });

    container.querySelector('#btn-speak-demo')?.addEventListener('click', () => {
      speakText(item.text, { state, rate: 1.0 });
    });
    container.querySelector('#btn-speak-slow')?.addEventListener('click', () => {
      speakText(item.text, { state, rate: 0.75 });
    });
    container.querySelector('#btn-speak-xslow')?.addEventListener('click', () => {
      speakText(item.text, { state, rate: 0.5 });
    });

    container.querySelector('#btn-mic-toggle')?.addEventListener('click', async () => {
      if (!isRecording) {
        if (!hasOpenRouterKey && !hasBrowserSpeechRec) {
          onToast('此瀏覽器無內建離線辨識，請先至「設定」填入 OpenRouter Key。');
          return;
        }
        try {
          isRecording = true;
          lastResult = null;
          lastRecordingUrl = null;
          render();
          activeRecorder = await startMicRecording({
            onLevel: (pct) => {
              const bar = container.querySelector('#speak-vol-fill');
              if (bar) bar.style.width = `${pct}%`;
            }
          });
        } catch (err) {
          isRecording = false;
          onToast(err.message);
          render();
        }
      } else if (activeRecorder) {
        isRecording = false;
        isEvaluating = true;
        render();
        const rec = await activeRecorder.stop();
        activeRecorder = null;
        if (rec?.dataUrl) lastRecordingUrl = rec.dataUrl;

        const res = await evaluateSpeechStrict({
          state,
          expectedSentence: item.text,
          focusWords: item.focus || [],
          audioBase64: rec?.base64 || '',
          mimeType: rec?.mimeType || 'audio/webm',
          browserTranscript: rec?.browserTranscript || ''
        });

        lastResult = res;
        bestStarsPerItem[idx] = Math.max(bestStarsPerItem[idx], res.stars);
        if (res.stars <= 2) {
          playSfx('miss');
          if (res.trickySound) recordTrickyItem(state, kid.id, res.trickySound, 1);
          else if (item.focus?.[0]) recordTrickyItem(state, kid.id, `口說：${item.focus[0]}`, 1);
        } else {
          playSfx('ok');
        }
        isEvaluating = false;
        render();
      }
    });

    container.querySelector('#btn-play-mine')?.addEventListener('click', () => {
      if (lastRecordingUrl) new Audio(lastRecordingUrl).play().catch(() => {});
    });

    container.querySelector('#btn-re-record')?.addEventListener('click', () => {
      lastResult = null;
      render();
    });

    container.querySelector('#btn-speak-next')?.addEventListener('click', () => {
      if (idx + 1 < items.length) {
        idx += 1;
        lastResult = null;
        lastRecordingUrl = null;
        render();
        setTimeout(() => {
          if (document.body.contains(container)) {
            speakText(items[idx].text, { state, rate: 1.0 });
            if (items[idx + 1]) prefetchTextAudio(items[idx + 1].text, { state }).catch(() => {});
          }
        }, 260);
      } else {
        const avgStars = Math.round(
          bestStarsPerItem.reduce((a, b) => a + b, 0) / Math.max(1, items.length)
        );
        finalScore = recordUnitSkillScore(state, kid.id, unit.id, 'speak', Math.max(1, avgStars));
        finished = true;
        playSfx('complete');
        onFinishUnitSkill();
        render();
      }
    });
  }

  render();
  setTimeout(() => {
    if (document.body.contains(container) && items[0]) {
      speakText(items[0].text, { state, rate: 1.0 });
    }
  }, 260);
}
