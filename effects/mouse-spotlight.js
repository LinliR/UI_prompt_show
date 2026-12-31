/* 鼠标聚光：暗场里的手电筒 —— 光斑照到哪，哪一层才被"点亮" */

export const style = `
.fx-spot {
  --x: 50%;
  --y: 46%;
  --size: 180px;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(130% 130% at 50% 0%, #1b2a46 0%, #101a2e 55%, #080d17 100%);
  box-shadow: inset 0 0 0 1px rgba(141, 184, 255, .14);
  cursor: crosshair;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* 暗场上的点阵刻度：给"光"一个可被照亮的底 */
.fx-spot::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background-image: radial-gradient(circle, rgba(214, 228, 255, .16) 1px, transparent 1.5px);
  background-size: 16px 16px;
  background-position: center;
  -webkit-mask-image: radial-gradient(85% 85% at 50% 50%, #000 35%, transparent 100%);
  mask-image: radial-gradient(85% 85% at 50% 50%, #000 35%, transparent 100%);
  pointer-events: none;
}

/* 外层极淡的蓝光：让光看起来是发散的 */
.fx-spot__wash {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0;
  background: radial-gradient(
    circle calc(var(--size) * 1.55) at var(--x) var(--y),
    rgba(96, 152, 255, .17),
    rgba(70, 130, 220, .09) 44%,
    transparent 74%
  );
  transition: opacity .45s ease;
  pointer-events: none;
}

.fx-spot.is-active .fx-spot__wash { opacity: 1; }

/* 两层共用同一套排版，叠在同一格上 */
.fx-spot__base,
.fx-spot__lit {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 5px;
  padding: 0 12px;
  text-align: center;
  pointer-events: none;
}

.fx-spot__badge {
  font-family: var(--mono, monospace);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: .26em;
  padding-left: .26em;
  line-height: 1;
}

.fx-spot__t {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: .16em;
  padding-left: .16em;
  line-height: 1.3;
}

.fx-spot__s {
  font-family: var(--mono, monospace);
  font-size: 9px;
  letter-spacing: .22em;
  padding-left: .22em;
  line-height: 1;
}

/* 未被照亮的一层：只剩轮廓 */
.fx-spot__base { z-index: 2; }
.fx-spot__base .fx-spot__badge { color: rgba(141, 184, 255, .58); }
.fx-spot__base .fx-spot__t { color: rgba(224, 235, 255, .24); }
.fx-spot__base .fx-spot__s { color: rgba(224, 235, 255, .15); }

/* 被照亮的一层：整块（底色 + 文字）由同一条径向遮罩裁出来，
   六段停靠点让亮度像雾一样慢慢散开，在 76% 处收成全透明，
   所以光斑边缘没有任何硬边或轮廓 */
.fx-spot__lit {
  z-index: 3;
  opacity: .72;
  background:
    radial-gradient(
      circle calc(var(--size) * .78) at var(--x) var(--y),
      rgba(255, 255, 255, .16),
      rgba(255, 255, 255, 0) 72%
    ),
    radial-gradient(
      circle calc(var(--size) * .42) at var(--x) var(--y),
      rgba(255, 255, 255, .5),
      rgba(255, 255, 255, 0) 74%
    ),
    radial-gradient(
      circle calc(var(--size) * 1.2) at var(--x) var(--y),
      #eef5ff 0%,
      #d3e4ff 28%,
      #b0d0f5 54%,
      #82aee6 78%,
      #5a84c6 100%
    );
  -webkit-mask-image: radial-gradient(
    circle var(--size) at var(--x) var(--y),
    #000 0 18%,
    rgba(0, 0, 0, .88) 34%,
    rgba(0, 0, 0, .58) 48%,
    rgba(0, 0, 0, .3) 60%,
    rgba(0, 0, 0, .1) 69%,
    transparent 76%
  );
  mask-image: radial-gradient(
    circle var(--size) at var(--x) var(--y),
    #000 0 18%,
    rgba(0, 0, 0, .88) 34%,
    rgba(0, 0, 0, .58) 48%,
    rgba(0, 0, 0, .3) 60%,
    rgba(0, 0, 0, .1) 69%,
    transparent 76%
  );
  transition: opacity .45s ease;
}

.fx-spot__lit .fx-spot__badge { color: #2f5591; }
.fx-spot__lit .fx-spot__t { color: #0f1f39; }
.fx-spot__lit .fx-spot__s { color: rgba(15, 31, 57, .62); }

.fx-spot.is-active .fx-spot__lit { opacity: 1; }

/* 1px 描边：同一圆心的一圈径向渐变 + exclude 遮罩，只在光斑经过处点亮 */
.fx-spot__ring {
  position: absolute;
  inset: 0;
  z-index: 4;
  padding: 1px;
  border-radius: inherit;
  opacity: 0;
  background: radial-gradient(
    circle calc(var(--size) * 1.05) at var(--x) var(--y),
    rgba(186, 216, 255, .8),
    rgba(130, 178, 250, .42) 44%,
    transparent 74%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  transition: opacity .4s ease;
  pointer-events: none;
}

.fx-spot.is-active .fx-spot__ring { opacity: 1; }

/* 降低动态效果偏好：不做拖尾、不做淡入淡出 */
.fx-spot.is-reduced,
.fx-spot.is-reduced * { transition: none; }
`;

const CONTENT = [
  '<span class="fx-spot__badge">SPOTLIGHT</span>',
  '<strong class="fx-spot__t">光 晕 跟 随</strong>',
  '<span class="fx-spot__s">MOVE THE CURSOR</span>'
].join('');

export function mount(stage, params, options = {}) {
  const box = document.createElement('div');
  box.className = 'fx-spot';
  box.innerHTML = [
    '<span class="fx-spot__wash"></span>',
    '<div class="fx-spot__base">' + CONTENT + '</div>',
    '<div class="fx-spot__lit" aria-hidden="true">' + CONTENT + '</div>',
    '<span class="fx-spot__ring"></span>'
  ].join('');
  stage.appendChild(box);

  const reduced = Boolean(options.reducedMotion);
  if (reduced) box.classList.add('is-reduced');

  // 大舞台里把光斑按比例放大，小卡片里则收住，避免整块都被点亮看不出"聚"
  const baseSize = Number(params.size) || 180;
  const rect = box.getBoundingClientRect();
  const edge = Math.min(rect.width || 220, rect.height || 180);
  const scale = Math.min(Math.max(edge / 210, 1), 1.7);
  box.style.setProperty('--size', (baseSize * scale).toFixed(0) + 'px');

  const trail = reduced ? 1 : Math.min(Math.max(Number(params.trail) || 0.18, 0.04), 1);

  const center = () => {
    const bounds = box.getBoundingClientRect();
    return [bounds.width / 2, bounds.height * 0.46];
  };

  let [curX, curY] = center();
  let toX = curX;
  let toY = curY;
  let frame = 0;

  const paint = () => {
    box.style.setProperty('--x', curX.toFixed(1) + 'px');
    box.style.setProperty('--y', curY.toFixed(1) + 'px');
  };
  paint();

  /* 每帧把当前位置向目标插值，0.18 大约等于 120ms 的拖尾；
     差值小于 0.3px 就停掉 rAF，不空转 */
  const settle = () => {
    frame = 0;
    const dx = toX - curX;
    const dy = toY - curY;
    curX += dx * trail;
    curY += dy * trail;
    paint();

    if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
      frame = requestAnimationFrame(settle);
    } else {
      curX = toX;
      curY = toY;
      paint();
    }
  };

  const aim = (x, y) => {
    toX = x;
    toY = y;
    if (reduced) {
      curX = toX;
      curY = toY;
      paint();
      return;
    }
    if (!frame) frame = requestAnimationFrame(settle);
  };

  const onMove = (event) => {
    const bounds = box.getBoundingClientRect();
    box.classList.add('is-active');
    aim(event.clientX - bounds.left, event.clientY - bounds.top);
  };

  const onLeave = () => {
    box.classList.remove('is-active');
    const [hx, hy] = center();
    aim(hx, hy);
  };

  box.addEventListener('pointerenter', onMove);
  box.addEventListener('pointermove', onMove);
  box.addEventListener('pointerleave', onLeave);
  box.addEventListener('pointercancel', onLeave);

  return () => {
    box.removeEventListener('pointerenter', onMove);
    box.removeEventListener('pointermove', onMove);
    box.removeEventListener('pointerleave', onLeave);
    box.removeEventListener('pointercancel', onLeave);
    cancelAnimationFrame(frame);
  };
}
