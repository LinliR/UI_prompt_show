/* 原生深浅色：color-scheme + light-dark() 让面板与原生控件一起换肤，不需要两套变量 */

export const style = `
.fn-theme {
  --bg: #ffffff;
  --fg: #191c22;
  --sub: #424752;
  --line: #c2c7d3;
  --pill: #eef2f9;
  --soft: #f1f5fd;
  --accent: #0b57d0;
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: var(--soft);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
  color: var(--fg);
}

.fn-theme[data-scheme="dark"] {
  --bg: #101a30;
  --fg: #eef3ff;
  --sub: #a9b7d4;
  --line: #2a3a5c;
  --pill: #1b2942;
  --soft: #0a1224;
  --accent: #8fb6ff;
  color-scheme: dark;
}

/* 支持 light-dark() 时不再依赖 data-scheme，只改 color-scheme 就能整体换肤 */
@supports (color: light-dark(#fff, #000)) {
  .fn-theme,
  .fn-theme[data-scheme="dark"] {
    --bg: light-dark(#ffffff, #101a30);
    --fg: light-dark(#191c22, #eef3ff);
    --sub: light-dark(#424752, #a9b7d4);
    --line: light-dark(#c2c7d3, #2a3a5c);
    --pill: light-dark(#eef2f9, #1b2942);
    --soft: light-dark(#f1f5fd, #0a1224);
    --accent: light-dark(#0b57d0, #8fb6ff);
  }
}

.fn-theme__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-theme__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--accent);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color .3s ease;
}

.fn-theme__toggle {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: clamp(26px, 8cqh, 34px);
  padding: 0 clamp(10px, 2.8cqw, 14px);
  border-radius: 999px;
  background: var(--accent);
  color: var(--soft);
  font: inherit;
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, background .3s ease, color .3s ease;
}

.fn-theme__toggle:hover { transform: translateY(-1px); }
.fn-theme__toggle:active { transform: scale(.96); }
.fn-theme__toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.fn-theme__panel {
  display: grid;
  gap: clamp(6px, 1.8cqh, 12px);
  padding: clamp(10px, 3cqw, 18px);
  border-radius: clamp(11px, 3.2cqw, 16px);
  background: var(--bg);
  border: 1px solid var(--line);
  box-shadow: 0 18px 34px -26px rgba(8, 16, 34, .6);
  transition: background .35s ease, border-color .35s ease;
}

.fn-theme__title {
  font-size: clamp(12px, 3.4cqw, 17px);
  font-weight: 700;
  color: var(--fg);
  line-height: 1.35;
  transition: color .35s ease;
}

.fn-theme__text {
  font-size: clamp(9.5px, 2.5cqw, 12px);
  line-height: 1.6;
  color: var(--sub);
  transition: color .35s ease;
}

.fn-theme__controls {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 14px);
  min-width: 0;
}

.fn-theme__check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  color: var(--fg);
  white-space: nowrap;
  cursor: pointer;
  transition: color .35s ease;
}

.fn-theme__check input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--accent);
}

.fn-theme__range {
  flex: 1;
  min-width: 40px;
  display: flex;
}

.fn-theme__range input {
  width: 100%;
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

.fn-theme__chips {
  display: flex;
  gap: 6px;
  min-width: 0;
}

.fn-theme__chips span {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--pill);
  color: var(--sub);
  font-size: clamp(8px, 2.15cqw, 10px);
  white-space: nowrap;
  transition: background .35s ease, color .35s ease;
}

.fn-theme__foot {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--sub);
  opacity: .82;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color .35s ease;
}

@container (max-height: 230px) {
  .fn-theme__head { display: none; }
  .fn-theme__foot { display: none; }
}

.fn-theme.is-reduced .fn-theme__kicker,
.fn-theme.is-reduced .fn-theme__toggle,
.fn-theme.is-reduced .fn-theme__panel,
.fn-theme.is-reduced .fn-theme__title,
.fn-theme.is-reduced .fn-theme__text,
.fn-theme.is-reduced .fn-theme__check,
.fn-theme.is-reduced .fn-theme__chips span,
.fn-theme.is-reduced .fn-theme__foot { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const nativeFn = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('color', 'light-dark(#fff, #000)');

  const wrap = document.createElement('div');
  wrap.className = 'fn-theme' + (reduced ? ' is-reduced' : '');
  wrap.dataset.scheme = 'light';
  wrap.innerHTML = [
    '<div class="fn-theme__head">',
    '  <span class="fn-theme__kicker">LIGHT-DARK()</span>',
    '  <button class="fn-theme__toggle" type="button">切换深色</button>',
    '</div>',
    '<div class="fn-theme__panel">',
    '  <b class="fn-theme__title">原生控件跟着主题一起变</b>',
    '  <p class="fn-theme__text">复选框、滑块、滚动条与系统面板都由 color-scheme 统一换肤。</p>',
    '  <div class="fn-theme__controls">',
    '    <label class="fn-theme__check"><input type="checkbox" checked> 同步系统外观</label>',
    '    <label class="fn-theme__range"><input type="range" min="0" max="100" value="62" aria-label="强度"></label>',
    '  </div>',
    '  <div class="fn-theme__chips"><span>面板</span><span>文字</span><span>描边</span><span>强调色</span></div>',
    '</div>',
    '<div class="fn-theme__foot"></div>'
  ].join('');
  stage.appendChild(wrap);

  const toggle = wrap.querySelector('.fn-theme__toggle');
  const foot = wrap.querySelector('.fn-theme__foot');

  const paint = () => {
    const dark = wrap.dataset.scheme === 'dark';
    toggle.textContent = dark ? '切回浅色' : '切换深色';
    foot.textContent = (nativeFn ? '原生 light-dark()' : '回退：data-scheme 切 CSS 变量') + ' · 当前 color-scheme: ' + (dark ? 'dark' : 'light');
  };

  const onToggle = () => {
    wrap.dataset.scheme = wrap.dataset.scheme === 'dark' ? 'light' : 'dark';
    paint();
  };

  toggle.addEventListener('click', onToggle);
  paint();

  return () => {
    toggle.removeEventListener('click', onToggle);
  };
}
