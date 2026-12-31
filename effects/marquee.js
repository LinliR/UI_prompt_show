/* 跑马灯：两行反向滚动的横幅，首尾相接无缝循环，悬停即停 */

export const style = `
.fx-marquee {
  --dur: 12s;
  --tilt: -2.5;
  container-type: size;
  position: relative;
  display: grid;
  align-content: center;
  gap: clamp(8px, 2.6cqw, 16px);
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(circle, rgba(11, 87, 208, .07) 1px, transparent 1.4px) 0 0 / 16px 16px,
    linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
}

.fx-marquee__row {
  position: relative;
  width: 112%;
  margin-left: -6%;
  overflow: hidden;
  transform: rotate(calc(var(--tilt) * 1deg));
}

.fx-marquee__row--a {
  padding: clamp(6px, 1.9cqw, 11px) 0;
  background: linear-gradient(90deg, var(--md-primary, #0b57d0), #2f73e8);
  color: #ffffff;
  box-shadow: 0 10px 20px -14px rgba(11, 87, 208, .8);
}

.fx-marquee__row--b {
  padding: clamp(5px, 1.6cqw, 9px) 0;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
}

.fx-marquee__track {
  display: flex;
  width: max-content;
  animation: fx-marquee-scroll var(--dur) linear infinite;
  will-change: transform;
}

/* 第二行反向滚动，节奏感更强 */
.fx-marquee__row--b .fx-marquee__track {
  animation-direction: reverse;
}

.fx-marquee:hover .fx-marquee__track { animation-play-state: paused; }

.fx-marquee__seg {
  display: inline-flex;
  align-items: center;
  gap: clamp(10px, 3cqw, 22px);
  padding-right: clamp(10px, 3cqw, 22px);
  white-space: nowrap;
  font-size: clamp(15px, 4.9cqw, 30px);
  font-weight: 800;
  letter-spacing: .04em;
  line-height: 1.2;
}

.fx-marquee__row--b .fx-marquee__seg {
  font-size: clamp(11px, 3.6cqw, 21px);
  font-weight: 600;
  letter-spacing: .16em;
}

.fx-marquee__star {
  font-size: .78em;
  opacity: .72;
  transform: translateY(-1px);
}

/* 两份一模一样的内容并排，滚到 -50% 时正好接回起点 */
@keyframes fx-marquee-scroll {
  to { transform: translateX(-50%); }
}

/* 降低动效偏好：停在原地 */
.fx-marquee.is-reduced .fx-marquee__track { animation: none; }
`;

const ROW_A = ['PROMPT LAB', '提示词实验室', '交互效果库', '灵感不停', '滚动不止'];
const ROW_B = ['MOTION', 'HOVER', 'SCROLL', 'SPRING', 'PARALLAX', 'TYPEWRITER'];

function buildSegment(items, join) {
  return items.map((item) => '<span>' + item + '</span><span class="fx-marquee__star">' + join + '</span>').join('');
}

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 12), 4, 30);
  const tilt = clamp(num(params.tilt, -2.5), -8, 8);

  const wrap = document.createElement('div');
  wrap.className = 'fx-marquee';
  wrap.style.setProperty('--dur', duration + 's');
  wrap.style.setProperty('--tilt', String(tilt));
  if (options.reducedMotion) wrap.classList.add('is-reduced');

  const segA = buildSegment(ROW_A, '✦');
  const segB = buildSegment(ROW_B, '•');

  wrap.innerHTML = [
    '<div class="fx-marquee__row fx-marquee__row--a"><div class="fx-marquee__track">',
    '<span class="fx-marquee__seg">' + segA + '</span><span class="fx-marquee__seg" aria-hidden="true">' + segA + '</span>',
    '</div></div>',
    '<div class="fx-marquee__row fx-marquee__row--b"><div class="fx-marquee__track">',
    '<span class="fx-marquee__seg">' + segB + '</span><span class="fx-marquee__seg" aria-hidden="true">' + segB + '</span>',
    '</div></div>'
  ].join('');
  stage.appendChild(wrap);

  return () => {
    wrap.remove();
  };
}
