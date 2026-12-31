/* 数字递增：进入演示后数字从 0 滚动到目标值，逐项错峰，缓出收尾 */

export const style = `
.fx-count {
  --dur: 1600ms;
  --gap: 140ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(6px, 2.4cqw, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.4cqw, 24px);
  box-sizing: border-box;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(120% 120% at 100% 0%, #e9f0ff 0%, transparent 58%),
    linear-gradient(180deg, #ffffff 0%, #f4f7fe 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.fx-count__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .2em;
  color: var(--md-primary, #0b57d0);
}

.fx-count__head em {
  font-style: normal;
  letter-spacing: .08em;
  color: var(--md-on-surface-variant, #424752);
  opacity: .7;
}

.fx-count__grid {
  display: grid;
  gap: clamp(6px, 2cqw, 12px);
  grid-template-columns: 1fr;
}

@container (min-width: 400px) {
  .fx-count__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.fx-count__item {
  display: grid;
  gap: 2px;
  padding: clamp(7px, 2.2cqw, 14px) clamp(9px, 2.4cqw, 16px);
  border-radius: clamp(9px, 2.4cqw, 14px);
  background: var(--md-surface-container-lowest, #ffffff);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 8px 18px -18px rgba(16, 28, 52, .4);
}

.fx-count__num {
  font-size: clamp(16px, 5.4cqw, 30px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -.02em;
  color: var(--md-primary, #0b57d0);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fx-count__label {
  font-size: clamp(8.5px, 2.2cqw, 11.5px);
  color: var(--md-on-surface-variant, #424752);
}

.fx-count__bar {
  display: block;
  height: clamp(3px, 1cqw, 4px);
  margin-top: 3px;
  border-radius: 99px;
  background: var(--md-surface-container-high, #e6e9f1);
  overflow: hidden;
}

.fx-count__bar i {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--md-primary, #0b57d0), #6aa6ff);
  transform-origin: 0 50%;
  transform: scaleX(0);
}

/* 小卡片里把标签挪到数字右侧，省一行高度 */
@container (max-height: 200px) {
  .fx-count__item {
    grid-template-columns: auto 1fr;
    align-items: baseline;
    column-gap: 8px;
  }
  .fx-count__bar { grid-column: 1 / -1; }
}
`;

const STATS = [
  { label: '累计用户', to: 128460, decimals: 0, suffix: '+', ratio: 1 },
  { label: '满意度', to: 98.6, decimals: 1, suffix: '%', ratio: 0.986 },
  { label: '平均评分', to: 4.9, decimals: 1, suffix: '', ratio: 0.98 }
];

function format(value, decimals) {
  if (decimals === 0) return Math.round(value).toLocaleString('en-US');
  return value.toFixed(decimals);
}

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 1600), 300, 5000);
  const stagger = clamp(num(params.stagger, 140), 0, 600);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-count';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--gap', stagger + 'ms');
  wrap.innerHTML = [
    '<div class="fx-count__head"><span>METRICS / LIVE</span><em>点击重播</em></div>',
    '<div class="fx-count__grid">',
    STATS.map((stat) => [
      '<div class="fx-count__item">',
      '  <strong class="fx-count__num">0' + stat.suffix + '</strong>',
      '  <span class="fx-count__label">' + stat.label + '</span>',
      '  <span class="fx-count__bar"><i></i></span>',
      '</div>'
    ].join('')).join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const nodes = [...wrap.querySelectorAll('.fx-count__item')].map((item) => ({
    num: item.querySelector('.fx-count__num'),
    bar: item.querySelector('.fx-count__bar i')
  }));

  const paint = (index, eased) => {
    const stat = STATS[index];
    const node = nodes[index];
    node.num.textContent = format(stat.to * eased, stat.decimals) + stat.suffix;
    node.bar.style.transform = 'scaleX(' + (eased * stat.ratio).toFixed(3) + ')';
  };

  const finish = () => {
    STATS.forEach((_, index) => paint(index, 1));
  };

  if (reduced) {
    finish();
    return () => wrap.remove();
  }

  let frame = 0;
  let startTime = 0;
  let alive = true;

  // easeOutExpo：开头冲得快，最后 20% 只在收尾，数字停得稳
  const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

  const tick = (now) => {
    if (!alive) return;
    if (!startTime) startTime = now;
    const elapsed = now - startTime;

    for (let i = 0; i < STATS.length; i += 1) {
      const local = clamp((elapsed - i * stagger) / duration, 0, 1);
      paint(i, easeOutExpo(local));
    }

    if (elapsed >= duration + stagger * (STATS.length - 1)) {
      finish();
      frame = 0;
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  const play = () => {
    cancelAnimationFrame(frame);
    startTime = 0;
    STATS.forEach((stat, index) => {
      nodes[index].num.textContent = '0' + stat.suffix;
      nodes[index].bar.style.transform = 'scaleX(0)';
    });
    frame = requestAnimationFrame(tick);
  };

  wrap.addEventListener('click', play);
  play();

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    wrap.removeEventListener('click', play);
    wrap.remove();
  };
}
