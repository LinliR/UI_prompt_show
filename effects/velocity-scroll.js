/* 滚动速度驱动：把滚动速度映射成倾斜与模糊，快的时候画面被"带歪" */

export const style = `
.fx-vel {
  --tilt: 7;
  --blur: 2.5;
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
}

.fx-vel__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-vel__k {
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fx-vel__read {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(9px, 2.5cqw, 11px);
  color: var(--md-primary, #0b57d0);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fx-vel__view {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: 11px;
  scrollbar-width: none;
  overscroll-behavior: contain;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%);
}

.fx-vel__view::-webkit-scrollbar { display: none; }

.fx-vel__inner {
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 12px);
  padding: 22% 2%;
  transform-origin: 50% 50%;
  transform:
    skewY(calc(var(--skew, 0) * 1deg))
    scaleY(calc(1 + var(--stretch, 0) * .06));
  filter: blur(calc(var(--blur-now, 0) * 1px));
  will-change: transform, filter;
}

.fx-vel__row {
  display: flex;
  align-items: baseline;
  gap: clamp(6px, 2.2cqw, 12px);
  padding: clamp(4px, 1.6cqh, 8px) clamp(8px, 2.6cqw, 14px);
  border-radius: 10px;
}

.fx-vel__row:nth-child(odd) {
  background: linear-gradient(90deg, rgba(11, 87, 208, .1), rgba(11, 87, 208, 0));
}

.fx-vel__n {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.3cqw, 10px);
  color: var(--md-primary, #0b57d0);
}

.fx-vel__t {
  font-size: clamp(16px, 6.4cqw, 30px);
  font-weight: 800;
  letter-spacing: -.01em;
  line-height: 1.05;
  color: var(--md-on-surface, #1a1c16);
}

.fx-vel__row:nth-child(even) .fx-vel__t {
  color: transparent;
  -webkit-text-stroke: 1.2px #93a6cc;
}

.fx-vel__bar {
  height: 4px;
  border-radius: 999px;
  background: #e3e9f3;
  overflow: hidden;
}

.fx-vel__bar i {
  display: block;
  height: 100%;
  width: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #5b9bff, #0b57d0);
  transform-origin: 0 50%;
  transform: scaleX(var(--ratio, 0));
  transition: transform .12s linear;
}

.fx-vel.is-reduced .fx-vel__inner { transform: none; filter: none; }
`;

const WORDS = ['MOMENTUM', 'VELOCITY', 'FRICTION', 'INERTIA', 'DAMPING', 'SMOOTH', 'MOTION', 'EASING'];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const tilt = clamp(num(params.tilt, 7), 2, 12);
  const blurMax = clamp(num(params.blur, 2), 0, 6);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-vel';
  wrap.style.setProperty('--tilt', String(tilt));
  wrap.style.setProperty('--blur', String(blurMax));
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-vel__top"><span class="fx-vel__k">滚动速度 → 倾斜 / 模糊</span><span class="fx-vel__read">0.0 px/帧</span></div>',
    '<div class="fx-vel__view"><div class="fx-vel__inner">',
    WORDS.map((word, i) => '<div class="fx-vel__row"><span class="fx-vel__n">0' + (i + 1) + '</span><span class="fx-vel__t">' + word + '</span></div>').join(''),
    '</div></div>',
    '<div class="fx-vel__bar"><i></i></div>'
  ].join('');
  stage.appendChild(wrap);

  const view = wrap.querySelector('.fx-vel__view');
  const inner = wrap.querySelector('.fx-vel__inner');
  const read = wrap.querySelector('.fx-vel__read');
  const bar = wrap.querySelector('.fx-vel__bar i');

  let alive = true;
  let frame = 0;
  let lastTop = 0;
  let vel = 0;
  let auto = true;
  let autoDir = 1;
  let autoBase = 5.2;
  let resumeAt = 0;

  const apply = (normalized) => {
    inner.style.setProperty('--skew', (-normalized * tilt).toFixed(2));
    inner.style.setProperty('--blur-now', (Math.abs(normalized) * blurMax).toFixed(2));
    inner.style.setProperty('--stretch', Math.abs(normalized).toFixed(2));
    bar.style.setProperty('--ratio', Math.abs(normalized).toFixed(3));
  };

  const tick = (now) => {
    if (!alive) return;

    if (auto && now > resumeAt) {
      const max = view.scrollHeight - view.clientHeight;
      const speed = autoBase * (0.55 + 0.45 * Math.sin(now / 1100));
      view.scrollTop += autoDir * speed;
      if (view.scrollTop >= max - 1) autoDir = -1;
      if (view.scrollTop <= 1) autoDir = 1;
    }

    const top = view.scrollTop;
    const dv = top - lastTop;
    lastTop = top;
    vel += (dv - vel) * 0.2;                 // 平滑出来的每帧位移
    const normalized = clamp(vel / 16, -1, 1);
    apply(normalized);
    read.textContent = Math.abs(vel).toFixed(1) + ' px/帧';
    frame = requestAnimationFrame(tick);
  };

  // 用户自己滚就先让给用户，停手几秒后自动演示再接回来
  const pauseAuto = () => {
    resumeAt = performance.now() + 3600;
  };

  // 原生滚轮滚动本来就能用（容器自己 overflow-y: auto），这里只在用户动手时让自动滚动退后一点
  view.addEventListener('wheel', pauseAuto, { passive: true });

  view.addEventListener('pointerdown', pauseAuto);
  view.addEventListener('touchstart', pauseAuto, { passive: true });

  if (!reduced) frame = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
  };
}
