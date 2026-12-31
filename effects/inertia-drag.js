/* 惯性拖拽：松手不是停，是带着残余速度继续滑，靠摩擦慢慢停下 */

export const style = `
.fx-drag {
  --fric: .95;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 10px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 18px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  user-select: none;
}

.fx-drag__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-drag__k {
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fx-drag__vel {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(9px, 2.5cqw, 11px);
  color: var(--md-primary, #0b57d0);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fx-drag__view {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 11px;
  touch-action: pan-y;
  cursor: grab;
}

.fx-drag__view.is-down { cursor: grabbing; }

.fx-drag__track {
  display: flex;
  height: 100%;
  gap: clamp(6px, 2cqw, 12px);
  width: max-content;
  padding: 2px;
  will-change: transform;
}

.fx-drag__card {
  position: relative;
  flex: none;
  width: clamp(92px, 33cqw, 156px);
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(6px, 2cqw, 12px);
  border-radius: 10px;
  color: #ffffff;
  overflow: hidden;
}

.fx-drag__card::after {
  content: "";
  position: absolute;
  right: -20%;
  bottom: -30%;
  width: 60%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(255, 255, 255, .16);
}

.fx-drag__n {
  position: relative;
  z-index: 1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.4cqw, 11px);
  opacity: .7;
}

.fx-drag__t {
  position: relative;
  z-index: 1;
  font-size: clamp(12px, 3.6cqw, 17px);
  font-weight: 700;
}

.fx-drag__cap {
  font-size: clamp(9px, 2.5cqw, 11px);
  color: var(--md-outline, #767969);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-drag.is-reduced .fx-drag__view { cursor: default; }
`;

const CARDS = [
  { n: '01', t: '极光蓝', bg: 'linear-gradient(150deg, #3f8cff, #0b57d0)' },
  { n: '02', t: '靛青夜', bg: 'linear-gradient(150deg, #4a5fd0, #1d2c7e)' },
  { n: '03', t: '深湖青', bg: 'linear-gradient(150deg, #1a92be, #075c84)' },
  { n: '04', t: '冰川白', bg: 'linear-gradient(150deg, #7fb0e8, #3d6fb8)' },
  { n: '05', t: '星云紫', bg: 'linear-gradient(150deg, #7466e0, #3f3393)' },
  { n: '06', t: '石墨黑', bg: 'linear-gradient(150deg, #47536b, #1b2233)' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const friction = clamp(num(params.friction, 0.95), 0.9, 0.99);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-drag';
  wrap.style.setProperty('--fric', String(friction));
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-drag__top"><span class="fx-drag__k">惯性拖拽 · 松手还在滑</span><span class="fx-drag__vel">v 0.00</span></div>',
    '<div class="fx-drag__view"><div class="fx-drag__track">',
    CARDS.map((card) => '<div class="fx-drag__card" style="background:' + card.bg + '"><span class="fx-drag__n">' + card.n + '</span><span class="fx-drag__t">' + card.t + '</span></div>').join(''),
    '</div></div>',
    '<div class="fx-drag__cap">按住往左拖，再快速甩出去；阻尼越大越"黏"</div>'
  ].join('');
  stage.appendChild(wrap);

  const view = wrap.querySelector('.fx-drag__view');
  const track = wrap.querySelector('.fx-drag__track');
  const velOut = wrap.querySelector('.fx-drag__vel');

  let alive = true;
  let x = 0;
  let v = 0;           // px / ms
  let dragging = false;
  let startX = 0;
  let startPos = 0;
  let lastX = 0;
  let lastT = 0;
  let frame = 0;
  let autoTimer = 0;
  let userTouchedAt = -Infinity;

  const bounds = () => {
    const min = Math.min(0, view.clientWidth - track.scrollWidth);
    return { min, max: 0 };
  };

  const paint = () => {
    track.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
    velOut.textContent = 'v ' + Math.abs(v).toFixed(2);
  };

  const step = () => {
    if (!alive) return;
    const dt = 16.67;
    const { min, max } = bounds();
    x += v * dt;
    v *= Math.pow(friction, 1);   // 每帧乘一次摩擦，速度指数衰减

    if (x < min) {
      x = min + (x - min) * 0.35; // 越界：橡皮筋一样拉住
      v *= 0.55;
    } else if (x > max) {
      x = max + (x - max) * 0.35;
      v *= 0.55;
    }

    const settled = Math.abs(v) < 0.015 && x >= min - 1 && x <= max + 1;
    if (settled) {
      x = clamp(x, min, max);
      v = 0;
      paint();
      frame = 0;
      maybeAuto();
      return;
    }
    paint();
    frame = requestAnimationFrame(step);
  };

  const kick = () => {
    if (!frame && alive) frame = requestAnimationFrame(step);
  };

  const onDown = (event) => {
    dragging = true;
    userTouchedAt = performance.now();
    clearTimeout(autoTimer);
    cancelAnimationFrame(frame);
    frame = 0;
    v = 0;
    startX = event.clientX;
    startPos = x;
    lastX = event.clientX;
    lastT = performance.now();
    view.classList.add('is-down');
    view.setPointerCapture(event.pointerId);
  };

  view.addEventListener('pointerdown', onDown);

  view.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastT);
    const dx = event.clientX - lastX;
    // 指数平滑出来的速度，比"两次采样直接相减"稳得多
    v = v * 0.72 + (dx / dt) * 0.28;
    lastX = event.clientX;
    lastT = now;
    x = startPos + (event.clientX - startX);
    const { min, max } = bounds();
    if (x < min) x = min + (x - min) * 0.35;
    if (x > max) x = max + (x - max) * 0.35;
    paint();
  });

  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    view.classList.remove('is-down');
    // 停住超过 90ms 才松手，说明是在原地按住，不该有惯性
    if (performance.now() - lastT > 90) v = 0;
    if (reduced) {
      const { min, max } = bounds();
      x = clamp(x, min, max);
      v = 0;
      paint();
      maybeAuto();
      return;
    }
    kick();
  };

  view.addEventListener('pointerup', onUp);
  view.addEventListener('pointercancel', onUp);

  // 拖动后浏览器会补发 click，别冒到卡片上去开弹层
  wrap.addEventListener('click', (event) => {
    event.stopPropagation();
  }, true);

  // 自动演示：没人碰时，从一头甩到另一头
  const maybeAuto = () => {
    if (reduced || !alive) return;
    if (performance.now() - userTouchedAt < 5200) return;
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      if (!alive || dragging) return;
      const { min } = bounds();
      const mag = 1.1 + 2.2 * ((friction - 0.9) / 0.09);
      v = x <= min + 6 ? mag : -mag;
      kick();
    }, 1400);
  };

  paint();
  if (!reduced) autoTimer = setTimeout(() => { v = -1.6; kick(); }, 900);

  return () => {
    alive = false;
    clearTimeout(autoTimer);
    cancelAnimationFrame(frame);
  };
}
