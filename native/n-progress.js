/* 原生进度与计量：<progress> / <meter> 自带语义与读屏角色，样式用 ::-webkit-progress-* / ::-webkit-meter-* 定制 */

export const style = `
.fn-prog {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.4cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px) clamp(12px, 3.4cqw, 24px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-prog__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-prog__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-prog__hint {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-prog__row {
  display: grid;
  grid-template-columns: clamp(52px, 17cqw, 76px) 1fr clamp(38px, 12cqw, 52px);
  align-items: center;
  gap: clamp(6px, 2cqw, 12px);
}

.fn-prog__label {
  font-size: clamp(9.5px, 2.5cqw, 12px);
  font-weight: 500;
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

.fn-prog__val {
  font-family: var(--mono, monospace);
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  color: var(--md-primary, #0b57d0);
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fn-prog__bar,
.fn-prog__meter {
  width: 100%;
  height: clamp(8px, 2.6cqh, 12px);
  border: 0;
  border-radius: 999px;
  -webkit-appearance: none;
  appearance: none;
  overflow: hidden;
  background: #e2e8f3;
}

.fn-prog__bar::-webkit-progress-bar {
  background: #e2e8f3;
  border-radius: 999px;
}

.fn-prog__bar::-webkit-progress-value {
  border-radius: 999px;
  background: linear-gradient(90deg, #0b57d0, #7aa7ff);
}

.fn-prog__bar::-moz-progress-bar {
  border-radius: 999px;
  background: linear-gradient(90deg, #0b57d0, #7aa7ff);
}

.fn-prog__meter::-webkit-meter-bar {
  height: 100%;
  border: 0;
  border-radius: 999px;
  background: #e2e8f3;
}

.fn-prog__meter::-webkit-meter-optimum-value {
  border-radius: 999px;
  background: linear-gradient(90deg, #2e9e6b, #7fd6ae);
}

/* 值落在 low ~ high 之间：suboptimum（偏黄）；更差是 even-less-good（偏红） */
.fn-prog__meter::-webkit-meter-suboptimum-value {
  border-radius: 999px;
  background: linear-gradient(90deg, #d98a00, #ffc866);
}

.fn-prog__meter::-webkit-meter-even-less-good-value {
  border-radius: 999px;
  background: linear-gradient(90deg, #b3261e, #ff8a80);
}

.fn-prog__meter::-moz-meter-bar {
  border-radius: 999px;
  background: linear-gradient(90deg, #2e9e6b, #7fd6ae);
}

.fn-prog__legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(8px, 2.1cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
}

.fn-prog__legend b { font-weight: 600; color: var(--md-on-surface-variant, #424752); }

@container (max-height: 230px) {
  .fn-prog__head { display: none; }
  .fn-prog__legend { display: none; }
}
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-prog';
  wrap.innerHTML = [
    '<div class="fn-prog__head">',
    '  <span class="fn-prog__kicker">NATIVE PROGRESS &amp; METER</span>',
    '  <span class="fn-prog__hint">自带 progressbar / meter 语义</span>',
    '</div>',
    '<div class="fn-prog__row">',
    '  <span class="fn-prog__label">上传进度</span>',
    '  <progress class="fn-prog__bar" max="1" value="0.64" aria-label="上传进度"></progress>',
    '  <output class="fn-prog__val" data-out="bar">64%</output>',
    '</div>',
    '<div class="fn-prog__row">',
    '  <span class="fn-prog__label">存储占用</span>',
    '  <meter class="fn-prog__meter" min="0" max="1" low="0.4" high="0.8" optimum="0.2" value="0.72" aria-label="存储占用"></meter>',
    '  <output class="fn-prog__val" data-out="meter">72%</output>',
    '</div>',
    '<div class="fn-prog__legend"><span><b>progress</b> 表示任务完成度</span><span><b>meter</b> 按 low/high 自动变色</span></div>'
  ].join('');
  stage.appendChild(wrap);

  const bar = wrap.querySelector('.fn-prog__bar');
  const meter = wrap.querySelector('.fn-prog__meter');
  const outBar = wrap.querySelector('[data-out="bar"]');
  const outMeter = wrap.querySelector('[data-out="meter"]');

  let raf = 0;
  let alive = true;
  let last = performance.now();
  let phase = 0;
  let progress = 0.64;

  const paint = () => {
    outBar.textContent = Math.round(progress * 100) + '%';
    outMeter.textContent = Math.round(Number(meter.value) * 100) + '%';
  };

  const tick = (now) => {
    if (!alive) return;
    const dt = Math.min(48, now - last);
    last = now;
    progress += dt * 0.00018;
    if (progress > 1) progress = 0.04;
    bar.value = progress;
    phase = now / 1900;
    meter.value = 0.55 + Math.sin(phase) * 0.28;
    paint();
    raf = requestAnimationFrame(tick);
  };

  if (!reduced) raf = requestAnimationFrame(tick);
  paint();

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
  };
}
