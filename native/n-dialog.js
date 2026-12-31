/* 原生对话框：show() 非模态留在页面里，showModal() 进入顶层并自带遮罩 / 焦点锁 / Esc */

export const style = `
.fn-dlg {
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-dlg__page {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(6px, 1.8cqh, 12px);
  padding: clamp(10px, 3.2cqw, 22px);
}

.fn-dlg__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-dlg__title {
  font-size: clamp(13px, 3.8cqw, 20px);
  font-weight: 700;
  color: var(--md-on-surface, #191c22);
  line-height: 1.3;
}

.fn-dlg__line {
  font-size: clamp(9.5px, 2.5cqw, 12.5px);
  line-height: 1.55;
  color: var(--md-on-surface-variant, #424752);
  max-width: 92%;
}

.fn-dlg__acts {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(6px, 2cqw, 10px);
  margin-top: 2px;
}

.fn-dlg__btn {
  height: clamp(28px, 8.4cqh, 36px);
  padding: 0 clamp(10px, 2.8cqw, 16px);
  border-radius: 999px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  color: var(--md-on-surface, #191c22);
  font: inherit;
  font-size: clamp(10px, 2.6cqw, 12px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, background .2s ease, box-shadow .2s ease;
}

.fn-dlg__btn:hover { background: #f1f5fd; }
.fn-dlg__btn:active { transform: scale(.96); }
.fn-dlg__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-dlg__btn--fill {
  border-color: transparent;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
}

.fn-dlg__btn--fill:hover { background: #0a4dbb; box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }

.fn-dlg__state {
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 同一套定位：非模态时包含块是舞台（contain: layout），模态时是视口 —— 都居中 */
.fn-dlg__box {
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(86%, 330px);
  height: fit-content;
  max-height: 90cqh;
  padding: 0;
  border: 0;
  border-radius: 18px;
  background: #ffffff;
  color: var(--md-on-surface, #191c22);
  box-shadow: 0 30px 70px -24px rgba(10, 22, 48, .55), 0 0 0 1px rgba(194, 199, 211, .7);
  overflow: auto;
}

.fn-dlg__box::backdrop {
  background: rgba(12, 20, 38, .48);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}

.fn-dlg__in {
  display: grid;
  gap: clamp(6px, 1.8cqh, 12px);
  padding: clamp(12px, 3.4cqw, 20px);
}

.fn-dlg__h {
  font-size: clamp(12.5px, 3.4cqw, 16px);
  font-weight: 700;
  line-height: 1.35;
}

.fn-dlg__p {
  font-size: clamp(10px, 2.6cqw, 12.5px);
  line-height: 1.6;
  color: var(--md-on-surface-variant, #424752);
}

.fn-dlg__foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 2px;
}

.fn-dlg__cancel,
.fn-dlg__ok {
  height: clamp(28px, 8.4cqh, 34px);
  padding: 0 clamp(12px, 3cqw, 16px);
  border-radius: 999px;
  font: inherit;
  font-size: clamp(10px, 2.6cqw, 12px);
  font-weight: 600;
  white-space: nowrap;
}

.fn-dlg__cancel { background: transparent; color: var(--md-primary, #0b57d0); }
.fn-dlg__cancel:hover { background: rgba(11, 87, 208, .08); }
.fn-dlg__ok { background: var(--md-primary, #0b57d0); color: #ffffff; }
.fn-dlg__ok:hover { background: #0a4dbb; }

.fn-dlg__cancel:focus-visible,
.fn-dlg__ok:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

@container (max-height: 230px) {
  .fn-dlg__title { font-size: 14px; }
  .fn-dlg__line { display: none; }
}

.fn-dlg.is-reduced .fn-dlg__btn { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-dlg' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-dlg__page">',
    '  <span class="fn-dlg__kicker">NATIVE &lt;DIALOG&gt;</span>',
    '  <b class="fn-dlg__title">删除这个工作区？</b>',
    '  <p class="fn-dlg__line">先试试两种打开方式：非模态留在页面里，模态盖在最顶层并锁住焦点。</p>',
    '  <div class="fn-dlg__acts">',
    '    <button class="fn-dlg__btn" type="button" data-mode="modeless">show() 非模态</button>',
    '    <button class="fn-dlg__btn fn-dlg__btn--fill" type="button" data-mode="modal">showModal() 模态</button>',
    '  </div>',
    '  <span class="fn-dlg__state" role="status">未打开</span>',
    '</div>',
    '<dialog class="fn-dlg__box" aria-label="删除确认">',
    '  <div class="fn-dlg__in">',
    '    <b class="fn-dlg__h">删除「设计稿 v3」？</b>',
    '    <p class="fn-dlg__p">删除后可在回收站保留 30 天。Esc 关闭、焦点锁在框内、遮罩由浏览器原生处理。</p>',
    '    <div class="fn-dlg__foot">',
    '      <button class="fn-dlg__cancel" type="button" value="cancel">取消</button>',
    '      <button class="fn-dlg__ok" type="button" value="ok">删除</button>',
    '    </div>',
    '  </div>',
    '</dialog>'
  ].join('');
  stage.appendChild(wrap);

  const dlg = wrap.querySelector('.fn-dlg__box');
  const state = wrap.querySelector('.fn-dlg__state');
  const cancelBtn = wrap.querySelector('.fn-dlg__cancel');
  const okBtn = wrap.querySelector('.fn-dlg__ok');

  const open = (mode) => {
    if (dlg.open) dlg.close('reopen');
    dlg.returnValue = '';
    if (mode === 'modal') {
      dlg.showModal();
      state.textContent = '模态：顶层 + ::backdrop，Tab 被锁在框内，Esc 原生关闭';
    } else {
      dlg.show();
      state.textContent = '非模态：留在文档流里，不锁焦点，Esc 需自己处理';
      cancelBtn.focus({ preventScroll: true });
    }
  };

  const onActs = (event) => {
    const btn = event.target.closest('[data-mode]');
    if (!btn) return;
    open(btn.dataset.mode);
  };

  const onCancel = () => dlg.close('cancel');
  const onOk = () => dlg.close('ok');
  const onClosed = () => {
    state.textContent = '已关闭 · returnValue = "' + (dlg.returnValue || 'esc') + '"';
  };

  const onBackdrop = (event) => {
    if (event.target === dlg) dlg.close('backdrop');
  };

  // Esc 由这里收口：模态交给浏览器原生 cancel；非模态手动关；两种情况都阻止冒泡到外层详情窗
  const onKey = (event) => {
    if (event.key !== 'Escape' || !dlg.open) return;
    event.stopPropagation();
    if (dlg.matches(':modal')) return;
    event.preventDefault();
    dlg.close('esc');
  };

  wrap.querySelector('.fn-dlg__page').addEventListener('click', onActs);
  cancelBtn.addEventListener('click', onCancel);
  okBtn.addEventListener('click', onOk);
  dlg.addEventListener('close', onClosed);
  dlg.addEventListener('click', onBackdrop);
  wrap.addEventListener('keydown', onKey);

  return () => {
    if (dlg.open) dlg.close('cleanup');
    wrap.querySelector('.fn-dlg__page').removeEventListener('click', onActs);
    cancelBtn.removeEventListener('click', onCancel);
    okBtn.removeEventListener('click', onOk);
    dlg.removeEventListener('close', onClosed);
    dlg.removeEventListener('click', onBackdrop);
    wrap.removeEventListener('keydown', onKey);
  };
}
