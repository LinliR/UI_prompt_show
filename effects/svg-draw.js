/* SVG 线稿绘制：pathLength="1" + stroke-dashoffset，让路径按顺序自己画出来 */

export const style = `
.fx-draw {
  --dur: 1300ms;
  container-type: size;
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background:
    radial-gradient(58% 52% at 50% 46%, rgba(64, 128, 255, .24) 0%, transparent 70%),
    radial-gradient(rgba(255, 255, 255, .1) 1px, transparent 1px) 0 0 / 14px 14px,
    linear-gradient(160deg, #131f3a 0%, #0c1730 100%);
  border: 1px solid rgba(122, 167, 255, .28);
  overflow: hidden;
  cursor: pointer;
  isolation: isolate;
  -webkit-user-select: none;
  user-select: none;
}

.fx-draw__kicker {
  position: absolute;
  top: clamp(8px, 2.4cqw, 14px);
  left: clamp(9px, 2.6cqw, 16px);
  z-index: 2;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 10px);
  letter-spacing: .16em;
  color: #8fb8ff;
  pointer-events: none;
}

.fx-draw__svg {
  width: 84%;
  height: 78%;
  margin-top: 4%;
  overflow: visible;
}

.fx-draw__el {
  fill: none;
  stroke: var(--c, #9dc0ff);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}

.fx-draw.is-draw .fx-draw__el {
  animation: fx-draw-line var(--dur) cubic-bezier(.3, .1, .2, 1) var(--d, 0ms) forwards;
}

.fx-draw.is-reduced .fx-draw__el {
  stroke-dashoffset: 0;
  animation: none;
}

@keyframes fx-draw-line {
  to { stroke-dashoffset: 0; }
}

.fx-draw__chip {
  position: absolute;
  right: clamp(8px, 2.4cqw, 14px);
  bottom: clamp(8px, 2.4cqh, 12px);
  z-index: 2;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .08);
  border: 1px solid rgba(122, 167, 255, .28);
  color: #cfe0ff;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  letter-spacing: .04em;
  white-space: nowrap;
  pointer-events: none;
}

.fx-draw.is-reduced .fx-draw__el { stroke-dashoffset: 0; }

@container (max-height: 170px) {
  .fx-draw__chip { display: none; }
  .fx-draw__svg { height: 86%; margin-top: 2%; }
}
`;

const ROCKET = [
  '<svg class="fx-draw__svg" viewBox="0 0 260 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">',
  '  <g>',
  '    <path class="fx-draw__el" pathLength="1" d="M130 14 C147 31 155 58 150 94 H110 C105 58 113 31 130 14 Z" style="--c:#9dc0ff"/>',
  '    <circle class="fx-draw__el" pathLength="1" cx="130" cy="52" r="10" style="--c:#ffffff"/>',
  '    <path class="fx-draw__el" pathLength="1" d="M110 70 L87 99 L110 92" style="--c:#7aa7ff"/>',
  '    <path class="fx-draw__el" pathLength="1" d="M150 70 L173 99 L150 92" style="--c:#7aa7ff"/>',
  '    <path class="fx-draw__el" pathLength="1" d="M119 98 C119 109 124 119 130 131 C136 119 141 109 141 98" style="--c:#ffd98a"/>',
  '    <path class="fx-draw__el" pathLength="1" d="M126 99 C126 106 128 112 130 118 C132 112 134 106 134 99" style="--c:#ffd98a"/>',
  '    <path class="fx-draw__el" pathLength="1" d="M46 38 h12 M40 60 h8 M198 44 h12 M204 66 h10 M58 100 h8" style="--c:#7aa7ff"/>',
  '    <circle class="fx-draw__el" pathLength="1" cx="48" cy="84" r="2.4" style="--c:#7aa7ff"/>',
  '    <circle class="fx-draw__el" pathLength="1" cx="214" cy="90" r="2" style="--c:#7aa7ff"/>',
  '  </g>',
  '</svg>'
].join('');

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const duration = clamp(num(params.duration, 1300), 500, 2600);
  const gap = clamp(num(params.gap, 80), 0, 200);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-draw' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.innerHTML = [
    '<span class="fx-draw__kicker">SVG LINE DRAW</span>',
    ROCKET,
    '<span class="fx-draw__chip">pathLength="1" · dashoffset 1 → 0</span>'
  ].join('');
  stage.appendChild(wrap);

  const shapes = [...wrap.querySelectorAll('.fx-draw__el')];
  shapes.forEach((el, i) => el.style.setProperty('--d', (i * gap) + 'ms'));

  let alive = true;
  let autoTimer = 0;

  const draw = () => {
    wrap.classList.remove('is-draw');
    void wrap.offsetWidth;
    wrap.classList.add('is-draw');
  };

  wrap.addEventListener('click', () => {
    if (reduced) return;
    clearTimeout(autoTimer);
    draw();
    autoTimer = setTimeout(loop, duration + shapes.length * gap + 2200);
  });

  const loop = () => {
    if (!alive || reduced) return;
    draw();
    autoTimer = setTimeout(loop, duration + shapes.length * gap + 2200);
  };

  if (!reduced) autoTimer = setTimeout(loop, 320);

  return () => {
    alive = false;
    clearTimeout(autoTimer);
  };
}
