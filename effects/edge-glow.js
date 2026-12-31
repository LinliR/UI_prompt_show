/* 边缘流光：一束光沿卡片描边循环奔跑，只点亮经过的那一段 */

export const style = `
@property --fx-edge-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.fx-edge {
  --dur: 3200ms;
  --w: 42;
  --edge: 2.5px;
  --glow: 10px;
  container-type: size;
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: clamp(10px, 4.2%, 18px);
  border-radius: clamp(16px, 5cqw, 24px);
  /* 深色展示底板：让边缘的光有暗场可衬，才看得清 */
  background:
    radial-gradient(circle, rgba(190, 215, 255, .07) 1px, transparent 1.4px) 0 0 / 14px 14px,
    radial-gradient(130% 120% at 18% 0%, #101f38 0%, #0a1324 46%, #060b15 100%);
  box-shadow:
    inset 0 0 0 1px rgba(122, 168, 255, .14),
    0 18px 34px -24px rgba(2, 6, 16, .9);
}

.fx-edge__card {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: clamp(12px, 4.4cqw, 20px);
  isolation: isolate;
}

/* 1) 光晕：不加遮罩，整块 conic 模糊后垫在卡面底下，只从边缘漏出来 */
.fx-edge__glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  opacity: .9;
  background: conic-gradient(
    from var(--fx-edge-angle),
    transparent 0deg,
    rgba(56, 132, 255, 0) calc(var(--w) * .16deg),
    rgba(56, 132, 255, .68) calc(var(--w) * .55deg),
    rgba(150, 200, 255, 1) calc(var(--w) * .92deg),
    transparent calc(var(--w) * 1deg + 10deg),
    transparent 360deg
  );
  filter: blur(var(--glow));
  animation: fx-edge-spin var(--dur) linear infinite;
  transition: opacity .3s ease;
  pointer-events: none;
}

/* 2) 卡面：深墨蓝渐变，盖住光晕内侧，只让边沿留出辉光 */
.fx-edge__bg {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  background:
    radial-gradient(120% 140% at 14% 0%, rgba(72, 134, 244, .22) 0%, transparent 55%),
    radial-gradient(100% 120% at 100% 100%, rgba(42, 92, 204, .16), transparent 62%),
    linear-gradient(160deg, #17273f 0%, #0e1a2e 55%, #080f1d 100%);
  box-shadow:
    inset 0 0 0 var(--edge) rgba(128, 172, 255, .2),
    0 16px 30px -22px rgba(2, 6, 16, .95);
}

/* 3) 光束描边：conic 渐变填满整块，再用 padding + mask 只留下 --edge 宽的环 */
.fx-edge__beam {
  position: absolute;
  inset: 0;
  z-index: 2;
  box-sizing: border-box;
  padding: var(--edge);
  border-radius: inherit;
  background: conic-gradient(
    from var(--fx-edge-angle),
    transparent 0deg,
    rgba(56, 132, 255, 0) calc(var(--w) * .16deg),
    rgba(66, 140, 255, .62) calc(var(--w) * .5deg),
    rgba(130, 185, 255, .95) calc(var(--w) * .78deg),
    #ffffff calc(var(--w) * 1deg),
    rgba(200, 225, 255, .55) calc(var(--w) * 1deg + 2deg),
    transparent calc(var(--w) * 1deg + 8deg),
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: fx-edge-spin var(--dur) linear infinite;
  pointer-events: none;
}

.fx-edge__card:hover .fx-edge__glow { opacity: 1; }

/* 4) 卡面内容 */
.fx-edge__body {
  position: relative;
  z-index: 3;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: clamp(4px, 1.6cqw, 8px);
  width: 100%;
  height: 100%;
  padding: clamp(14px, 5.4cqw, 30px);
  box-sizing: border-box;
}

.fx-edge__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.3cqw, 10.5px);
  font-weight: 500;
  letter-spacing: .24em;
  color: rgba(160, 200, 255, .82);
}

.fx-edge__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #6aa6ff;
  box-shadow: 0 0 0 3px rgba(106, 166, 255, .18);
}

.fx-edge__title {
  font-size: clamp(18px, 5.8cqw, 28px);
  font-weight: 700;
  letter-spacing: -.01em;
  line-height: 1.2;
  color: #f2f7ff;
}

.fx-edge__desc {
  max-width: 30ch;
  font-size: clamp(10.5px, 2.9cqw, 13.5px);
  line-height: 1.6;
  color: rgba(206, 222, 248, .68);
}

.fx-edge__foot {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: clamp(2px, 1.2cqw, 6px);
}

.fx-edge__chip {
  display: inline-flex;
  align-items: center;
  height: clamp(20px, 5.4cqw, 26px);
  padding: 0 clamp(8px, 2.4cqw, 11px);
  border-radius: 999px;
  border: 1px solid rgba(120, 165, 255, .22);
  background: rgba(90, 140, 240, .12);
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  color: rgba(196, 218, 250, .82);
  white-space: nowrap;
}

@keyframes fx-edge-spin {
  to { --fx-edge-angle: 360deg; }
}

/* 小尺寸舞台：收起说明与标签，只留眉标 + 标题，避免拥挤 */
@container (max-height: 150px) {
  .fx-edge__desc,
  .fx-edge__foot { display: none; }
}

/* 降低动效偏好：停在一个固定角度，保留静态高光 */
.fx-edge.is-reduced .fx-edge__beam,
.fx-edge.is-reduced .fx-edge__glow {
  animation: none;
  --fx-edge-angle: 18deg;
}
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 3200), 600, 12000);
  const width = clamp(num(params.width, 42), 8, 140);
  const thickness = clamp(num(params.thickness, 2.5), 1, 5);
  const glow = clamp(num(params.glow, 10), 0, 28);

  const wrap = document.createElement('div');
  wrap.className = 'fx-edge';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--w', String(width));
  wrap.style.setProperty('--edge', thickness + 'px');
  wrap.style.setProperty('--glow', glow + 'px');

  if (options.reducedMotion) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-edge__card">',
    '  <span class="fx-edge__glow" aria-hidden="true"></span>',
    '  <span class="fx-edge__bg" aria-hidden="true"></span>',
    '  <span class="fx-edge__beam" aria-hidden="true"></span>',
    '  <div class="fx-edge__body">',
    '    <span class="fx-edge__eyebrow"><i class="fx-edge__dot"></i>LIVE PREVIEW</span>',
    '    <strong class="fx-edge__title">边缘流光</strong>',
    '    <p class="fx-edge__desc">光束沿着卡片描边循环奔跑，只点亮它经过的那一段边框。</p>',
    '    <div class="fx-edge__foot">',
    '      <span class="fx-edge__chip">conic-gradient</span>',
    '      <span class="fx-edge__chip">@property --angle</span>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');

  stage.appendChild(wrap);

  return () => {
    wrap.remove();
  };
}
