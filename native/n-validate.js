/* 原生表单校验：required / type=email 由浏览器拦截提交并弹出提示气泡，:user-invalid 负责样式 */

export const style = `
.fn-valid {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.4cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-valid__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-valid__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-valid__badge {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-valid__form {
  display: grid;
  gap: clamp(6px, 1.8cqh, 12px);
}

.fn-valid__field {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.fn-valid__field > span {
  font-size: clamp(9.5px, 2.5cqw, 12px);
  font-weight: 500;
  color: var(--md-on-surface-variant, #424752);
}

.fn-valid__field input {
  width: 100%;
  min-width: 0;
  height: clamp(34px, 10cqh, 46px);
  padding: 0 clamp(10px, 2.8cqw, 14px);
  border-radius: 10px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  font: inherit;
  font-size: clamp(11.5px, 2.9cqw, 14px);
  color: var(--md-on-surface, #191c22);
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}

.fn-valid__field input:focus {
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .16);
}

/* 只在用户交互过之后标红，页面刚打开不会一片红 */
.fn-valid__field input:user-invalid {
  border-color: #b3261e;
  box-shadow: 0 0 0 3px rgba(179, 38, 30, .14);
}

.fn-valid__field input:user-valid {
  border-color: #2e9e6b;
}

.fn-valid__field input::placeholder { color: #9aa3b5; }

.fn-valid__foot {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 12px);
  min-width: 0;
}

.fn-valid__btn {
  flex: none;
  height: clamp(30px, 9cqh, 38px);
  padding: 0 clamp(12px, 3.2cqw, 18px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font: inherit;
  font-size: clamp(10.5px, 2.7cqw, 12.5px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, box-shadow .2s ease;
}

.fn-valid__btn:hover { box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }
.fn-valid__btn:active { transform: scale(.96); }
.fn-valid__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-valid__state {
  flex: 1;
  min-width: 0;
  font-size: clamp(9px, 2.4cqw, 11.5px);
  line-height: 1.5;
  color: var(--md-on-surface-variant, #424752);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fn-valid__state.is-ok { color: #146c43; font-weight: 600; }

@container (max-height: 230px) {
  .fn-valid__head { display: none; }
}

.fn-valid.is-reduced .fn-valid__field input,
.fn-valid.is-reduced .fn-valid__btn { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-valid' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-valid__head">',
    '  <span class="fn-valid__kicker">CONSTRAINT VALIDATION</span>',
    '  <span class="fn-valid__badge">required · type=email · :user-invalid</span>',
    '</div>',
    '<form class="fn-valid__form" action="#">',
    '  <label class="fn-valid__field"><span>工作邮箱</span>',
    '    <input type="email" name="email" required placeholder="you@studio.com" autocomplete="email" aria-label="工作邮箱">',
    '  </label>',
    '  <div class="fn-valid__foot">',
    '    <button class="fn-valid__btn" type="submit">订阅周报</button>',
    '    <span class="fn-valid__state" role="status">留空或格式错误时，浏览器会自己拦下并提示</span>',
    '  </div>',
    '</form>'
  ].join('');
  stage.appendChild(wrap);

  const form = wrap.querySelector('form');
  const input = wrap.querySelector('input');
  const state = wrap.querySelector('.fn-valid__state');

  const setIdle = (text) => {
    state.classList.remove('is-ok');
    state.textContent = text;
  };

  const onSubmit = (event) => {
    event.preventDefault();          // 只有校验通过，submit 事件才会触发
    state.classList.add('is-ok');
    state.textContent = '校验通过 · 已由 submit 接管';
  };

  const onInput = () => {
    if (!input.value.trim()) {
      setIdle('必填：清空后提交会被浏览器原生气泡拦下');
    } else if (input.checkValidity()) {
      state.classList.add('is-ok');
      state.textContent = '格式正确 · 可以提交';
    } else {
      setIdle('格式还没通过：type=email 会拦截并弹出提示');
    }
  };

  form.addEventListener('submit', onSubmit);
  input.addEventListener('input', onInput);

  return () => {
    form.removeEventListener('submit', onSubmit);
    input.removeEventListener('input', onInput);
  };
}
