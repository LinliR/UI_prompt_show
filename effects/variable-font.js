/* 变量字体：一个字体文件里的字重 / 字宽轴，可以连续地扫 */

export const style = `
.fx-vfont {
  --wght: 640;
  --wdth: 92;
  --ratio: .5;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(6px, 2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 20px);
  border-radius: 14px;
  background:
    radial-gradient(120% 120% at 88% 6%, rgba(72, 134, 244, .28), transparent 58%),
    linear-gradient(160deg, #0e1a36 0%, #0a1326 58%, #070d1c 100%);
  border: 1px solid rgba(120, 160, 255, .16);
  overflow: hidden;
}

.fx-vfont__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.3cqw, 11px);
  color: #8ea6d8;
  white-space: nowrap;
}

.fx-vfont__read { color: #cddcff; }

.fx-vfont__stage {
  display: flex;
  flex: 1;
  min-height: 0;
  align-items: center;
  justify-content: center;
}

.fx-vfont__word {
  font-family: "Bahnschrift", "DIN Alternate", "Avenir Next Condensed", "Helvetica Neue", Arial, sans-serif;
  font-size: clamp(34px, 16.5cqw, 104px);
  line-height: 1;
  letter-spacing: -.02em;
  color: #f4f8ff;
  white-space: nowrap;
  font-variation-settings: "wght" var(--wght), "wdth" var(--wdth);
  font-weight: var(--wght);
  transition: color .2s ease;
}

.fx-vfont__foot {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fx-vfont__track {
  position: relative;
  height: 4px;
  border-radius: 999px;
  background: rgba(130, 165, 235, .22);
}

.fx-vfont__fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: calc(var(--ratio) * 100%);
  border-radius: 999px;
  background: linear-gradient(90deg, #4d8dff, #a9c8ff);
}

.fx-vfont__thumb {
  position: absolute;
  top: 50%;
  left: calc(var(--ratio) * 100%);
  width: 11px;
  height: 11px;
  margin: -5.5px 0 0 -5.5px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(120, 165, 255, .3);
}

.fx-vfont__axis {
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.3cqw, 10px);
  color: #7f97c8;
}

.fx-vfont.is-reduced .fx-vfont__word { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const min = clamp(num(params.min, 200), 100, 400);
  const max = clamp(num(params.max, 900), 500, 900);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-vfont';
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-vfont__top"><span>VARIABLE FONT · wght / wdth</span><span class="fx-vfont__read"></span></div>',
    '<div class="fx-vfont__stage"><div class="fx-vfont__word">MOTION</div></div>',
    '<div class="fx-vfont__foot">',
    '  <div class="fx-vfont__track"><div class="fx-vfont__fill"></div><div class="fx-vfont__thumb"></div></div>',
    '  <div class="fx-vfont__axis"><span>' + min + '</span><span>字重轴 wght</span><span>' + max + '</span></div>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const read = wrap.querySelector('.fx-vfont__read');
  let alive = true;
  let frame = 0;
  let ratio = 0.5;
  let manual = false;
  let resumeAt = 0;

  const paint = (nextRatio) => {
    ratio = clamp(nextRatio, 0, 1);
    const wght = Math.round(min + ratio * (max - min));
    const wdth = Math.round(75 + ratio * 25);
    wrap.style.setProperty('--ratio', ratio.toFixed(3));
    wrap.style.setProperty('--wght', String(wght));
    wrap.style.setProperty('--wdth', String(wdth));
    read.textContent = 'wght ' + wght + ' · wdth ' + wdth;
  };

  const tick = (now) => {
    if (!alive) return;
    if (!manual && now > resumeAt) {
      paint(0.5 + 0.42 * Math.sin(now / 900));
    }
    frame = requestAnimationFrame(tick);
  };

  wrap.addEventListener('pointermove', (event) => {
    const rect = wrap.getBoundingClientRect();
    manual = true;
    paint((event.clientX - rect.left) / rect.width);
  });

  wrap.addEventListener('pointerleave', () => {
    manual = false;
    resumeAt = performance.now() + 600;
  });

  paint(0.5);
  if (!reduced) frame = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
  };
}
