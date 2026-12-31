/* 图片对比滑块：拖动手柄改 clip-path: inset()，露出前后两版画面 */

export const style = `
.fx-cmp {
  --pos: 52%;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
  cursor: ew-resize;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  background: #e9eef7;
}

.fx-cmp__layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

/* BEFORE：低饱和线框稿 */
.fx-cmp__layer--before {
  background:
    linear-gradient(rgba(120, 138, 168, .16) 1px, transparent 1px) 0 0 / 22px 22px,
    linear-gradient(90deg, rgba(120, 138, 168, .16) 1px, transparent 1px) 0 0 / 22px 22px,
    linear-gradient(180deg, #f4f7fc 0%, #e6ecf6 100%);
}

.fx-cmp__wf {
  position: absolute;
  border: 1.5px dashed #9fb0c8;
  border-radius: 8px;
  background: rgba(255, 255, 255, .55);
}

.fx-cmp__wf::after {
  content: "";
  position: absolute;
  inset: 22% 18%;
  border-radius: 4px;
  background: repeating-linear-gradient(180deg, #cbd6e6 0 4px, transparent 4px 10px);
}

.fx-cmp__wf--a { left: 9%; top: 14%; width: 34%; height: 12%; }
.fx-cmp__wf--b { left: 9%; top: 34%; width: 56%; height: 22%; border-style: solid; border-color: #b9c6d9; }
.fx-cmp__wf--c { left: 9%; top: 64%; width: 24%; height: 22%; }
.fx-cmp__wf--d { left: 37%; top: 64%; width: 24%; height: 22%; }

/* AFTER：渲染完成的蓝色主视觉 */
.fx-cmp__layer--after {
  clip-path: inset(0 0 0 var(--pos));
  background:
    radial-gradient(circle at 74% 28%, #ffe2a0 0 7%, rgba(255, 226, 160, 0) 7.6%),
    radial-gradient(circle at 74% 28%, rgba(255, 226, 160, .28) 0 13%, transparent 13.6%),
    radial-gradient(120% 90% at 70% 20%, rgba(143, 184, 255, .55), transparent 62%),
    linear-gradient(160deg, #2f6fe0 0%, #1546a3 48%, #0a1c40 100%);
}

.fx-cmp__layer--after::before {
  content: "";
  position: absolute;
  left: 12%;
  top: 26%;
  width: 30%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 28%, #cfe1ff 0%, #4a86f0 46%, #0b3fa0 100%);
  box-shadow: inset 0 3px 0 rgba(255, 255, 255, .5), 0 18px 30px -14px rgba(4, 20, 60, .8);
}

.fx-cmp__layer--after::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 30%;
  background:
    radial-gradient(70% 100% at 30% 0%, rgba(122, 167, 255, .35), transparent 70%),
    linear-gradient(180deg, rgba(8, 20, 46, 0), rgba(6, 16, 38, .75));
}

.fx-cmp__tag {
  position: absolute;
  top: clamp(7px, 2.2cqw, 12px);
  z-index: 3;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  letter-spacing: .1em;
  white-space: nowrap;
  pointer-events: none;
}

.fx-cmp__tag--b {
  left: clamp(8px, 2.4cqw, 14px);
  background: rgba(255, 255, 255, .8);
  color: #44536b;
  border: 1px solid rgba(159, 176, 200, .7);
}

.fx-cmp__tag--a {
  right: clamp(8px, 2.4cqw, 14px);
  background: rgba(8, 18, 40, .42);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, .2);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.fx-cmp__line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos);
  z-index: 4;
  width: 2px;
  margin-left: -1px;
  background: rgba(255, 255, 255, .92);
  box-shadow: 0 0 0 1px rgba(10, 22, 48, .18), 0 0 18px rgba(10, 22, 48, .3);
  pointer-events: none;
}

.fx-cmp__grip {
  position: absolute;
  top: 50%;
  left: 50%;
  width: clamp(30px, 9cqw, 42px);
  height: clamp(30px, 9cqw, 42px);
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: #ffffff;
  color: var(--md-primary, #0b57d0);
  box-shadow: 0 8px 18px -8px rgba(6, 16, 38, .6), 0 0 0 1px rgba(194, 199, 211, .8);
  cursor: ew-resize;
  pointer-events: auto;
}

.fx-cmp__grip svg { width: 52%; height: 52%; }

.fx-cmp__grip:focus-visible {
  outline: 2px solid var(--md-primary, #0b57d0);
  outline-offset: 3px;
}

.fx-cmp__hint {
  position: absolute;
  left: 50%;
  bottom: clamp(7px, 2.2cqh, 12px);
  z-index: 5;
  transform: translateX(-50%);
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(8, 18, 40, .46);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, .16);
  color: #ffffff;
  font-size: clamp(8px, 2.1cqw, 10px);
  white-space: nowrap;
  pointer-events: none;
}

@container (max-height: 160px) {
  .fx-cmp__hint { display: none; }
}
`;

const GRIP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg>';

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const split = clamp(num(params.split, 52), 20, 80);
  const range = clamp(num(params.range, 10), 0, 24);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-cmp' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fx-cmp__layer fx-cmp__layer--before">',
    '  <span class="fx-cmp__wf fx-cmp__wf--a"></span>',
    '  <span class="fx-cmp__wf fx-cmp__wf--b"></span>',
    '  <span class="fx-cmp__wf fx-cmp__wf--c"></span>',
    '  <span class="fx-cmp__wf fx-cmp__wf--d"></span>',
    '  <span class="fx-cmp__tag fx-cmp__tag--b">BEFORE · 线框</span>',
    '</div>',
    '<div class="fx-cmp__layer fx-cmp__layer--after">',
    '  <span class="fx-cmp__tag fx-cmp__tag--a">AFTER · 成品</span>',
    '</div>',
    '<div class="fx-cmp__line">',
    '  <button class="fx-cmp__grip" type="button" role="slider" aria-label="拖动对比前后画面" aria-valuemin="0" aria-valuemax="100">' + GRIP + '</button>',
    '</div>',
    '<span class="fx-cmp__hint">按住左右拖动 · 或用方向键</span>'
  ].join('');
  stage.appendChild(wrap);

  const grip = wrap.querySelector('.fx-cmp__grip');
  let pos = split;
  let alive = true;
  let raf = 0;
  let drag = null;
  let holdUntil = 0;
  let phase = 0;

  const paint = () => {
    wrap.style.setProperty('--pos', pos.toFixed(2) + '%');
    grip.setAttribute('aria-valuenow', String(Math.round(pos)));
    grip.setAttribute('aria-valuetext', '成品露出 ' + Math.round(100 - pos) + '%');
  };

  const hold = () => { holdUntil = performance.now() + 2800; };

  const tick = (now) => {
    if (!alive) return;
    if (!reduced && !drag && range > 0 && now > holdUntil) {
      pos = clamp(split + Math.sin(now / 1100) * range, 4, 96);
      paint();
    }
    raf = requestAnimationFrame(tick);
  };

  const posFromEvent = (event) => {
    const rect = wrap.getBoundingClientRect();
    return clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
  };

  const onDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    hold();
    drag = { pointerId: event.pointerId };
    wrap.setPointerCapture(event.pointerId);
    pos = posFromEvent(event);
    paint();
    event.preventDefault();
  };

  const onMove = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    pos = posFromEvent(event);
    paint();
  };

  const onUp = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag = null;
    hold();
  };

  wrap.addEventListener('pointerdown', onDown);
  wrap.addEventListener('pointermove', onMove);
  wrap.addEventListener('pointerup', onUp);
  wrap.addEventListener('pointercancel', onUp);

  grip.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === 'ArrowLeft') pos = clamp(pos - step, 0, 100);
    else if (event.key === 'ArrowRight') pos = clamp(pos + step, 0, 100);
    else if (event.key === 'Home') pos = 0;
    else if (event.key === 'End') pos = 100;
    else return;
    event.preventDefault();
    hold();
    paint();
  });

  paint();
  if (!reduced && range > 0) raf = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    wrap.removeEventListener('pointerdown', onDown);
    wrap.removeEventListener('pointermove', onMove);
    wrap.removeEventListener('pointerup', onUp);
    wrap.removeEventListener('pointercancel', onUp);
  };
}
