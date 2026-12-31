/* 滚动条防抖：锁定弹层滚动时，左边直接抽走滚动条导致内容跳位，右边保留 gutter 零偏移 */

export const style = `
.fn-gutter {
  --gutter: 12px;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(5px, 1.6cqh, 10px);
  width: 100%;
  height: 100%;
  padding: clamp(8px, 2.4cqw, 16px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fn-gutter__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-gutter__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-gutter__btn {
  flex: none;
  height: clamp(22px, 7.4cqh, 30px);
  padding: 0 clamp(9px, 2.6cqw, 13px);
  border: 0;
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-family: inherit;
  font-size: clamp(8.5px, 2.3cqw, 11px);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background .2s ease, transform .16s ease;
}

.fn-gutter__btn:active { transform: scale(.96); }
.fn-gutter.is-locked .fn-gutter__btn { background: #44536b; }

.fn-gutter__panes {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(6px, 2cqw, 10px);
}

.fn-gutter__pane {
  --sb: var(--gutter);
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border-radius: clamp(8px, 2.4cqw, 12px);
  border: 1px solid #dfe6f1;
  background: #fbfcff;
  overflow: hidden;
}

.fn-gutter__pane--naive.is-locked { --sb: 0px; }

.fn-gutter__phead {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: clamp(3px, 1.2cqh, 6px) clamp(5px, 1.6cqw, 8px);
  border-bottom: 1px solid #edf1f7;
  font-size: clamp(7.5px, 2.05cqw, 9.5px);
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
}

.fn-gutter__pane--naive .fn-gutter__phead { color: #b3261e; }
.fn-gutter__pane--stable .fn-gutter__phead { color: #146c43; }

.fn-gutter__off {
  flex: none;
  font-family: var(--mono, monospace);
  font-weight: 500;
  opacity: .8;
}

.fn-gutter__body {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

/* 页面内容宽度 = 容器宽度 - 滚动条占位；居中元素会随宽度变化而移动 */
.fn-gutter__page {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: calc(100% - var(--sb));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(4px, 1.4cqh, 8px);
  padding: clamp(6px, 1.8cqw, 10px) clamp(4px, 1.4cqw, 8px);
  transition: width .32s cubic-bezier(.2, .8, .2, 1);
}

/* 原位置参考线：始终画在「有滚动条时」的中心，用来对照有没有偏移 */
.fn-gutter__guide {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: calc((100% - var(--gutter)) / 2);
  border-left: 1px dashed rgba(11, 87, 208, .42);
  pointer-events: none;
}

.fn-gutter__title {
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-size: clamp(8.5px, 2.35cqw, 11px);
  font-weight: 700;
  white-space: nowrap;
  line-height: 1.5;
}

.fn-gutter__line {
  height: 4px;
  border-radius: 3px;
  background: #e3e9f3;
}

.fn-gutter__line:nth-of-type(1) { width: 74%; }
.fn-gutter__line:nth-of-type(2) { width: 52%; }

.fn-gutter__badge {
  align-self: flex-end;
  padding: 1px 6px;
  border-radius: 999px;
  background: #eef3fd;
  color: #44536b;
  font-family: var(--mono, monospace);
  font-size: clamp(7px, 1.95cqw, 9px);
  white-space: nowrap;
}

/* 假的滚动条：宽度 = 占位宽度，锁定后左边宽度归零、右边只把滑块调淡 */
.fn-gutter__sb {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: var(--sb);
  background: #eff3f9;
  border-left: 1px solid #e4eaf4;
  transition: width .32s cubic-bezier(.2, .8, .2, 1), opacity .24s ease;
  pointer-events: none;
}

.fn-gutter__sb i {
  position: absolute;
  left: 2px;
  right: 2px;
  top: 14%;
  height: 42%;
  border-radius: 999px;
  background: #c2cbdc;
  transition: opacity .24s ease;
}

.fn-gutter__pane--naive.is-locked .fn-gutter__sb { opacity: 0; }
.fn-gutter__pane--stable.is-locked .fn-gutter__sb i { opacity: .28; }

/* 锁定后弹出的小弹层 */
.fn-gutter__modal {
  position: absolute;
  left: 8px;
  right: calc(var(--sb) + 8px);
  bottom: 7px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  border-radius: 8px;
  background: #16233f;
  color: #eef3ff;
  font-size: clamp(7.5px, 2.05cqw, 9.5px);
  white-space: nowrap;
  overflow: hidden;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity .22s ease, transform .3s cubic-bezier(.2, .9, .25, 1.08);
  pointer-events: none;
}

.fn-gutter__modal i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #7aa7ff;
  flex: none;
}

.fn-gutter.is-locked .fn-gutter__modal { opacity: 1; transform: none; }

.fn-gutter.is-reduced .fn-gutter__page,
.fn-gutter.is-reduced .fn-gutter__sb,
.fn-gutter.is-reduced .fn-gutter__sb i,
.fn-gutter.is-reduced .fn-gutter__modal,
.fn-gutter.is-reduced .fn-gutter__btn { transition: none; }

@container (max-height: 168px) {
  .fn-gutter__line { display: none; }
}
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const gutter = clamp(num(params.sb, 12), 8, 20);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-gutter' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--gutter', gutter + 'px');
  wrap.innerHTML = [
    '<div class="fn-gutter__head">',
    '  <span class="fn-gutter__kicker">SCROLLBAR-GUTTER</span>',
    '  <button class="fn-gutter__btn" type="button">锁定滚动</button>',
    '</div>',
    '<div class="fn-gutter__panes">',
    '  <div class="fn-gutter__pane fn-gutter__pane--naive">',
    '    <div class="fn-gutter__phead"><span>未处理 · auto</span><span class="fn-gutter__off">—</span></div>',
    '    <div class="fn-gutter__body">',
    '      <span class="fn-gutter__guide" aria-hidden="true"></span>',
    '      <div class="fn-gutter__page">',
    '        <span class="fn-gutter__title">内容标题</span>',
    '        <span class="fn-gutter__line"></span><span class="fn-gutter__line"></span>',
    '        <span class="fn-gutter__badge">100%</span>',
    '      </div>',
    '      <span class="fn-gutter__sb" aria-hidden="true"><i></i></span>',
    '      <div class="fn-gutter__modal"><i></i>弹层已打开 · 滚动已锁定</div>',
    '    </div>',
    '  </div>',
    '  <div class="fn-gutter__pane fn-gutter__pane--stable">',
    '    <div class="fn-gutter__phead"><span>gutter: stable</span><span class="fn-gutter__off">—</span></div>',
    '    <div class="fn-gutter__body">',
    '      <span class="fn-gutter__guide" aria-hidden="true"></span>',
    '      <div class="fn-gutter__page">',
    '        <span class="fn-gutter__title">内容标题</span>',
    '        <span class="fn-gutter__line"></span><span class="fn-gutter__line"></span>',
    '        <span class="fn-gutter__badge">100%</span>',
    '      </div>',
    '      <span class="fn-gutter__sb" aria-hidden="true"><i></i></span>',
    '      <div class="fn-gutter__modal"><i></i>弹层已打开 · 滚动已锁定</div>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const btn = wrap.querySelector('.fn-gutter__btn');
  const panes = [...wrap.querySelectorAll('.fn-gutter__pane')];
  const offLabels = panes.map((pane) => pane.querySelector('.fn-gutter__off'));

  let alive = true;
  let locked = false;
  let autoTimer = 0;
  let measureTimer = 0;
  let holdUntil = 0;

  // 真实量一次标题中心相对参考线的偏移（未处理 ≈ 半个滚动条宽，stable = 0）
  const measure = () => {
    panes.forEach((pane, i) => {
      const title = pane.querySelector('.fn-gutter__title').getBoundingClientRect();
      const body = pane.querySelector('.fn-gutter__body').getBoundingClientRect();
      const offset = Math.round((title.left + title.width / 2) - (body.left + (body.width - gutter) / 2));
      offLabels[i].textContent = '偏移 ' + Math.abs(offset) + 'px';
    });
  };

  const lock = () => {
    locked = true;
    wrap.classList.add('is-locked');
    btn.textContent = '解锁滚动';
    panes[0].classList.add('is-locked');
    panes[1].classList.add('is-locked');
    clearTimeout(measureTimer);
    measureTimer = setTimeout(measure, reduced ? 10 : 380);
  };

  const unlock = () => {
    locked = false;
    wrap.classList.remove('is-locked');
    btn.textContent = '锁定滚动';
    panes[0].classList.remove('is-locked');
    panes[1].classList.remove('is-locked');
    clearTimeout(measureTimer);
    measureTimer = setTimeout(measure, reduced ? 10 : 380);
  };

  btn.addEventListener('click', () => {
    holdUntil = performance.now() + 4200;
    if (locked) unlock(); else lock();
  });

  // 宽度过渡一结束就重新量一次：避免定时器落在过渡中途读到旧值
  const onPageEnd = (event) => {
    if (event.propertyName === 'width') measure();
  };
  panes.forEach((pane) => pane.querySelector('.fn-gutter__page').addEventListener('transitionend', onPageEnd));

  const loop = () => {
    if (!alive) return;
    clearTimeout(autoTimer);
    if (!reduced && performance.now() >= holdUntil) {
      if (locked) unlock(); else lock();
    }
    autoTimer = setTimeout(loop, 1700);
  };

  measure();
  if (!reduced) autoTimer = setTimeout(loop, 900);

  return () => {
    alive = false;
    clearTimeout(autoTimer);
    clearTimeout(measureTimer);
    panes.forEach((pane) => pane.querySelector('.fn-gutter__page').removeEventListener('transitionend', onPageEnd));
  };
}
