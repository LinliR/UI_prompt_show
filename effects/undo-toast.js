/* 撤销 Toast：删除先执行，给出倒计时与「撤销」，比确认弹窗更轻 */

export const style = `
.fx-undo {
  --dur: 5000ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(9px, 2.6cqw, 18px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f2f6fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

.fx-undo__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-undo__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

.fx-undo__count {
  font-size: clamp(8.5px, 2.3cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

.fx-undo__list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.4cqh, 8px);
  overflow: hidden;
}

.fx-undo__slot {
  flex: none;
  height: clamp(28px, 9.5cqh, 40px);
  overflow: hidden;
  transition: height .34s cubic-bezier(.2, .8, .2, 1), opacity .24s ease, margin .34s ease;
}

.fx-undo__slot.is-gone {
  height: 0;
  opacity: 0;
}

.fx-undo__row {
  display: flex;
  align-items: center;
  gap: clamp(6px, 2cqw, 10px);
  height: 100%;
  padding: 0 clamp(8px, 2.4cqw, 12px);
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f2;
  box-shadow: 0 3px 8px -6px rgba(16, 28, 52, .3);
  overflow: hidden;
}

.fx-undo__ico {
  flex: none;
  width: clamp(20px, 5.8cqw, 28px);
  height: clamp(20px, 5.8cqw, 28px);
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10px);
  font-weight: 600;
}

.fx-undo__txt {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 1px;
}

.fx-undo__name {
  font-size: clamp(10px, 2.8cqw, 12.5px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-undo__meta {
  font-size: clamp(8px, 2.1cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-undo__del {
  flex: none;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: clamp(26px, 8.6cqh, 36px);
  padding: 0 clamp(10px, 3cqw, 15px);
  border: 0;
  border-radius: 999px;
  background: #fdecea;
  color: #b3261e;
  font-family: inherit;
  font-size: clamp(9.5px, 2.6cqw, 12px);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background .2s ease, transform .16s ease;
}

.fx-undo__del:hover { background: #fbd9d6; }
.fx-undo__del:active { transform: scale(.96); }
.fx-undo__del:disabled { opacity: .45; cursor: default; }
.fx-undo__del svg { width: 13px; height: 13px; }

/* ---------- 底部 Toast ---------- */
.fx-undo__toast {
  position: absolute;
  left: clamp(8px, 2.6cqw, 16px);
  right: clamp(8px, 2.6cqw, 16px);
  bottom: clamp(8px, 2.4cqh, 14px);
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: clamp(34px, 11cqh, 46px);
  padding: 0 8px 0 clamp(10px, 3cqw, 14px);
  border-radius: 12px;
  background: #16233f;
  color: #eef3ff;
  box-shadow: 0 18px 34px -18px rgba(6, 12, 26, .7);
  overflow: hidden;
  opacity: 0;
  transform: translateY(16px) scale(.97);
  pointer-events: none;
  transition: opacity .24s ease, transform .32s cubic-bezier(.2, .9, .25, 1.08);
}

.fx-undo__toast.is-on {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

.fx-undo__msg {
  flex: 1;
  min-width: 0;
  font-size: clamp(9.5px, 2.6cqw, 12px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-undo__btn {
  flex: none;
  height: clamp(24px, 7.6cqh, 32px);
  padding: 0 clamp(10px, 3cqw, 14px);
  border: 0;
  border-radius: 8px;
  background: rgba(122, 167, 255, .18);
  color: #a9c8ff;
  font-family: inherit;
  font-size: clamp(9.5px, 2.6cqw, 12px);
  font-weight: 700;
  cursor: pointer;
  transition: background .2s ease, color .2s ease;
}

.fx-undo__btn:hover { background: #7aa7ff; color: #0b1a33; }

.fx-undo__bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: rgba(255, 255, 255, .12);
}

.fx-undo__bar i {
  display: block;
  height: 100%;
  background: #7aa7ff;
  transform-origin: left center;
  transform: scaleX(0);
}

.fx-undo__toast.is-on .fx-undo__bar i {
  animation: fx-undo-count var(--dur) linear forwards;
}

@keyframes fx-undo-count {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}

.fx-undo.is-reduced .fx-undo__toast,
.fx-undo.is-reduced .fx-undo__slot { transition: none; }
.fx-undo.is-reduced .fx-undo__toast.is-on .fx-undo__bar i { animation: none; transform: scaleX(1); }

@container (max-height: 170px) {
  .fx-undo__meta { display: none; }
}
`;

const ICON_TRASH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';

const ITEMS = [
  { name: '设计评审纪要', meta: '文档 · 12 KB · 今天 10:24' },
  { name: '动效走查清单', meta: '表格 · 8 KB · 昨天 17:05' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const duration = clamp(num(params.duration, 5000), 2000, 9000);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-undo' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.innerHTML = [
    '<div class="fx-undo__head"><span class="fx-undo__kicker">UNDO TOAST</span><span class="fx-undo__count"></span></div>',
    '<div class="fx-undo__list">',
    ITEMS.map((item, i) => [
      '  <div class="fx-undo__slot" data-slot="' + i + '">',
      '    <div class="fx-undo__row">',
      '      <span class="fx-undo__ico">' + String(i + 1).padStart(2, '0') + '</span>',
      '      <span class="fx-undo__txt"><span class="fx-undo__name">' + item.name + '</span><span class="fx-undo__meta">' + item.meta + '</span></span>',
      '    </div>',
      '  </div>'
    ].join('')).join(''),
    '</div>',
    '<button class="fx-undo__del" type="button">' + ICON_TRASH + '删除「设计评审纪要」</button>',
    '<div class="fx-undo__toast" role="status" aria-live="polite">',
    '  <span class="fx-undo__msg">已删除「设计评审纪要」</span>',
    '  <button class="fx-undo__btn" type="button">撤销</button>',
    '  <span class="fx-undo__bar" aria-hidden="true"><i></i></span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const slot = wrap.querySelector('[data-slot="0"]');
  const countEl = wrap.querySelector('.fx-undo__count');
  const delBtn = wrap.querySelector('.fx-undo__del');
  const toast = wrap.querySelector('.fx-undo__toast');
  const undoBtn = wrap.querySelector('.fx-undo__btn');
  const msg = wrap.querySelector('.fx-undo__msg');

  let alive = true;
  let present = true;
  let toastTimer = 0;
  let autoUndoTimer = 0;
  let loopTimer = 0;
  let holdUntil = 0;

  const updateCount = () => {
    countEl.textContent = present ? '共 2 条记录' : '共 1 条记录 · 待确认删除';
    delBtn.disabled = !present;
  };

  const showToast = (text) => {
    msg.textContent = text;
    toast.classList.remove('is-on');
    void toast.offsetWidth;    // 重置倒计时条动画
    toast.classList.add('is-on');
  };

  const hideToast = () => {
    toast.classList.remove('is-on');
  };

  const commit = () => {
    if (present) return;
    hideToast();
    updateCount();
  };

  const doDelete = () => {
    if (!alive || !present) return;
    clearTimeout(toastTimer);
    clearTimeout(autoUndoTimer);
    present = false;
    slot.classList.add('is-gone');
    updateCount();
    showToast('已删除「' + ITEMS[0].name + '」');
    toastTimer = setTimeout(commit, duration);
  };

  const doUndo = () => {
    if (!alive || present) return;
    clearTimeout(toastTimer);
    clearTimeout(autoUndoTimer);
    present = true;
    slot.classList.remove('is-gone');
    hideToast();
    updateCount();
  };

  const nudge = () => { holdUntil = performance.now() + 3200; };

  delBtn.addEventListener('click', () => {
    nudge();
    if (present) doDelete();
  });

  undoBtn.addEventListener('click', () => {
    nudge();
    doUndo();
  });

  updateCount();

  // 自动演示：删掉 → 停留一小会儿 → 自己点撤销；用户操作后暂停几秒
  const loop = () => {
    if (!alive) return;
    clearTimeout(loopTimer);
    if (!reduced && performance.now() >= holdUntil) {
      if (present) {
        doDelete();
        autoUndoTimer = setTimeout(() => { if (alive) doUndo(); }, Math.min(1600, duration * 0.42));
      }
    }
    loopTimer = setTimeout(loop, duration + 2100);
  };

  if (!reduced) loopTimer = setTimeout(loop, 1500);

  if (reduced) {
    // 降低动效：静态展示删除后的 Toast，5 秒后收起
    present = false;
    slot.classList.add('is-gone');
    updateCount();
    toast.classList.add('is-on');
    toastTimer = setTimeout(() => { if (alive) commit(); }, Math.min(duration, 2600));
  }

  return () => {
    alive = false;
    clearTimeout(toastTimer);
    clearTimeout(autoUndoTimer);
    clearTimeout(loopTimer);
  };
}
