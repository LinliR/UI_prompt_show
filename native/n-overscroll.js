/* 滚动链隔离：overscroll-behavior: contain 让内层滚到尽头后不再把滚动传给外层页面 */

const ROWS = Array.from({ length: 18 }, (_, i) => '任务 ' + String(i + 1).padStart(2, '0'));

export const style = `
.fn-over {
  container-type: size;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 1.8cqh, 10px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-over__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-over__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-over__toggle {
  flex: none;
  height: clamp(24px, 7.4cqh, 30px);
  padding: 0 clamp(9px, 2.6cqw, 13px);
  border-radius: 999px;
  background: var(--md-secondary-container, #d9e2f7);
  color: var(--md-on-secondary-container, #0d1c33);
  font: inherit;
  font-size: clamp(9px, 2.3cqw, 11px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, background .2s ease;
}

.fn-over__toggle:hover { background: #c9d6f1; }
.fn-over__toggle:active { transform: scale(.96); }
.fn-over__toggle:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-over__box {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-radius: clamp(9px, 2.6cqw, 13px);
  border: 1px solid #dfe6f1;
  background: #ffffff;
  scrollbar-width: thin;
  scrollbar-color: #c2cbdc transparent;
}

.fn-over__box.is-auto { overscroll-behavior: auto; }

.fn-over__inner {
  display: grid;
  gap: 1px;
  padding: 4px;
}

.fn-over__row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: clamp(4px, 1.5cqh, 8px) clamp(6px, 2cqw, 10px);
  border-radius: 7px;
  font-size: clamp(9px, 2.4cqw, 11.5px);
  color: var(--md-on-surface-variant, #424752);
}

.fn-over__row:nth-child(3n + 1) { background: #f5f8fe; }

.fn-over__row i {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
  opacity: .7;
}

.fn-over__row span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.fn-over__row em {
  margin-left: auto;
  font-style: normal;
  font-family: var(--mono, monospace);
  font-size: .9em;
  color: #9aa3b5;
}

.fn-over__foot {
  flex: none;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-over__badge {
  flex: none;
  padding: 1px 7px;
  border-radius: 999px;
  background: #e5edff;
  color: var(--md-primary, #0b57d0);
  font-family: var(--mono, monospace);
  font-size: .95em;
  font-weight: 600;
}

.fn-over__badge.is-auto { background: #fff1d6; color: #8a5300; }

@container (max-height: 230px) {
  .fn-over__head { display: none; }
}

.fn-over.is-reduced .fn-over__toggle { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-over' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-over__head">',
    '  <span class="fn-over__kicker">OVERSCROLL-BEHAVIOR</span>',
    '  <button class="fn-over__toggle" type="button">contain</button>',
    '</div>',
    '<div class="fn-over__box">',
    '  <div class="fn-over__inner">',
    ROWS.map((label, i) => '<div class="fn-over__row"><i></i><span>' + label + ' · ' + (i % 2 ? '验收清单' : '设计走查') + '</span><em>' + (i % 2 ? '待处理' : '进行中') + '</em></div>').join(''),
    '  </div>',
    '</div>',
    '<div class="fn-over__foot"><span class="fn-over__badge">contain</span><span class="fn-over__state">在这个列表里滚到底，再继续滚也不会带走外层页面</span></div>'
  ].join('');
  stage.appendChild(wrap);

  const box = wrap.querySelector('.fn-over__box');
  const toggle = wrap.querySelector('.fn-over__toggle');
  const badge = wrap.querySelector('.fn-over__badge');
  const state = wrap.querySelector('.fn-over__state');
  const inner = wrap.querySelector('.fn-over__inner');

  let mode = 'contain';

  const sync = () => {
    box.classList.toggle('is-auto', mode === 'auto');
    box.style.overscrollBehavior = mode;
    toggle.textContent = mode;
    badge.textContent = mode;
    badge.classList.toggle('is-auto', mode === 'auto');
    state.textContent = mode === 'contain'
      ? '滚到尽头后滚动被拦住，外层页面纹丝不动'
      : '滚到尽头后滚动会继续传给外层页面（弹层里最容易踩的坑）';
  };

  const onToggle = () => {
    mode = mode === 'contain' ? 'auto' : 'contain';
    sync();
  };

  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const atEnd = box.scrollTop + box.clientHeight >= inner.scrollHeight - 2;
      const atTop = box.scrollTop <= 1;
      badge.textContent = mode + (atEnd ? ' · 已到底' : atTop ? ' · 顶部' : '');
    });
  };

  const onWheel = (event) => {
    const atEnd = box.scrollTop + box.clientHeight >= inner.scrollHeight - 2;
    const atTop = box.scrollTop <= 1;
    if ((atEnd && event.deltaY > 0) || (atTop && event.deltaY < 0)) {
      state.textContent = mode === 'contain'
        ? '已到边界：contain 把这次滚动拦在列表内'
        : '已到边界：auto 会把滚动链传给外层页面';
    }
  };

  toggle.addEventListener('click', onToggle);
  box.addEventListener('scroll', onScroll, { passive: true });
  box.addEventListener('wheel', onWheel, { passive: true });
  sync();

  return () => {
    cancelAnimationFrame(raf);
    toggle.removeEventListener('click', onToggle);
    box.removeEventListener('scroll', onScroll);
    box.removeEventListener('wheel', onWheel);
  };
}
