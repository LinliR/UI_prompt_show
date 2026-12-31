/* 流光扫过：一道斜向光带按节奏扫过整张蓝色卡面，把文字和底色一起擦亮 */

export const style = `
.fx-sweep {
  --dur: 2800ms;
  --gw: 42%;
  --tilt: 18;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  color: #ffffff;
  background:
    radial-gradient(120% 130% at 12% 0%, #3d82f0 0%, #0f5bd8 44%, #07317c 100%);
  border: 1px solid rgba(150, 190, 255, .3);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .22),
    0 18px 34px -26px rgba(6, 34, 92, .85);
}

/* 细网格底纹：光扫过时能看见它经过的轨迹 */
.fx-sweep__grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, .07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, .07) 1px, transparent 1px);
  background-size: 24px 24px;
  -webkit-mask-image: radial-gradient(120% 120% at 30% 10%, #000 20%, transparent 85%);
  mask-image: radial-gradient(120% 120% at 30% 10%, #000 20%, transparent 85%);
  pointer-events: none;
}

.fx-sweep__body {
  position: relative;
  z-index: 3;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: clamp(4px, 1.6cqw, 9px);
  width: 100%;
  height: 100%;
  padding: clamp(14px, 5cqw, 32px);
  box-sizing: border-box;
}

.fx-sweep__eyebrow {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.3cqw, 10.5px);
  font-weight: 500;
  letter-spacing: .26em;
  color: rgba(206, 226, 255, .75);
}

.fx-sweep__title {
  font-size: clamp(26px, 9cqw, 62px);
  font-weight: 800;
  letter-spacing: -.02em;
  line-height: 1.06;
  background: linear-gradient(180deg, #ffffff 0%, #dfeaff 52%, #a8c7ff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 5px 16px rgba(0, 18, 64, .38));
}

.fx-sweep__desc {
  max-width: 30ch;
  font-size: clamp(10.5px, 2.9cqw, 14px);
  line-height: 1.6;
  color: rgba(224, 237, 255, .8);
}

.fx-sweep__foot {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: clamp(2px, 1.2cqw, 6px);
}

.fx-sweep__chip {
  display: inline-flex;
  align-items: center;
  height: clamp(20px, 5.4cqw, 26px);
  padding: 0 clamp(8px, 2.4cqw, 11px);
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, .28);
  background: rgba(255, 255, 255, .1);
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  color: rgba(230, 241, 255, .9);
  white-space: nowrap;
}

/* 扫光层：中间亮、两侧透明，带一点模糊让边缘像丝绸 */
.fx-sweep__glare {
  position: absolute;
  top: -34%;
  bottom: -34%;
  left: -70%;
  z-index: 4;
  width: var(--gw);
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, .05) 18%,
    rgba(255, 255, 255, .3) 42%,
    rgba(255, 255, 255, .86) 50%,
    rgba(255, 255, 255, .3) 58%,
    rgba(255, 255, 255, .05) 82%,
    transparent 100%
  );
  filter: blur(1.5px);
  transform: skewX(calc(var(--tilt) * -1deg));
  mix-blend-mode: screen;
  pointer-events: none;
  animation: fx-sweep-go var(--dur) linear infinite;
}

@keyframes fx-sweep-go {
  0% { left: calc(0% - var(--gw) - 6%); }
  52%, 100% { left: 106%; }
}

/* 降低动效偏好：不扫动，停在右上角留一段静态高光 */
.fx-sweep.is-reduced .fx-sweep__glare {
  animation: none;
  left: 58%;
}
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 2800), 800, 8000);
  const width = clamp(num(params.width, 42), 16, 80);
  const tilt = clamp(num(params.tilt, 18), 4, 40);

  const wrap = document.createElement('div');
  wrap.className = 'fx-sweep';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--gw', width + '%');
  wrap.style.setProperty('--tilt', String(tilt));
  if (options.reducedMotion) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<span class="fx-sweep__grid" aria-hidden="true"></span>',
    '<div class="fx-sweep__body">',
    '  <span class="fx-sweep__eyebrow">SHEEN / LOOP</span>',
    '  <strong class="fx-sweep__title">流光扫过</strong>',
    '  <p class="fx-sweep__desc">一道斜向光带按节奏从左上扫到右下，把卡面与文字一起擦亮。</p>',
    '  <div class="fx-sweep__foot">',
    '    <span class="fx-sweep__chip">linear-gradient</span>',
    '    <span class="fx-sweep__chip">skewX(-18deg)</span>',
    '  </div>',
    '</div>',
    '<span class="fx-sweep__glare" aria-hidden="true"></span>'
  ].join('');

  stage.appendChild(wrap);

  return () => {
    wrap.remove();
  };
}
