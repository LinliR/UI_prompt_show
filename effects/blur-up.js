/* 模糊占位加载：先糊后清的 LQIP / BlurHash 思路，避免白屏与布局跳动 */

export const style = `
.fx-blur {
  --blur: 22px;
  --delay: 1500ms;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #dfe7f4;
  cursor: pointer;
  isolation: isolate;
}

.fx-blur__ph,
.fx-blur__img {
  position: absolute;
  inset: -4%;
  background-size: cover;
  background-position: center;
  will-change: opacity, filter, transform;
}

/* 占位层：极小的色块，放大后就是一张「糊掉的预判图」 */
.fx-blur__ph {
  background:
    radial-gradient(58% 52% at 72% 26%, #ffd98a 0%, rgba(255, 217, 138, 0) 60%),
    radial-gradient(80% 60% at 18% 18%, #3f7be8 0%, rgba(63, 123, 232, 0) 62%),
    linear-gradient(180deg, #1b3f8f 0%, #0d2350 62%, #081833 100%);
  filter: blur(12px) saturate(1.15);
  transform: scale(1.12);
}

.fx-blur__img {
  filter: blur(var(--blur)) saturate(1.2) brightness(1.04);
  transform: scale(1.08);
  opacity: 0;
  transition:
    filter 760ms cubic-bezier(.2, .8, .2, 1),
    transform 760ms cubic-bezier(.2, .8, .2, 1),
    opacity 420ms ease;
}

.fx-blur.is-loaded .fx-blur__img {
  filter: blur(0) saturate(1) brightness(1);
  transform: scale(1);
  opacity: 1;
}

.fx-blur__kicker {
  position: absolute;
  top: clamp(7px, 2.2cqw, 12px);
  left: clamp(8px, 2.4cqw, 14px);
  z-index: 3;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(8, 18, 40, .42);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, .18);
  color: #ffffff;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  letter-spacing: .12em;
  pointer-events: none;
}

.fx-blur__status {
  position: absolute;
  top: clamp(7px, 2.2cqw, 12px);
  right: clamp(8px, 2.4cqw, 14px);
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(8, 18, 40, .42);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, .18);
  color: #ffffff;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  white-space: nowrap;
  pointer-events: none;
  transition: background .3s ease;
}

.fx-blur.is-loaded .fx-blur__status { background: rgba(20, 108, 67, .72); }

.fx-blur__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffd98a;
  animation: fx-blur-pulse 1s ease-in-out infinite;
}

.fx-blur.is-loaded .fx-blur__dot {
  background: #9ff0c4;
  animation: none;
}

@keyframes fx-blur-pulse {
  50% { opacity: .25; transform: scale(.7); }
}

.fx-blur__track {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  height: 3px;
  background: rgba(255, 255, 255, .16);
  opacity: 1;
  transition: opacity .5s ease .2s;
}

.fx-blur.is-loaded .fx-blur__track { opacity: 0; }

.fx-blur__track i {
  display: block;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #7aa7ff, #ffffff);
  transform-origin: left center;
  transform: scaleX(var(--p, 0));
}

.fx-blur__hint {
  position: absolute;
  left: 50%;
  bottom: clamp(8px, 2.4cqh, 14px);
  z-index: 4;
  transform: translateX(-50%);
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .16);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: clamp(8px, 2.2cqw, 10px);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s ease;
}

.fx-blur.is-loaded .fx-blur__hint { opacity: .92; }

.fx-blur.is-reduced .fx-blur__img { transition: none; filter: none; transform: none; opacity: 1; }
.fx-blur.is-reduced .fx-blur__ph { filter: none; }
.fx-blur.is-reduced .fx-blur__dot { animation: none; }
.fx-blur.is-reduced .fx-blur__track { display: none; }
`;

function sceneSvg() {
  const svg = [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180' preserveAspectRatio='xMidYMid slice'>",
    "<defs>",
    "<linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0b2a5b'/><stop offset='.5' stop-color='#2f6fe0'/><stop offset='1' stop-color='#a9c8ff'/></linearGradient>",
    "<linearGradient id='lake' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#1b4aa8'/><stop offset='1' stop-color='#071a3d'/></linearGradient>",
    "<linearGradient id='mt1' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#3166c9'/><stop offset='1' stop-color='#12306e'/></linearGradient>",
    "<linearGradient id='mt2' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0f2a62'/><stop offset='1' stop-color='#081833'/></linearGradient>",
    "</defs>",
    "<rect width='320' height='180' fill='url(#sky)'/>",
    "<circle cx='236' cy='52' r='22' fill='#ffe2a0'/>",
    "<circle cx='236' cy='52' r='34' fill='#ffe2a0' opacity='.16'/>",
    "<path d='M0 118 L62 70 L110 104 L164 58 L232 112 L284 84 L320 104 L320 180 L0 180Z' fill='url(#mt1)'/>",
    "<path d='M0 140 L74 106 L132 134 L196 100 L262 136 L320 118 L320 180 L0 180Z' fill='url(#mt2)'/>",
    "<path d='M0 150 H320 V180 H0Z' fill='url(#lake)'/>",
    "<g fill='#ffe2a0' opacity='.55'><rect x='216' y='156' width='40' height='2' rx='1'/><rect x='224' y='163' width='24' height='2' rx='1'/><rect x='232' y='170' width='12' height='2' rx='1'/></g>",
    "<g fill='#ffffff' opacity='.75'><circle cx='36' cy='26' r='1.2'/><circle cx='72' cy='18' r='1'/><circle cx='104' cy='34' r='1.3'/><circle cx='152' cy='20' r='1'/><circle cx='280' cy='30' r='1.2'/><circle cx='304' cy='58' r='1'/></g>",
    "</svg>"
  ].join('');
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const blur = clamp(num(params.blur, 22), 6, 36);
  const delay = clamp(num(params.delay, 1500), 600, 2800);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-blur' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--blur', blur + 'px');
  wrap.style.setProperty('--delay', delay + 'ms');
  wrap.innerHTML = [
    '<div class="fx-blur__ph"></div>',
    '<div class="fx-blur__img"></div>',
    '<span class="fx-blur__kicker">LQIP / BLUR-UP</span>',
    '<span class="fx-blur__status"><i class="fx-blur__dot"></i><span class="fx-blur__txt">加载中 0%</span></span>',
    '<div class="fx-blur__track"><i></i></div>',
    '<span class="fx-blur__hint">点击重新加载</span>'
  ].join('');
  stage.appendChild(wrap);

  const img = wrap.querySelector('.fx-blur__img');
  const track = wrap.querySelector('.fx-blur__track i');
  const txt = wrap.querySelector('.fx-blur__txt');
  img.style.backgroundImage = 'url("' + sceneSvg() + '")';

  let alive = true;
  let raf = 0;
  let autoTimer = 0;
  let startAt = 0;

  const setProgress = (p) => {
    wrap.style.setProperty('--p', p.toFixed(3));
    track.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    txt.textContent = p >= 1 ? '已就绪' : '加载中 ' + Math.round(p * 100) + '%';
  };

  const finish = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    setProgress(1);
    wrap.classList.add('is-loaded');
  };

  const start = () => {
    if (!alive) return;
    cancelAnimationFrame(raf);
    clearTimeout(autoTimer);
    wrap.classList.remove('is-loaded');
    setProgress(0);
    if (reduced) {
      finish();
      return;
    }
    startAt = performance.now();
    const tick = (now) => {
      if (!alive) return;
      const p = clamp((now - startAt) / delay, 0, 1);
      setProgress(p);
      if (p >= 1) {
        finish();
        autoTimer = setTimeout(() => { if (alive) start(); }, 2800);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  wrap.addEventListener('click', start);

  if (reduced) {
    wrap.classList.add('is-loaded');
    setProgress(1);
  } else {
    autoTimer = setTimeout(() => { if (alive) start(); }, 250);
  }

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    clearTimeout(autoTimer);
  };
}
