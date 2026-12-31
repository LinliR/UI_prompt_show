/* 缓动效果：四条同样的赛道、四种曲线，一眼看出差别 */

export const style = `
.fx-ease {
  --dur: 1500ms;
  --gap: 60ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(6px, 2.2cqw, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(12px, 4cqw, 26px);
  box-sizing: border-box;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(110% 120% at 100% 0%, #eaf1ff 0%, transparent 55%),
    linear-gradient(180deg, #ffffff 0%, #f3f6fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
}

.fx-ease__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10px);
  letter-spacing: .18em;
  color: var(--md-primary, #0b57d0);
}

.fx-ease__head em {
  font-style: normal;
  letter-spacing: .04em;
  color: var(--md-on-surface-variant, #424752);
  opacity: .62;
}

.fx-ease__lanes {
  display: grid;
  gap: clamp(6px, 1.8cqw, 11px);
}

.fx-ease__lane {
  display: grid;
  grid-template-columns: clamp(46px, 15cqw, 76px) minmax(0, 1fr);
  align-items: center;
  gap: clamp(6px, 2cqw, 12px);
}

.fx-ease__name {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 11px);
  letter-spacing: .04em;
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

.fx-ease__track {
  position: relative;
  height: clamp(20px, 5.2cqw, 28px);
  border-radius: 999px;
  background: var(--md-surface-container, #eef0f6);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
}

/* 终点刻度 */
.fx-ease__track::after {
  content: "";
  position: absolute;
  right: 6px;
  top: 22%;
  bottom: 22%;
  width: 1px;
  background: rgba(16, 28, 52, .22);
}

.fx-ease__dot {
  --dot: #0b57d0;
  position: absolute;
  top: 50%;
  left: 2px;
  width: clamp(11px, 3.2cqw, 15px);
  height: clamp(11px, 3.2cqw, 15px);
  margin-top: calc(clamp(11px, 3.2cqw, 15px) / -2);
  border-radius: 50%;
  background: var(--dot);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .14), 0 4px 8px -3px rgba(11, 63, 160, .5);
  animation: fx-ease-run var(--dur) var(--ease, linear) infinite;
  animation-delay: calc(var(--i) * var(--gap));
}

@keyframes fx-ease-run {
  0% { left: 2px; }
  55% { left: calc(100% - 2px - clamp(11px, 3.2cqw, 15px)); }
  100% { left: calc(100% - 2px - clamp(11px, 3.2cqw, 15px)); }
}

/* 降低动效偏好：停在终点附近 */
.fx-ease.is-reduced .fx-ease__dot {
  animation: none;
  left: calc(100% - 2px - clamp(11px, 3.2cqw, 15px));
}
`;

const LANES = [
  { name: 'linear', ease: 'linear', color: '#0b57d0' },
  { name: 'ease-out', ease: 'cubic-bezier(.16, 1, .3, 1)', color: '#2f73e8' },
  { name: 'ease-in', ease: 'cubic-bezier(.7, 0, .84, 0)', color: '#5e9bff' },
  { name: 'back', ease: 'cubic-bezier(.34, 1.4, .64, 1)', color: '#7c5cff' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 1500), 400, 5000);
  const stagger = clamp(num(params.stagger, 60), 0, 500);

  const wrap = document.createElement('div');
  wrap.className = 'fx-ease';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--gap', stagger + 'ms');
  if (options.reducedMotion) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-ease__head"><span>EASING / COMPARE</span><em>同一时长 · 四种曲线</em></div>',
    '<div class="fx-ease__lanes">',
    LANES.map((lane, index) => [
      '<div class="fx-ease__lane">',
      '  <span class="fx-ease__name">' + lane.name + '</span>',
      '  <span class="fx-ease__track">',
      '    <i class="fx-ease__dot" style="--i:' + index + '; --ease:' + lane.ease + '; --dot:' + lane.color + '"></i>',
      '  </span>',
      '</div>'
    ].join('')).join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  return () => {
    wrap.remove();
  };
}
