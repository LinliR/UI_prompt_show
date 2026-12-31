/* 原生取色器：<input type="color"> 弹出系统调色板，input 事件实时回传十六进制值 */

export const style = `
.fn-color {
  --c1: #0b57d0;
  --c2: #7aa7ff;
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

.fn-color__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-color__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-color__hex {
  font-family: var(--mono, monospace);
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

.fn-color__preview {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 12px);
  padding: clamp(8px, 2.4cqw, 14px);
  border-radius: clamp(10px, 3cqw, 16px);
  background: color-mix(in srgb, var(--c1) 9%, #ffffff);
  border: 1px solid color-mix(in srgb, var(--c1) 28%, #ffffff);
  transition: background .25s ease, border-color .25s ease;
}

.fn-color__dot {
  flex: none;
  width: clamp(26px, 8.4cqw, 40px);
  height: clamp(26px, 8.4cqw, 40px);
  border-radius: 50%;
  background: var(--c1);
  box-shadow: 0 8px 18px -10px var(--c1);
  transition: background .25s ease;
}

.fn-color__meta {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 1px;
}

.fn-color__meta b {
  font-size: clamp(11.5px, 3.1cqw, 15px);
  font-weight: 700;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-color__meta small {
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-color__pill {
  flex: none;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--c2);
  color: #ffffff;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  font-weight: 600;
  transition: background .25s ease;
}

.fn-color__row {
  display: flex;
  align-items: center;
  gap: clamp(10px, 3cqw, 18px);
}

.fn-color__pick {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: clamp(9.5px, 2.5cqw, 12px);
  color: var(--md-on-surface-variant, #424752);
  cursor: pointer;
}

.fn-color__pick input[type="color"] {
  -webkit-appearance: none;
  appearance: none;
  width: clamp(26px, 8cqw, 36px);
  height: clamp(26px, 8cqw, 36px);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  cursor: pointer;
  overflow: hidden;
  transition: transform .2s ease;
}

.fn-color__pick input[type="color"]:hover { transform: scale(1.06); }
.fn-color__pick input[type="color"]:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-color__pick input[type="color"]::-webkit-color-swatch-wrapper { padding: 0; }

.fn-color__pick input[type="color"]::-webkit-color-swatch {
  border: 2px solid #ffffff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--md-outline-variant, #c2c7d3);
}

.fn-color__tip {
  margin-left: auto;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-color__head { display: none; }
  .fn-color__tip { display: none; }
}

.fn-color.is-reduced .fn-color__preview,
.fn-color.is-reduced .fn-color__dot,
.fn-color.is-reduced .fn-color__pill { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-color' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-color__head">',
    '  <span class="fn-color__kicker">NATIVE COLOR PICKER</span>',
    '  <span class="fn-color__hex" role="status"></span>',
    '</div>',
    '<div class="fn-color__preview">',
    '  <span class="fn-color__dot" aria-hidden="true"></span>',
    '  <div class="fn-color__meta"><b>主题色预览</b><small>改颜色，系统面板实时回传 HEX</small></div>',
    '  <span class="fn-color__pill">标签</span>',
    '</div>',
    '<div class="fn-color__row">',
    '  <label class="fn-color__pick"><input type="color" value="#0b57d0" aria-label="主色"><span>主色</span></label>',
    '  <label class="fn-color__pick"><input type="color" value="#7aa7ff" aria-label="点缀色"><span>点缀</span></label>',
    '  <span class="fn-color__tip">点击色块调起取色器</span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const c1 = wrap.querySelector('input[aria-label="主色"]');
  const c2 = wrap.querySelector('input[aria-label="点缀色"]');
  const hex = wrap.querySelector('.fn-color__hex');

  const paint = () => {
    wrap.style.setProperty('--c1', c1.value);
    wrap.style.setProperty('--c2', c2.value);
    hex.textContent = c1.value.toUpperCase() + ' / ' + c2.value.toUpperCase();
  };

  c1.addEventListener('input', paint);
  c2.addEventListener('input', paint);
  paint();

  return () => {
    c1.removeEventListener('input', paint);
    c2.removeEventListener('input', paint);
  };
}
