/* 文字折行控制：text-wrap: balance 让标题各行更均衡，pretty 让正文避免孤行 */

export const style = `
.fn-wrap {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(7px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-wrap__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-wrap__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-wrap__state {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.05cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-wrap__seg {
  display: inline-flex;
  align-self: flex-start;
  gap: 2px;
  padding: 2px;
  border-radius: 999px;
  background: #e6ebf5;
}

.fn-wrap__seg button {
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

.fn-wrap__seg button:hover { color: var(--md-on-surface, #191c22); }

.fn-wrap__seg button.is-on {
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
}

.fn-wrap__seg button:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-wrap__title {
  font-size: clamp(14px, 4.4cqw, 24px);
  font-weight: 700;
  line-height: 1.34;
  letter-spacing: -.01em;
  color: var(--md-on-surface, #191c22);
  text-wrap: balance;
}

.fn-wrap__para {
  font-size: clamp(10px, 2.7cqw, 13px);
  line-height: 1.7;
  color: var(--md-on-surface-variant, #424752);
  max-width: 34em;
  text-wrap: pretty;
}

/* 三种模式只切 text-wrap，不改文案与宽度 */
.fn-wrap.is-pretty .fn-wrap__title { text-wrap: wrap; }
.fn-wrap.is-normal .fn-wrap__title,
.fn-wrap.is-normal .fn-wrap__para { text-wrap: wrap; }
.fn-wrap.is-balance .fn-wrap__para { text-wrap: wrap; }

@container (max-height: 230px) {
  .fn-wrap__head { display: none; }
  .fn-wrap__para { display: none; }
}

.fn-wrap.is-reduced .fn-wrap__seg button { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-wrap is-balance' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-wrap__head">',
    '  <span class="fn-wrap__kicker">TEXT-WRAP</span>',
    '  <span class="fn-wrap__state"></span>',
    '</div>',
    '<div class="fn-wrap__seg" role="group" aria-label="折行模式">',
    '  <button type="button" data-mode="balance" class="is-on">balance</button>',
    '  <button type="button" data-mode="pretty">pretty</button>',
    '  <button type="button" data-mode="normal">默认</button>',
    '</div>',
    '<h4 class="fn-wrap__title">把提示词拆成可复现的交互样本，让每一次动效都有据可查</h4>',
    '<p class="fn-wrap__para">折行平衡会把标题的字数均匀分到每一行，避免最后一行只剩一两个字；pretty 则让正文尽量不出现孤行与断词，读起来更顺。</p>'
  ].join('');
  stage.appendChild(wrap);

  const state = wrap.querySelector('.fn-wrap__state');
  const buttons = [...wrap.querySelectorAll('.fn-wrap__seg button')];

  const notes = {
    balance: '标题：text-wrap: balance（各行字数均衡）',
    pretty: '正文：text-wrap: pretty（避免孤行）',
    normal: '默认折行：text-wrap: wrap（排满即换行）'
  };

  const setMode = (mode) => {
    wrap.classList.remove('is-balance', 'is-pretty', 'is-normal');
    wrap.classList.add('is-' + mode);
    buttons.forEach((btn) => btn.classList.toggle('is-on', btn.dataset.mode === mode));
    state.textContent = notes[mode];
  };

  const onClick = (event) => {
    const btn = event.target.closest('button[data-mode]');
    if (btn) setMode(btn.dataset.mode);
  };

  wrap.querySelector('.fn-wrap__seg').addEventListener('click', onClick);
  setMode('balance');

  return () => {
    wrap.querySelector('.fn-wrap__seg').removeEventListener('click', onClick);
  };
}
