/* 滑动确认：连续滑动代替一次点击，拖满阈值才生效，防误触 */

export const style = `
.fx-slide {
  --dur: 420ms;
  --p: 0;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 2.4cqh, 16px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f2f6fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.fx-slide__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .18em;
  color: var(--md-primary, #0b57d0);
}

.fx-slide__track {
  position: relative;
  width: min(100%, 440px);
  height: clamp(42px, 16cqh, 58px);
  border-radius: 999px;
  background: #e8edf6;
  box-shadow: inset 0 1px 3px rgba(16, 28, 52, .14);
  overflow: hidden;
  touch-action: none;
}

.fx-slide__fill {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #cfe0ff, #8fb6ff);
  transition: width var(--dur) cubic-bezier(.2, .8, .2, 1), background .24s ease;
}

.fx-slide.is-armed .fx-slide__fill {
  background: linear-gradient(90deg, #ffb3ae, #e5484d);
}

.fx-slide.is-confirmed .fx-slide__fill {
  background: linear-gradient(90deg, #b9f0d0, #3ecf8e);
}

.fx-slide__label {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 0 clamp(44px, 13cqw, 56px);
  font-size: clamp(10px, 2.9cqw, 13px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #424752);
  pointer-events: none;
  white-space: nowrap;
}

.fx-slide__label span {
  grid-area: 1 / 1;
  transition: opacity .2s ease, transform .24s ease;
}

.fx-slide__label .is-hint2 { opacity: 0; transform: translateY(6px); }
.fx-slide.is-armed .fx-slide__label .is-hint1 { opacity: 0; transform: translateY(-6px); }
.fx-slide.is-armed .fx-slide__label .is-hint2 { opacity: 1; transform: none; color: #b3261e; }
.fx-slide.is-confirmed .fx-slide__label .is-hint1,
.fx-slide.is-confirmed .fx-slide__label .is-hint2 { opacity: 0; }
.fx-slide__label .is-hint3 { opacity: 0; color: #146c43; }
.fx-slide.is-confirmed .fx-slide__label .is-hint3 { opacity: 1; }

.fx-slide__thumb {
  position: absolute;
  top: 50%;
  left: 4px;
  width: clamp(34px, 12cqw, 46px);
  height: clamp(34px, 12cqw, 46px);
  margin-top: calc(clamp(34px, 12cqw, 46px) / -2);
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #ffffff;
  color: var(--md-primary, #0b57d0);
  box-shadow: 0 6px 14px -6px rgba(11, 63, 160, .55), 0 0 0 1px rgba(194, 199, 211, .8);
  cursor: grab;
  touch-action: none;
  will-change: transform;
  transform: translateX(var(--x, 0px));
  transition: transform var(--dur) cubic-bezier(.2, .8, .2, 1), background .24s ease, color .24s ease;
}

.fx-slide__thumb svg { width: 46%; height: 46%; }

.fx-slide.is-armed .fx-slide__thumb { color: #b3261e; }
.fx-slide.is-confirmed .fx-slide__thumb { background: #3ecf8e; color: #ffffff; cursor: default; }
.fx-slide.is-dragging .fx-slide__thumb { transition: background .24s ease, color .24s ease; cursor: grabbing; }
.fx-slide.is-dragging .fx-slide__fill { transition: background .24s ease; }
.fx-slide:not(.is-dragging):not(.is-confirmed):not(.is-reduced) .fx-slide__thumb {
  animation: fx-slide-nudge 2.8s ease-in-out infinite;
}

@keyframes fx-slide-nudge {
  0%, 55%, 100% { transform: translateX(0); }
  68%, 80% { transform: translateX(min(14px, 3.4cqw)); }
}

.fx-slide__cap {
  font-size: clamp(9px, 2.5cqw, 11px);
  color: var(--md-outline, #727783);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.fx-slide.is-reduced .fx-slide__label span { transition: none; }
.fx-slide.is-reduced .fx-slide__thumb { animation: none; }
.fx-slide.is-reduced .fx-slide__fill { transition: background .24s ease; }
.fx-slide.is-reduced .fx-slide__thumb { transition: background .24s ease, color .24s ease; }
`;

const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const threshold = clamp(num(params.threshold, 92), 60, 100) / 100;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-slide' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fx-slide__kicker">SLIDE TO CONFIRM</div>',
    '<div class="fx-slide__track">',
    '  <div class="fx-slide__fill"></div>',
    '  <div class="fx-slide__label">',
    '    <span class="is-hint1">滑动确认删除</span>',
    '    <span class="is-hint2">松手即可删除</span>',
    '    <span class="is-hint3">已确认 · 即将重置</span>',
    '  </div>',
    '  <button class="fx-slide__thumb" type="button" aria-label="向右拖动以确认删除" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" role="slider">' + ARROW + '</button>',
    '</div>',
    '<div class="fx-slide__cap"></div>'
  ].join('');
  stage.appendChild(wrap);

  const cap = wrap.querySelector('.fx-slide__cap');
  cap.textContent = '拖到 ' + Math.round(threshold * 100) + '% 松手才生效 · 不到阈值自动弹回';
  const track = wrap.querySelector('.fx-slide__track');
  const thumb = wrap.querySelector('.fx-slide__thumb');
  const fill = wrap.querySelector('.fx-slide__fill');

  let x = 0;
  let maxX = 0;
  let ratio = 0;
  let drag = null;
  let resetTimer = 0;
  let alive = true;
  let confirmed = false;

  const measure = () => {
    maxX = Math.max(0, track.clientWidth - thumb.offsetWidth - 8);
  };

  const paint = () => {
    const r = maxX ? x / maxX : 0;
    ratio = r;
    wrap.style.setProperty('--x', x + 'px');
    thumb.style.setProperty('--x', x + 'px');
    fill.style.width = (x + thumb.offsetWidth + 4) + 'px';
    wrap.style.setProperty('--p', r.toFixed(3));
    const armed = !confirmed && r >= threshold;
    wrap.classList.toggle('is-armed', armed);
    thumb.setAttribute('aria-valuenow', String(Math.round(r * 100)));
  };

  const settle = (to, spring) => {
    x = to;
    wrap.classList.remove('is-dragging');
    if (reduced) {
      thumb.style.transition = 'none';
      fill.style.transition = 'none';
    }
    paint();
    if (reduced) {
      void thumb.offsetWidth;
      thumb.style.transition = '';
      fill.style.transition = '';
    }
    return spring;
  };

  const reset = () => {
    clearTimeout(resetTimer);
    confirmed = false;
    wrap.classList.remove('is-confirmed', 'is-armed');
    thumb.innerHTML = ARROW;
    settle(0);
  };

  const confirm = () => {
    confirmed = true;
    wrap.classList.remove('is-armed', 'is-dragging');
    wrap.classList.add('is-confirmed');
    thumb.innerHTML = CHECK;
    x = maxX;
    paint();
    resetTimer = setTimeout(() => {
      if (!alive) return;
      reset();
    }, 1900);
  };

  const onDown = (event) => {
    if (confirmed) return;
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    clearTimeout(resetTimer);
    measure();
    drag = { pointerId: event.pointerId, startX: event.clientX, base: x };
    thumb.setPointerCapture(event.pointerId);
    wrap.classList.add('is-dragging');
    event.preventDefault();
  };

  const onMove = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const raw = drag.base + (event.clientX - drag.startX);
    x = clamp(raw, 0, maxX);
    paint();
  };

  const onUp = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag = null;
    if (ratio >= threshold - 0.001) {
      confirm();
    } else {
      wrap.classList.remove('is-dragging');
      settle(0);
    }
  };

  thumb.addEventListener('pointerdown', onDown);
  // 移动 / 抬起挂在 window：即使指针捕获被动画或合成事件打断也能收到
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  thumb.addEventListener('keydown', (event) => {
    if (confirmed) return;
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End', 'Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    measure();
    clearTimeout(resetTimer);
    if (event.key === 'ArrowRight') x = clamp(x + maxX * 0.12, 0, maxX);
    else if (event.key === 'ArrowLeft') x = clamp(x - maxX * 0.12, 0, maxX);
    else if (event.key === 'Home') x = 0;
    else if (event.key === 'End' || event.key === 'Enter' || event.key === ' ') x = maxX;
    paint();
    if (x >= maxX || (event.key === 'Enter' || event.key === ' ') && ratio >= threshold - 0.001) confirm();
  });

  measure();
  paint();

  return () => {
    alive = false;
    clearTimeout(resetTimer);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
  };
}
