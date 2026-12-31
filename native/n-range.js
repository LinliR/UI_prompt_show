/* 原生滑块：<input type="range"> + list 刻度 + accent-color 跟随主题 */

let seq = 0;

export const style = `
.fn-range {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(6px, 2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px) clamp(12px, 3.6cqw, 26px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-range__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-range__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-range__badge {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

.fn-range__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-range__label {
  font-size: clamp(11px, 2.9cqw, 14px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
}

.fn-range__val {
  font-family: var(--mono, monospace);
  font-size: clamp(18px, 7cqw, 34px);
  font-weight: 600;
  line-height: 1;
  color: var(--md-primary, #0b57d0);
  font-variant-numeric: tabular-nums;
}

.fn-range__val small {
  font-size: .45em;
  font-weight: 500;
  color: var(--md-outline, #727783);
  margin-left: 2px;
}

.fn-range__input {
  width: 100%;
  height: clamp(26px, 9cqh, 36px);
  margin: 0;
  accent-color: var(--md-primary, #0b57d0);
  cursor: pointer;
  touch-action: manipulation;
}

.fn-range__input:focus-visible {
  outline: 2px solid var(--md-primary, #0b57d0);
  outline-offset: 4px;
  border-radius: 6px;
}

.fn-range__scale {
  display: flex;
  justify-content: space-between;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-on-surface-variant, #424752);
}

.fn-range__bars {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: clamp(10px, 4cqh, 18px);
}

.fn-range__bars i {
  flex: 1;
  border-radius: 2px;
  background: #dfe5f0;
  transition: background .18s ease;
}

.fn-range__bars i.is-on { background: var(--md-primary, #0b57d0); }

@container (max-height: 230px) {
  .fn-range__head { display: none; }
}

.fn-range.is-reduced .fn-range__bars i { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const uid = 'fn-range-' + (++seq);

  const wrap = document.createElement('div');
  wrap.className = 'fn-range' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-range__head">',
    '  <span class="fn-range__kicker">NATIVE RANGE</span>',
    '  <span class="fn-range__badge">accent-color + datalist 刻度</span>',
    '</div>',
    '<div class="fn-range__top"><span class="fn-range__label">音量</span><span class="fn-range__val"><b>64</b><small>%</small></span></div>',
    '<input class="fn-range__input" type="range" min="0" max="100" step="1" value="64" list="' + uid + '" aria-label="音量">',
    '<datalist id="' + uid + '"><option value="0"></option><option value="25"></option><option value="50"></option><option value="75"></option><option value="100"></option></datalist>',
    '<div class="fn-range__bars" aria-hidden="true">' + Array.from({ length: 16 }, () => '<i></i>').join('') + '</div>',
    '<div class="fn-range__scale"><span>静音</span><span>适中</span><span>拉满</span></div>'
  ].join('');
  stage.appendChild(wrap);

  const input = wrap.querySelector('.fn-range__input');
  const val = wrap.querySelector('.fn-range__val b');
  const bars = [...wrap.querySelectorAll('.fn-range__bars i')];

  const paint = () => {
    const value = Number(input.value);
    val.textContent = String(value);
    const lit = Math.round((value / 100) * bars.length);
    bars.forEach((bar, i) => bar.classList.toggle('is-on', i < lit));
  };

  input.addEventListener('input', paint);
  paint();

  return () => {
    input.removeEventListener('input', paint);
  };
}
