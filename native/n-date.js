/* 原生日期时间：<input type="date|time"> 由浏览器接管系统面板，showPicker() 主动唤起 */

export const style = `
.fn-date {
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

.fn-date__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-date__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-date__badge {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-date__row {
  display: flex;
  align-items: flex-end;
  gap: clamp(6px, 2cqw, 12px);
}

.fn-date__field {
  flex: 1 1 0;
  min-width: 0;
  display: grid;
  gap: 4px;
}

.fn-date__field > span {
  font-size: clamp(9px, 2.4cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
}

.fn-date__field input {
  width: 100%;
  min-width: 0;
  height: clamp(32px, 10cqh, 44px);
  padding: 0 clamp(8px, 2.2cqw, 12px);
  border-radius: 10px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  font: inherit;
  font-size: clamp(11px, 2.8cqw, 14px);
  color: var(--md-on-surface, #191c22);
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}

.fn-date__field input:focus {
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .16);
}

.fn-date__field input::-webkit-calendar-picker-indicator {
  cursor: pointer;
  opacity: .72;
}

.fn-date__row2 {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 12px);
  min-width: 0;
}

.fn-date__btn {
  flex: none;
  height: clamp(28px, 8.6cqh, 36px);
  padding: 0 clamp(10px, 3cqw, 16px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font: inherit;
  font-size: clamp(10px, 2.7cqw, 12.5px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, box-shadow .2s ease;
}

.fn-date__btn:hover { box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }
.fn-date__btn:active { transform: scale(.96); }
.fn-date__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-date__out {
  flex: 1;
  min-width: 0;
  font-family: var(--mono, monospace);
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-date__head { display: none; }
}

.fn-date.is-reduced .fn-date__field input,
.fn-date.is-reduced .fn-date__btn { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-date' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-date__head">',
    '  <span class="fn-date__kicker">NATIVE DATE PICKER</span>',
    '  <span class="fn-date__badge">系统日历面板 · 无需 JS 组件</span>',
    '</div>',
    '<div class="fn-date__row">',
    '  <label class="fn-date__field"><span>入住日期</span><input type="date" value="2026-12-31" aria-label="入住日期"></label>',
    '  <label class="fn-date__field"><span>到店时间</span><input type="time" value="14:30" aria-label="到店时间"></label>',
    '</div>',
    '<div class="fn-date__row2">',
    '  <button class="fn-date__btn" type="button">打开选择器</button>',
    '  <span class="fn-date__out" role="status"></span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const date = wrap.querySelector('input[type="date"]');
  const time = wrap.querySelector('input[type="time"]');
  const btn = wrap.querySelector('.fn-date__btn');
  const out = wrap.querySelector('.fn-date__out');

  const paint = () => {
    out.textContent = 'value → ' + (date.value || '—') + ' ' + (time.value || '—');
  };

  const onPick = () => {
    if (typeof date.showPicker === 'function') {
      try {
        date.showPicker();
        return;
      } catch (_) {
        /* 不在用户手势里时 showPicker 会抛错，退回聚焦 */
      }
    }
    date.focus();
  };

  date.addEventListener('input', paint);
  time.addEventListener('input', paint);
  btn.addEventListener('click', onPick);
  paint();

  return () => {
    date.removeEventListener('input', paint);
    time.removeEventListener('input', paint);
    btn.removeEventListener('click', onPick);
  };
}
