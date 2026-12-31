/* 提交按钮状态机：idle → loading → success，只换文字不换宽度 */

export const style = `
.fx-fsm {
  --load: 1400ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 3.2cqh, 22px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 20px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fx-fsm__plan,
.fx-fsm__states,
.fx-fsm__btn,
.fx-fsm__cap { flex: none; }

.fx-fsm__plan {
  display: flex;
  align-items: center;
  gap: clamp(6px, 2cqw, 10px);
  min-width: 0;
}

.fx-fsm__badge {
  flex: none;
  display: grid;
  place-items: center;
  width: clamp(26px, 8cqw, 38px);
  height: clamp(26px, 8cqw, 38px);
  border-radius: 9px;
  background: linear-gradient(150deg, #3f8cff, #0b57d0);
  color: #ffffff;
  font-size: clamp(8px, 2.3cqw, 11px);
  font-weight: 700;
  letter-spacing: .04em;
}

.fx-fsm__plan-t {
  font-size: clamp(11px, 3.1cqw, 14px);
  font-weight: 600;
  color: var(--md-on-surface, #1a1c16);
  white-space: nowrap;
}

.fx-fsm__plan-s {
  margin-top: 2px;
  font-size: clamp(9px, 2.6cqw, 11px);
  color: var(--md-outline, #767969);
  white-space: nowrap;
}

.fx-fsm__states {
  display: flex;
  align-items: center;
  gap: clamp(4px, 1.4cqw, 8px);
}

.fx-fsm__node {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px clamp(5px, 1.8cqw, 9px);
  border-radius: 999px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.2cqw, 10px);
  color: #7b8598;
  background: #eef1f7;
  white-space: nowrap;
  transition: background .2s ease, color .2s ease;
}

.fx-fsm__node.is-on {
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
}

.fx-fsm__btn {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  min-height: clamp(34px, 10cqh, 46px);
  padding: 0 14px;
  border: 0;
  border-radius: 11px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-family: inherit;
  font-size: clamp(11px, 3cqw, 14px);
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: transform .16s ease, background .24s ease, color .24s ease;
}

.fx-fsm__btn:active { transform: scale(.985); }

/* 三个状态的内容叠在同一格里：按钮宽度由不可见的 sizer 撑住，切换时一像素都不抖 */
.fx-fsm__sizer,
.fx-fsm__face {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  white-space: nowrap;
}

.fx-fsm__sizer { visibility: hidden; }

.fx-fsm__face {
  opacity: 0;
  transform: translateY(6px);
  transition: opacity .2s ease, transform .26s cubic-bezier(.2, .8, .2, 1);
  pointer-events: none;
}

.fx-fsm__btn[data-state="idle"] .fx-fsm__face--idle,
.fx-fsm__btn[data-state="loading"] .fx-fsm__face--loading,
.fx-fsm__btn[data-state="success"] .fx-fsm__face--success {
  opacity: 1;
  transform: translateY(0);
}

.fx-fsm__btn[data-state="success"] { background: var(--md-primary-container, #d8e2ff); color: var(--md-on-primary-container, #001a41); }

.fx-fsm__spin {
  width: 13px;
  height: 13px;
  border: 2px solid rgba(255, 255, 255, .34);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: fx-fsm-spin .68s linear infinite;
}

@keyframes fx-fsm-spin { to { transform: rotate(360deg); } }

.fx-fsm__check {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 22;
  stroke-dashoffset: 22;
}

.fx-fsm__btn[data-state="success"] .fx-fsm__check {
  animation: fx-fsm-draw .34s .06s ease forwards;
}

@keyframes fx-fsm-draw { to { stroke-dashoffset: 0; } }

.fx-fsm__cap {
  font-size: clamp(9px, 2.6cqw, 11px);
  line-height: 1.5;
  color: var(--md-outline, #767969);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-fsm__cap b {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 500;
  color: var(--md-on-surface-variant, #45483a);
}

.fx-fsm.is-reduced .fx-fsm__spin { animation: none; border-top-color: rgba(255, 255, 255, .34); }
.fx-fsm.is-reduced .fx-fsm__face,
.fx-fsm.is-reduced .fx-fsm__node,
.fx-fsm.is-reduced .fx-fsm__btn { transition: none; }
.fx-fsm.is-reduced .fx-fsm__btn[data-state="success"] .fx-fsm__check { animation: none; stroke-dashoffset: 0; }
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const loadMs = clamp(num(params.load, 1400), 600, 2600);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-fsm';
  wrap.style.setProperty('--load', loadMs + 'ms');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-fsm__plan">',
    '  <span class="fx-fsm__badge">PRO</span>',
    '  <div><div class="fx-fsm__plan-t">提示词实验室 Pro</div><div class="fx-fsm__plan-s">月付 · ¥68 / 月</div></div>',
    '</div>',
    '<div class="fx-fsm__states">',
    '  <span class="fx-fsm__node" data-node="idle">idle</span>',
    '  <span class="fx-fsm__node" data-node="loading">loading</span>',
    '  <span class="fx-fsm__node" data-node="success">success</span>',
    '</div>',
    '<button class="fx-fsm__btn" type="button" data-state="idle">',
    '  <span class="fx-fsm__sizer"><span class="fx-fsm__spin" style="visibility:hidden"></span>提交中…</span>',
    '  <span class="fx-fsm__face fx-fsm__face--idle">立即订阅</span>',
    '  <span class="fx-fsm__face fx-fsm__face--loading"><span class="fx-fsm__spin"></span>提交中…</span>',
    '  <span class="fx-fsm__face fx-fsm__face--success"><svg class="fx-fsm__check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4l3.1 3.1 6.5-6.9"/></svg>已提交</span>',
    '</button>',
    '<div class="fx-fsm__cap">点击按钮看状态流转 · <b>idle → loading → success</b></div>'
  ].join('');
  stage.appendChild(wrap);

  const btn = wrap.querySelector('.fx-fsm__btn');
  const nodes = [...wrap.querySelectorAll('.fx-fsm__node')];
  let alive = true;
  let timer = 0;
  let state = 'idle';

  const setState = (next) => {
    state = next;
    btn.dataset.state = next;
    nodes.forEach((node) => node.classList.toggle('is-on', node.dataset.node === next));
  };

  const run = () => {
    if (!alive) return;
    clearTimeout(timer);
    if (reduced) {
      setState(state === 'idle' ? 'success' : 'idle');
      return;
    }
    if (state === 'loading' || state === 'success') return;
    setState('loading');
    timer = setTimeout(() => {
      if (!alive) return;
      setState('success');
      timer = setTimeout(() => {
        if (!alive) return;
        setState('idle');
      }, 1700);
    }, loadMs);
  };

  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    clearTimeout(timer);
    if (state === 'idle') {
      run();
    } else {
      setState('idle');
    }
    if (!reduced) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(loop, 4200);
    }
  });

  const loop = () => {
    if (!alive) return;
    if (state === 'idle') run();
    autoTimer = setTimeout(loop, 4600);
  };

  let autoTimer = 0;
  setState('idle');
  if (reduced) {
    setState('success');
  } else {
    autoTimer = setTimeout(loop, 1100);
  }

  return () => {
    alive = false;
    clearTimeout(timer);
    clearTimeout(autoTimer);
  };
}
