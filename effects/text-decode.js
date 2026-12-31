/* 文字解码：字符先乱码滚动，再从左到右逐个锁定成正文 */

export const style = `
.fx-decode {
  --dur: 1400ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: clamp(12px, 4cqw, 24px) clamp(14px, 5cqw, 30px);
  box-sizing: border-box;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  color: #eaf2ff;
  background:
    radial-gradient(circle, rgba(190, 215, 255, .07) 1px, transparent 1.4px) 0 0 / 14px 14px,
    radial-gradient(120% 140% at 85% 0%, #16294a 0%, transparent 58%),
    linear-gradient(160deg, #0e1a30 0%, #0a1322 55%, #060b16 100%);
  border: 1px solid rgba(122, 168, 255, .16);
  box-shadow: 0 14px 30px -24px rgba(2, 6, 16, .9);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.fx-decode__bar {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 11px);
  letter-spacing: .14em;
  color: rgba(158, 190, 240, .7);
}

.fx-decode__dots { display: inline-flex; gap: 4px; }

.fx-decode__dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(122, 164, 255, .38);
}

.fx-decode__dots i:first-child { background: #4c8dff; }

.fx-decode__status {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(96, 150, 255, .35);
  background: rgba(50, 110, 230, .16);
  color: #8fb8ff;
  font-size: clamp(7.5px, 2cqw, 10px);
  letter-spacing: .16em;
  transition: color .2s, background .2s, border-color .2s;
}

.fx-decode__status::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #6aa6ff;
  animation: fx-decode-blink .8s steps(2, jump-none) infinite;
}

.fx-decode.is-done .fx-decode__status {
  color: #b8e2c8;
  border-color: rgba(92, 214, 148, .4);
  background: rgba(46, 160, 104, .18);
}

.fx-decode.is-done .fx-decode__status::before {
  background: #5cd694;
  animation: none;
}

.fx-decode__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--mono, monospace);
  font-size: clamp(15px, 5.2cqw, 38px);
  font-weight: 700;
  letter-spacing: .02em;
  line-height: 1.2;
  white-space: pre;
  text-align: center;
}

.fx-decode__ch {
  color: rgba(122, 164, 255, .72);
  transition: color .14s linear, text-shadow .14s linear;
}

.fx-decode__ch.is-done {
  color: #f4f8ff;
  text-shadow: 0 0 14px rgba(110, 165, 255, .35);
}

.fx-decode__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10.5px);
  letter-spacing: .1em;
  color: rgba(158, 190, 240, .55);
}

.fx-decode__pct {
  color: #8fb8ff;
  font-variant-numeric: tabular-nums;
}

@keyframes fx-decode-blink {
  50% { opacity: .25; }
}

/* 降低动效偏好：直接显示结果，不闪乱码 */
.fx-decode.is-reduced .fx-decode__status::before { animation: none; }
`;

const TEXT = 'WELCOME TO PROMPT LAB';
const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&@*+=<>';

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 1400), 400, 4000);
  const tick = clamp(num(params.tick, 60), 30, 200);
  const hold = 1600;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-decode';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.innerHTML = [
    '<div class="fx-decode__bar">',
    '  <span class="fx-decode__dots" aria-hidden="true"><i></i><i></i><i></i></span>',
    '  <span>SIGNAL_0042</span>',
    '  <span class="fx-decode__status">DECODING</span>',
    '</div>',
    '<div class="fx-decode__main" role="img" aria-label="' + TEXT + '"></div>',
    '<div class="fx-decode__foot"><span>点击重播解码</span><span class="fx-decode__pct">0%</span></div>'
  ].join('');

  const main = wrap.querySelector('.fx-decode__main');
  const status = wrap.querySelector('.fx-decode__status');
  const pct = wrap.querySelector('.fx-decode__pct');

  // 每个字符一个 span：解析时间从左到右错开，第 i 个字在 duration 的 86% 内锁完
  const chars = [...TEXT].map((ch, index) => {
    const span = document.createElement('span');
    span.className = 'fx-decode__ch';
    span.textContent = ch;
    main.appendChild(span);
    const jitter = ((index * 37) % 11) / 11;
    const resolveAt = (index / TEXT.length) * duration * 0.82 + jitter * duration * 0.06;
    return { ch, span, resolveAt, done: false };
  });

  if (reduced) {
    wrap.classList.add('is-reduced');
    chars.forEach((item) => { item.span.classList.add('is-done'); item.done = true; });
    status.textContent = 'RESOLVED';
    pct.textContent = '100%';
    wrap.classList.add('is-done');
    stage.appendChild(wrap);
    return () => wrap.remove();
  }

  let cycleStart = performance.now();
  let lastGlyph = 0;
  let frame = 0;
  let alive = true;

  const scramble = () => {
    for (const item of chars) {
      if (!item.done) item.span.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
  };

  const tickFrame = (now) => {
    if (!alive) return;
    const elapsed = now - cycleStart;
    if (elapsed >= duration + hold) {
      // 一轮结束：清掉状态，从零开始下一轮
      cycleStart = now;
      chars.forEach((item) => {
        item.done = false;
        item.span.classList.remove('is-done');
        item.span.textContent = item.ch;
      });
      wrap.classList.remove('is-done');
      status.textContent = 'DECODING';
      pct.textContent = '0%';
    }

    let resolved = 0;
    if (now - lastGlyph >= tick) {
      lastGlyph = now;
      for (const item of chars) {
        if (!item.done) item.span.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
    }

    for (const item of chars) {
      if (!item.done && elapsed >= item.resolveAt) {
        item.done = true;
        item.span.textContent = item.ch;
        item.span.classList.add('is-done');
      }
      if (item.done) resolved += 1;
    }

    pct.textContent = Math.round((resolved / chars.length) * 100) + '%';
    if (resolved === chars.length && !wrap.classList.contains('is-done')) {
      wrap.classList.add('is-done');
      status.textContent = 'RESOLVED';
    }

    frame = requestAnimationFrame(tickFrame);
  };

  const replay = () => {
    cycleStart = performance.now();
    lastGlyph = 0;
    chars.forEach((item) => {
      item.done = false;
      item.span.classList.remove('is-done');
      item.span.textContent = item.ch;
    });
    wrap.classList.remove('is-done');
    status.textContent = 'DECODING';
    pct.textContent = '0%';
    scramble();
  };

  wrap.addEventListener('click', replay);
  stage.appendChild(wrap);
  frame = requestAnimationFrame(tickFrame);

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    wrap.removeEventListener('click', replay);
    wrap.remove();
  };
}
