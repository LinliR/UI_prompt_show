/* 多行截断：-webkit-line-clamp 已是事实标准，配合 overflow: hidden 与 -webkit-box 生效 */

const TEXT = '本周迭代重点是把首页的滚动叙事补齐：首屏文案、三格数据、四张特性卡按进入视口的顺序错峰浮现，顶部再挂一条 3px 的滚动进度条。同时把旧版弹窗的关闭逻辑统一收口，避免 Esc 键同时关掉两层浮层。';

export const style = `
.fn-clamp {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-clamp__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-clamp__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-clamp__count {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.05cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

.fn-clamp__text {
  --lines: 2;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--lines);
  line-clamp: var(--lines);
  overflow: hidden;
  font-size: clamp(10px, 2.7cqw, 13.5px);
  line-height: 1.72;
  color: var(--md-on-surface, #191c22);
  transition: max-height .25s ease;
}

.fn-clamp__text.is-full {
  display: block;
  -webkit-line-clamp: unset;
  line-clamp: unset;
  max-height: clamp(96px, 62cqh, 420px);
  overflow-y: auto;
  scrollbar-width: thin;
}

.fn-clamp__seg {
  display: inline-flex;
  align-self: flex-start;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  background: #e6ebf5;
}

.fn-clamp__seg button {
  height: clamp(22px, 6.6cqh, 28px);
  padding: 0 clamp(9px, 2.6cqw, 14px);
  border-radius: 999px;
  color: var(--md-on-surface-variant, #424752);
  font: inherit;
  font-size: clamp(9px, 2.3cqw, 11px);
  font-weight: 500;
  white-space: nowrap;
  transition: background .2s ease, color .2s ease;
}

.fn-clamp__seg button:hover { color: var(--md-on-surface, #191c22); }

.fn-clamp__seg button.is-on {
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
}

.fn-clamp__seg button:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

@container (max-height: 230px) {
  .fn-clamp__head { display: none; }
  .fn-clamp__seg button[data-lines="0"] { display: none; }
}

.fn-clamp.is-reduced .fn-clamp__text,
.fn-clamp.is-reduced .fn-clamp__seg button { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-clamp' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-clamp__head">',
    '  <span class="fn-clamp__kicker">-WEBKIT-LINE-CLAMP</span>',
    '  <span class="fn-clamp__count"></span>',
    '</div>',
    '<p class="fn-clamp__text">' + TEXT + '</p>',
    '<div class="fn-clamp__seg" role="group" aria-label="显示行数">',
    '  <button type="button" data-lines="1">1 行</button>',
    '  <button type="button" data-lines="2" class="is-on">2 行</button>',
    '  <button type="button" data-lines="3">3 行</button>',
    '  <button type="button" data-lines="0">全文</button>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const text = wrap.querySelector('.fn-clamp__text');
  const count = wrap.querySelector('.fn-clamp__count');
  const buttons = [...wrap.querySelectorAll('.fn-clamp__seg button')];

  const setLines = (lines) => {
    text.classList.toggle('is-full', lines === 0);
    if (lines === 0) {
      text.style.removeProperty('--lines');
      count.textContent = '不截断 · 全文显示（上限后内部滚动）';
    } else {
      text.style.setProperty('--lines', String(lines));
      count.textContent = '-webkit-line-clamp: ' + lines;
    }
    buttons.forEach((btn) => btn.classList.toggle('is-on', btn.dataset.lines === String(lines)));
  };

  const onClick = (event) => {
    const btn = event.target.closest('button[data-lines]');
    if (btn) setLines(Number(btn.dataset.lines));
  };

  wrap.querySelector('.fn-clamp__seg').addEventListener('click', onClick);
  setLines(2);

  return () => {
    wrap.querySelector('.fn-clamp__seg').removeEventListener('click', onClick);
  };
}
