/* 滚动吸附：scroll-snap —— 一屏一格，停下来刚好对齐 */

export const style = `
.fx-snap {
  --slide: 82%;
  --gap: 12px;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3cqh, 18px) 0 clamp(8px, 2.4cqh, 14px);
  border-radius: 14px;
  background: linear-gradient(180deg, #f7f9fe 0%, #eef2fa 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fx-snap__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 clamp(10px, 3.6cqw, 18px);
}

.fx-snap__k {
  font-size: clamp(10px, 2.9cqw, 13px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #45483a);
}

.fx-snap__tip {
  font-size: clamp(9px, 2.6cqw, 11px);
  color: var(--md-outline, #767969);
  white-space: nowrap;
}

.fx-snap__track {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: var(--gap);
  padding: 2px clamp(10px, 3.6cqw, 18px);
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: clamp(10px, 3.6cqw, 18px);
  scrollbar-width: none;
  cursor: grab;
  user-select: none;
}

.fx-snap__track::-webkit-scrollbar { display: none; }
.fx-snap__track.is-drag { cursor: grabbing; scroll-snap-type: none; }

.fx-snap__slide {
  position: relative;
  display: flex;
  flex: 0 0 var(--slide);
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(8px, 2.6cqw, 16px);
  border-radius: 12px;
  color: #ffffff;
  overflow: hidden;
  scroll-snap-align: center;
}

.fx-snap__slide::after {
  content: "";
  position: absolute;
  right: -18%;
  bottom: -34%;
  width: 62%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(255, 255, 255, .16);
}

.fx-snap__slide--a { background: linear-gradient(155deg, #1c63e8, #0b3f9e); }
.fx-snap__slide--b { background: linear-gradient(155deg, #3350c8, #1a2b7a); }
.fx-snap__slide--c { background: linear-gradient(155deg, #0a7aa8, #064c78); }

.fx-snap__idx {
  position: relative;
  z-index: 1;
  font-size: clamp(9px, 2.5cqw, 11px);
  font-weight: 600;
  letter-spacing: .14em;
  opacity: .72;
}

.fx-snap__t {
  position: relative;
  z-index: 1;
  font-size: clamp(13px, 4.1cqw, 21px);
  font-weight: 700;
  line-height: 1.2;
}

.fx-snap__s {
  position: relative;
  z-index: 1;
  font-size: clamp(10px, 2.8cqw, 13px);
  opacity: .82;
  line-height: 1.4;
}

.fx-snap__dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.fx-snap__dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: #c6cfe2;
  cursor: pointer;
  transition: width .28s ease, background .28s ease;
}

.fx-snap__dot.is-on {
  width: 20px;
  background: var(--md-primary, #0b57d0);
}

.fx-snap.is-reduced .fx-snap__dot { transition: none; }
`;

const SLIDES = [
  { idx: '01', t: '极光蓝', s: '冷色主调 · 适合工具类' },
  { idx: '02', t: '靛青夜', s: '低明度 · 适合沉浸场景' },
  { idx: '03', t: '深湖青', s: '偏青蓝 · 适合数据面板' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const slide = clamp(num(params.slide, 82), 58, 100);
  const gap = clamp(num(params.gap, 12), 6, 28);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-snap';
  wrap.style.setProperty('--slide', slide + '%');
  wrap.style.setProperty('--gap', gap + 'px');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-snap__head">',
    '  <span class="fx-snap__k">今日推荐</span>',
    '  <span class="fx-snap__tip">拖动 / 横滑，松手自动对齐</span>',
    '</div>',
    '<div class="fx-snap__track">',
    SLIDES.map((item, i) => [
      '<article class="fx-snap__slide fx-snap__slide--' + ['a', 'b', 'c'][i] + '">',
      '  <span class="fx-snap__idx">' + item.idx + '</span>',
      '  <div><div class="fx-snap__t">' + item.t + '</div><div class="fx-snap__s">' + item.s + '</div></div>',
      '</article>'
    ].join('')).join(''),
    '</div>',
    '<div class="fx-snap__dots">',
    SLIDES.map((_, i) => '<button class="fx-snap__dot" type="button" aria-label="第 ' + (i + 1) + ' 项"></button>').join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const track = wrap.querySelector('.fx-snap__track');
  const dots = [...wrap.querySelectorAll('.fx-snap__dot')];
  const slides = [...wrap.querySelectorAll('.fx-snap__slide')];

  let alive = true;
  let current = 0;
  let autoTimer = 0;
  let scrollFrame = 0;
  let dragging = false;
  let startX = 0;
  let startLeft = 0;
  let moved = false;

  const goTo = (index, smooth = true) => {
    const target = slides[(index + slides.length) % slides.length];
    if (!target) return;
    target.scrollIntoView({
      behavior: smooth && !reduced ? 'smooth' : 'auto',
      inline: 'center',
      block: 'nearest'
    });
  };

  const syncDots = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((item, i) => {
      const center = item.offsetLeft + item.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    current = best;
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === best));
  };

  track.addEventListener('scroll', () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(syncDots);
  }, { passive: true });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', (event) => {
      event.stopPropagation();
      goTo(i);
      hold();
    });
  });

  // 指针横向拖动：拖动时关掉吸附，松手交给 scroll-snap 对齐
  track.addEventListener('pointerdown', (event) => {
    dragging = true;
    moved = false;
    startX = event.clientX;
    startLeft = track.scrollLeft;
    track.setPointerCapture(event.pointerId);
    track.classList.add('is-drag');
    hold();
  });

  track.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 5) moved = true;
    track.scrollLeft = startLeft - delta;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-drag');
    goTo(current);
  };

  // 拖动松手时浏览器还会补发一次 click，别让它冒到卡片上去开弹层
  track.addEventListener('click', (event) => {
    if (moved) {
      event.stopPropagation();
      moved = false;
    }
  }, true);

  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  // 自动演示：每隔一会儿滑到下一张，停下来看吸附对齐
  const hold = () => {
    clearTimeout(autoTimer);
    if (reduced) return;
    autoTimer = setTimeout(loop, 3600);
  };

  const loop = () => {
    if (!alive) return;
    goTo(current + 1);
    autoTimer = setTimeout(loop, 2600);
  };

  syncDots();
  if (!reduced) autoTimer = setTimeout(loop, 1800);

  return () => {
    alive = false;
    clearTimeout(autoTimer);
    cancelAnimationFrame(scrollFrame);
  };
}
