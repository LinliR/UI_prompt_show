/* 双向范围滑块：两个手柄约束在 [min, max] 且保持最小间隔，键盘可操作 */

export const style = `
.fx-dual {
  --dur: 240ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.8cqh, 18px);
  width: 100%;
  height: 100%;
  padding: clamp(11px, 3.2cqw, 24px) clamp(12px, 3.6cqw, 28px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.fx-dual__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fx-dual__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fx-dual__val {
  font-family: var(--mono, monospace);
  font-size: clamp(10px, 2.8cqw, 13px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.fx-dual__hist {
  display: flex;
  align-items: flex-end;
  gap: clamp(2px, .8cqw, 5px);
  height: clamp(28px, 15cqh, 64px);
  padding: 0 2px;
}

.fx-dual__bar {
  flex: 1;
  height: calc(var(--h) * 100%);
  min-height: 3px;
  border-radius: 3px 3px 1px 1px;
  background: #dfe5f0;
  transition: background .22s ease, transform .26s cubic-bezier(.34, 1.3, .64, 1);
  transform: scaleY(.86);
  transform-origin: bottom center;
}

.fx-dual__bar.is-in {
  background: linear-gradient(180deg, #6f9cff, #0b57d0);
  transform: scaleY(1);
}

.fx-dual__slider {
  position: relative;
  height: clamp(26px, 8cqh, 34px);
  margin: 0 clamp(6px, 2cqw, 10px);
  touch-action: none;
}

.fx-dual__rail {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 5px;
  margin-top: -2.5px;
  border-radius: 999px;
  background: #e2e8f3;
}

.fx-dual__fill {
  position: absolute;
  top: 50%;
  height: 5px;
  margin-top: -2.5px;
  border-radius: 999px;
  background: linear-gradient(90deg, #0b57d0, #5c8ff0);
}

.fx-dual__thumb {
  position: absolute;
  top: 50%;
  width: clamp(18px, 5.4cqw, 24px);
  height: clamp(18px, 5.4cqw, 24px);
  margin: calc(clamp(18px, 5.4cqw, 24px) / -2) 0 0 calc(clamp(18px, 5.4cqw, 24px) / -2);
  padding: 0;
  border: 2px solid var(--md-primary, #0b57d0);
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 5px 12px -5px rgba(11, 63, 160, .6);
  cursor: grab;
  touch-action: none;
  transition: transform .18s ease, box-shadow .18s ease;
}

.fx-dual__thumb::after {
  content: "";
  position: absolute;
  inset: 34%;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
  opacity: .18;
}

.fx-dual__thumb:hover { transform: scale(1.1); }
.fx-dual__thumb.is-dragging { cursor: grabbing; transform: scale(1.16); box-shadow: 0 8px 16px -5px rgba(11, 63, 160, .7); }

.fx-dual__thumb:focus-visible {
  outline: 2px solid var(--md-primary, #0b57d0);
  outline-offset: 3px;
}

.fx-dual__cap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(8.5px, 2.3cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
}

.fx-dual__cap b {
  font-family: var(--mono, monospace);
  font-weight: 500;
  color: var(--md-primary, #0b57d0);
}

.fx-dual.is-reduced .fx-dual__bar,
.fx-dual.is-reduced .fx-dual__thumb { transition: none; }

@container (max-height: 170px) {
  .fx-dual__cap { display: none; }
  .fx-dual__hist { height: clamp(22px, 13cqh, 36px); }
}
`;

const HEIGHTS = [0.28, 0.42, 0.36, 0.55, 0.72, 0.9, 0.78, 0.64, 0.82, 1, 0.86, 0.6, 0.46, 0.3];
const MAX = 1000;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const gap = clamp(num(params.gap, 80), 0, 300);
  const step = 10;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-dual' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fx-dual__head">',
    '  <span class="fx-dual__kicker">DUAL RANGE</span>',
    '  <span class="fx-dual__val"></span>',
    '</div>',
    '<div class="fx-dual__hist" aria-hidden="true">',
    HEIGHTS.map((h) => '<i class="fx-dual__bar" style="--h:' + h + '"></i>').join(''),
    '</div>',
    '<div class="fx-dual__slider">',
    '  <div class="fx-dual__rail"></div>',
    '  <div class="fx-dual__fill"></div>',
    '  <button class="fx-dual__thumb" type="button" data-thumb="min" role="slider" aria-label="最低价" aria-valuemin="0" aria-valuemax="1000"></button>',
    '  <button class="fx-dual__thumb" type="button" data-thumb="max" role="slider" aria-label="最高价" aria-valuemin="0" aria-valuemax="1000"></button>',
    '</div>',
    '<div class="fx-dual__cap"><span>按住手柄拖动 · <b>← →</b> 微调</span><span>最小间隔 <b>' + gap + '</b></span></div>'
  ].join('');
  stage.appendChild(wrap);

  const valEl = wrap.querySelector('.fx-dual__val');
  const slider = wrap.querySelector('.fx-dual__slider');
  const fill = wrap.querySelector('.fx-dual__fill');
  const bars = [...wrap.querySelectorAll('.fx-dual__bar')];
  const thumbMin = wrap.querySelector('[data-thumb="min"]');
  const thumbMax = wrap.querySelector('[data-thumb="max"]');

  let lo = 240;
  let hi = 720;
  let alive = true;
  let raf = 0;
  let drag = null;
  let holdUntil = 0;

  const paint = () => {
    const L = (lo / MAX) * 100;
    const R = (hi / MAX) * 100;
    thumbMin.style.left = L + '%';
    thumbMax.style.left = R + '%';
    fill.style.left = L + '%';
    fill.style.width = Math.max(0, R - L) + '%';
    valEl.textContent = '¥' + lo + ' – ¥' + hi;
    thumbMin.setAttribute('aria-valuenow', String(lo));
    thumbMin.setAttribute('aria-valuemax', String(Math.max(0, hi - gap)));
    thumbMax.setAttribute('aria-valuenow', String(hi));
    thumbMax.setAttribute('aria-valuemin', String(Math.min(MAX, lo + gap)));
    bars.forEach((bar, i) => {
      const center = ((i + 0.5) / bars.length) * MAX;
      bar.classList.toggle('is-in', center >= lo && center <= hi);
    });
  };

  const setLo = (value) => {
    lo = clamp(Math.round(value / step) * step, 0, Math.max(0, hi - gap));
  };

  const setHi = (value) => {
    hi = clamp(Math.round(value / step) * step, Math.min(MAX, lo + gap), MAX);
  };

  const valueFromX = (clientX) => {
    const rect = slider.getBoundingClientRect();
    return clamp(((clientX - rect.left) / rect.width) * MAX, 0, MAX);
  };

  const hold = () => { holdUntil = performance.now() + 3200; };

  const startDrag = (which) => (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    hold();
    drag = { which, pointerId: event.pointerId };
    const thumb = which === 'min' ? thumbMin : thumbMax;
    thumb.classList.add('is-dragging');
    thumb.setPointerCapture(event.pointerId);
    const value = valueFromX(event.clientX);
    if (which === 'min') setLo(value); else setHi(value);
    paint();
    event.preventDefault();
  };

  const moveDrag = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const value = valueFromX(event.clientX);
    if (drag.which === 'min') setLo(value); else setHi(value);
    paint();
  };

  const endDrag = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const thumb = drag.which === 'min' ? thumbMin : thumbMax;
    thumb.classList.remove('is-dragging');
    drag = null;
    hold();
  };

  [[thumbMin, 'min'], [thumbMax, 'max']].forEach(([thumb, which]) => {
    thumb.addEventListener('pointerdown', startDrag(which));
    thumb.addEventListener('keydown', (event) => {
      const delta = event.shiftKey ? 50 : step;
      let next = null;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = -delta;
      else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = delta;
      else if (event.key === 'Home') next = which === 'min' ? 0 : lo + gap;
      else if (event.key === 'End') next = which === 'min' ? hi - gap : MAX;
      if (next === null) return;
      event.preventDefault();
      hold();
      if (event.key === 'Home' || event.key === 'End') {
        if (which === 'min') setLo(next); else setHi(next);
      } else if (which === 'min') setLo(lo + next);
      else setHi(hi + next);
      paint();
    });
  });

  // 自动演示：区间缓慢呼吸；用户拖过就暂停几秒
  let phase = 0;
  const tick = (now) => {
    if (!alive) return;
    if (!reduced && !drag && now > holdUntil) {
      phase = now / 1700;
      const span = 380;
      setLo(380 + Math.sin(phase) * 150);
      setHi(760 + Math.sin(phase * 0.8 + 0.9) * 160);
      // 保证最小间隔
      if (hi - lo < gap) hi = Math.min(MAX, lo + gap);
      paint();
    }
    raf = requestAnimationFrame(tick);
  };

  // 拖拽期间监听窗口：避免手柄位移后捕获丢失；自动呼吸遇到 drag 直接让路
  window.addEventListener('pointermove', moveDrag);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  paint();
  if (!reduced) raf = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', moveDrag);
    window.removeEventListener('pointerup', endDrag);
    window.removeEventListener('pointercancel', endDrag);
  };
}
