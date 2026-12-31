/* 弹性动画：用 linear() 采样阻尼弹簧曲线，落点带过冲回弹 */

export const style = `
.fx-spring {
  --dur: 850ms;
  --spring: cubic-bezier(.34, 1.56, .64, 1);
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 2cqw, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(12px, 4cqw, 26px);
  box-sizing: border-box;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(70% 70% at 50% 42%, #e7f0ff 0%, transparent 72%),
    linear-gradient(180deg, #ffffff 0%, #f3f6fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.fx-spring__k {
  position: absolute;
  top: clamp(10px, 3.4cqw, 20px);
  left: clamp(12px, 4cqw, 24px);
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  font-weight: 500;
  letter-spacing: .24em;
  color: var(--md-primary, #0b57d0);
}

/* 按钮本体：一条 keyframe 从高处落回原位，曲线交给 JS 生成的 linear() */
.fx-spring__orb {
  display: grid;
  place-items: center;
  width: clamp(54px, 16.5cqw, 92px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 28%, #8fbcff 0%, #2f73e8 46%, #0b3fa0 100%);
  color: #ffffff;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, .5),
    inset 0 -8px 14px rgba(4, 24, 74, .45),
    0 16px 26px -14px rgba(11, 63, 160, .75);
}

.fx-spring__orb svg {
  width: 44%;
  height: 44%;
}

.fx-spring.is-pop .fx-spring__orb {
  animation: fx-spring-pop var(--dur) var(--spring) both;
}

.fx-spring__shadow {
  width: clamp(46px, 13.5cqw, 76px);
  height: clamp(7px, 2.2cqw, 11px);
  margin-top: clamp(2px, 1cqw, 6px);
  border-radius: 50%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(16, 40, 90, .34), transparent 72%);
  transform-origin: 50% 50%;
}

.fx-spring.is-pop .fx-spring__shadow {
  animation: fx-spring-shadow var(--dur) var(--spring) both;
}

.fx-spring__cap {
  position: absolute;
  bottom: clamp(10px, 3.2cqw, 18px);
  left: 0;
  right: 0;
  padding: 0 12px;
  text-align: center;
  font-size: clamp(8.5px, 2.2cqw, 11px);
  letter-spacing: .04em;
  color: var(--md-on-surface-variant, #424752);
  opacity: .72;
  pointer-events: none;
}

@keyframes fx-spring-pop {
  from { transform: translateY(-30px) scale(.8); }
  to { transform: translateY(0) scale(1); }
}

@keyframes fx-spring-shadow {
  from { transform: scaleX(.5); opacity: .45; }
  to { transform: scaleX(1); opacity: 1; }
}

/* 降低动效偏好：按钮静静放着，不自动弹 */
.fx-spring.is-reduced .fx-spring__orb,
.fx-spring.is-reduced .fx-spring__shadow {
  animation: none;
}
`;

const BOLT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 3 5 13.2h4.7L9 21l8.8-10.4h-4.9z"/></svg>';

// 阻尼弹簧：x(t) = 1 - e^(-ζωt)·(cos(ωd·t) + ζω/ωd·sin(ωd·t))，采样成 linear() 缓动
function springEasing(duration, damping) {
  const omega = 16;                         // 固有角频率 rad/s
  const seconds = duration / 1000;
  const omegaD = omega * Math.sqrt(Math.max(0.0001, 1 - damping * damping));
  const steps = 44;
  const points = [];

  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * seconds;
    const decay = Math.exp(-damping * omega * t);
    const value = 1 - decay * (Math.cos(omegaD * t) + (damping * omega / omegaD) * Math.sin(omegaD * t));
    points.push(Number(value.toFixed(4)));
  }
  points[0] = 0;
  points[steps] = 1;
  return 'linear(' + points.join(', ') + ')';
}

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 850), 250, 2200);
  const damping = clamp(num(params.damping, 0.45), 0.2, 1);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-spring';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--spring', springEasing(duration, damping));
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<span class="fx-spring__k">SPRING / ELASTIC</span>',
    '<span class="fx-spring__orb">' + BOLT + '</span>',
    '<span class="fx-spring__shadow" aria-hidden="true"></span>',
    '<span class="fx-spring__cap">点击弹一下 · 阻尼越小，回弹次数越多</span>'
  ].join('');
  stage.appendChild(wrap);

  const orb = wrap.querySelector('.fx-spring__orb');

  let timer = 0;
  let alive = true;

  const pop = () => {
    if (reduced || !alive) return;
    wrap.classList.remove('is-pop');
    void orb.offsetWidth;              // 强制回流，让动画重头播放
    wrap.classList.add('is-pop');
  };

  const autoLoop = () => {
    if (!alive) return;
    pop();
    timer = setTimeout(autoLoop, 2600);
  };

  wrap.addEventListener('click', pop);
  if (!reduced) timer = setTimeout(autoLoop, 260);

  return () => {
    alive = false;
    clearTimeout(timer);
    wrap.removeEventListener('click', pop);
    wrap.remove();
  };
}
