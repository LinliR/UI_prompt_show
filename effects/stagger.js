/* 错峰动画：同一批元素按顺序延迟进场，逐项浮起，可点按钮重播 */

export const style = `
.fx-stagger {
  --dur: 480ms;
  --gap: 70ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(7px, 2.6cqw, 16px);
  width: 100%;
  height: 100%;
  padding: clamp(12px, 4cqw, 26px);
  box-sizing: border-box;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(110% 120% at 0% 0%, #e9f0ff 0%, transparent 55%),
    linear-gradient(180deg, #ffffff 0%, #f3f6fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
}

.fx-stagger__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fx-stagger__k {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  font-weight: 500;
  letter-spacing: .22em;
  color: var(--md-primary, #0b57d0);
}

.fx-stagger__replay {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: clamp(20px, 5.2cqw, 26px);
  padding: 0 clamp(8px, 2.4cqw, 12px);
  border: 0;
  border-radius: 999px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-family: inherit;
  font-size: clamp(8.5px, 2.2cqw, 11px);
  font-weight: 600;
  cursor: pointer;
  transition: background .2s, transform .2s;
}

.fx-stagger__replay:hover { background: #c6d7ff; }
.fx-stagger__replay:active { transform: scale(.95); }

.fx-stagger__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(5px, 1.6cqw, 10px);
}

@container (min-width: 400px) {
  .fx-stagger__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.fx-stagger__item {
  display: flex;
  align-items: center;
  gap: clamp(5px, 1.6cqw, 9px);
  padding: clamp(6px, 1.9cqw, 12px) clamp(8px, 2.2cqw, 14px);
  border-radius: clamp(8px, 2.2cqw, 12px);
  background: var(--md-surface-container-lowest, #ffffff);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 8px 16px -16px rgba(16, 28, 52, .45);
  font-size: clamp(9px, 2.4cqw, 12.5px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  opacity: 0;
}

/* 初始隐藏；加上 .is-run 后每个元素按 --i × --gap 延迟依次进场 */
.fx-stagger.is-run .fx-stagger__item {
  animation: fx-stagger-in var(--dur) cubic-bezier(.2, .8, .25, 1.12) both;
  animation-delay: calc(var(--i) * var(--gap));
}

.fx-stagger__n {
  font-family: var(--mono, monospace);
  font-style: normal;
  font-size: clamp(7.5px, 2cqw, 10px);
  font-weight: 600;
  color: var(--md-primary, #0b57d0);
  opacity: .85;
}

@keyframes fx-stagger-in {
  from {
    opacity: 0;
    transform: translateY(14px) scale(.94);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* 降低动效偏好：全部直接显示 */
.fx-stagger.is-reduced .fx-stagger__item,
.fx-stagger.is-reduced.is-run .fx-stagger__item {
  opacity: 1;
  animation: none;
  transform: none;
}
`;

const STEPS = ['需求梳理', '结构草图', '视觉设计', '动效编排', '联调测试', '发布上线'];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 480), 150, 1500);
  const stagger = clamp(num(params.stagger, 70), 0, 400);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-stagger';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--gap', stagger + 'ms');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-stagger__head">',
    '  <span class="fx-stagger__k">STAGGER / LIST</span>',
    '  <button class="fx-stagger__replay" type="button">↻ 重播</button>',
    '</div>',
    '<div class="fx-stagger__grid">',
    STEPS.map((label, index) => [
      '<div class="fx-stagger__item" style="--i:' + index + '">',
      '  <i class="fx-stagger__n">' + String(index + 1).padStart(2, '0') + '</i>',
      '  <span>' + label + '</span>',
      '</div>'
    ].join('')).join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const replay = () => {
    if (reduced) return;
    wrap.classList.remove('is-run');
    void wrap.offsetWidth;       // 强制回流，动画才会从头再来
    wrap.classList.add('is-run');
  };

  const replayButton = wrap.querySelector('.fx-stagger__replay');
  replayButton.addEventListener('click', replay);

  let frame = 0;
  if (reduced) {
    wrap.classList.add('is-run');
  } else {
    frame = requestAnimationFrame(() => wrap.classList.add('is-run'));
  }

  return () => {
    cancelAnimationFrame(frame);
    replayButton.removeEventListener('click', replay);
    wrap.remove();
  };
}
