/* 滚动驱动动画：animation-timeline: scroll() / view() 纯 CSS 实现，不写滚动监听 */

export const style = `
.fx-stl {
  --dist: 24px;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background:
    radial-gradient(80% 60% at 88% 0%, #dfeaff 0%, transparent 66%),
    linear-gradient(180deg, #ffffff 0%, #eef3fb 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

.fx-stl__scroller {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  scroll-timeline: --fx-stl block;
}

.fx-stl__scroller::-webkit-scrollbar { display: none; }

/* 顶部进度条：纯 CSS scroll() 时间线 */
.fx-stl__bar {
  position: sticky;
  top: 0;
  z-index: 4;
  display: block;
  height: 3px;
  margin: 0 12px;
  border-radius: 3px;
  background: rgba(11, 87, 208, .1);
  overflow: hidden;
}

.fx-stl__bar i {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 3px;
  background: var(--md-primary, #0b57d0);
  transform-origin: left center;
  transform: scaleX(0);
  animation: fx-stl-progress linear both;
  animation-timeline: scroll(nearest block);
}
/* 具名时间线：直接绑定到滚动容器，避免最近的 overflow:hidden 进度条轨道被误当成滚动源 */
@supports (animation-timeline: --fx-stl) {
  .fx-stl__bar i { animation-timeline: --fx-stl; }
}

.fx-stl__list {
  display: flex;
  flex-direction: column;
  gap: clamp(8px, 2.4cqh, 18px);
  padding: clamp(8px, 2.4cqw, 16px) clamp(10px, 3cqw, 22px) calc(100cqh - 30px);
}

.fx-stl__item {
  flex: none;
  min-height: clamp(94px, 44cqh, 250px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(3px, 1.2cqh, 8px);
  padding: clamp(10px, 3.2cqw, 24px);
  border-radius: clamp(10px, 3.4cqw, 20px);
  background: #ffffff;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 22px -18px rgba(16, 28, 52, .4);
  overflow: hidden;
  transform: translateY(var(--dist)) scale(.96);
  opacity: .25;
  animation: fx-stl-in linear both;
  animation-timeline: view(block);
  animation-range: entry 0% cover 44%;
  will-change: transform, opacity;
}

.fx-stl__idx {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

.fx-stl__name {
  font-size: clamp(14px, 4.2cqw, 24px);
  font-weight: 700;
  letter-spacing: -.02em;
  line-height: 1.2;
  color: var(--md-on-surface, #191c22);
}

.fx-stl__desc {
  font-size: clamp(9.5px, 2.6cqw, 13px);
  line-height: 1.55;
  color: var(--md-on-surface-variant, #424752);
  opacity: .85;
  max-width: 88%;
}

.fx-stl__strip {
  margin-top: clamp(2px, 1cqh, 8px);
  height: clamp(6px, 2.2cqh, 12px);
  border-radius: 999px;
  background: linear-gradient(90deg, #0b57d0, #7aa7ff 55%, #d8e2ff);
  opacity: .9;
}

.fx-stl__cap {
  position: absolute;
  right: 10px;
  bottom: 8px;
  z-index: 5;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .82);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(194, 199, 211, .7);
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  letter-spacing: .06em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
  pointer-events: none;
}

@keyframes fx-stl-progress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@keyframes fx-stl-in {
  from { opacity: 0; transform: translateY(var(--dist)) scale(.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

/* 浏览器不支持滚动时间线时：JS 降级里直接写 opacity / transform */
.fx-stl.is-fallback .fx-stl__bar i,
.fx-stl.is-fallback .fx-stl__item {
  animation: none;
}

.fx-stl.is-reduced .fx-stl__item {
  animation: none;
  opacity: 1;
  transform: none;
}
.fx-stl.is-reduced .fx-stl__bar i {
  animation: none;
  transform: scaleX(1);
}

@container (max-height: 170px) {
  .fx-stl__desc { display: none; }
  .fx-stl__item { min-height: 84px; }
}
`;

const SECTIONS = [
  { k: '01 / ENTRY', t: '不用 JS 的入场', d: '每张卡片绑定 view() 时间线，滚进视口时按滚动进度淡入上移。', g: 'linear-gradient(90deg,#0b57d0,#7aa7ff)' },
  { k: '02 / PROGRESS', t: '滚动本身是进度条', d: 'scroll() 时间线把滚动位置直接喂给 scaleX，不写一行监听。', g: 'linear-gradient(90deg,#0b57d0,#9db9ec)' },
  { k: '03 / RANGE', t: '用范围掐头去尾', d: 'entry 0% 到 cover 44%：刚露头就开始，滚到一半就到位。', g: 'linear-gradient(90deg,#00658a,#7fd0ee)' },
  { k: '04 / COMPOSITOR', t: '走合成层不卡主线程', d: '滚动时动画在合成线程推进，主线程忙着也不会掉帧。', g: 'linear-gradient(90deg,#2a4d9b,#8fb8ff)' },
  { k: '05 / FALLBACK', t: '支持度已经很好', d: 'Chrome / Edge / Safari / Firefox 新版都已支持；老浏览器这里会退回 JS 计算。', g: 'linear-gradient(90deg,#0b57d0,#c2d6ff)' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const distance = clamp(num(params.distance, 24), 4, 60);
  const reduced = Boolean(options.reducedMotion);

  const support = typeof CSS !== 'undefined'
    && typeof CSS.supports === 'function'
    && CSS.supports('animation-timeline', 'scroll()');

  const wrap = document.createElement('div');
  wrap.className = 'fx-stl' + (reduced ? ' is-reduced' : '') + (support ? '' : ' is-fallback');
  wrap.style.setProperty('--dist', distance + 'px');
  wrap.innerHTML = [
    '<div class="fx-stl__scroller">',
    '  <div class="fx-stl__bar" aria-hidden="true"><i></i></div>',
    '  <div class="fx-stl__list">',
    SECTIONS.map((s) => [
      '    <article class="fx-stl__item">',
      '      <span class="fx-stl__idx">' + s.k + '</span>',
      '      <h4 class="fx-stl__name">' + s.t + '</h4>',
      '      <p class="fx-stl__desc">' + s.d + '</p>',
      '      <span class="fx-stl__strip" style="background:' + s.g + '"></span>',
      '    </article>'
    ].join('')).join(''),
    '  </div>',
    '</div>',
    '<span class="fx-stl__cap">' + (support ? '纯 CSS 滚动驱动' : 'JS 降级模式') + '</span>'
  ].join('');
  stage.appendChild(wrap);

  const scroller = wrap.querySelector('.fx-stl__scroller');
  const bar = wrap.querySelector('.fx-stl__bar i');
  const items = [...wrap.querySelectorAll('.fx-stl__item')];

  let alive = true;
  let raf = 0;
  let holdUntil = 0;
  let last = performance.now();
  let pauseUntil = 0;
  let auto = !reduced;

  // 兜底：不支持 animation-timeline 时用 scroll 事件手动算
  const paintFallback = () => {
    if (!wrap.classList.contains('is-fallback')) return;
    const max = scroller.scrollHeight - scroller.clientHeight;
    const p = max > 0 ? scroller.scrollTop / max : 0;
    bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    const view = scroller.getBoundingClientRect();
    items.forEach((item) => {
      const r = item.getBoundingClientRect();
      const t = clamp((view.bottom - r.top) / (r.height * 0.6 + view.height * 0.3), 0, 1);
      item.style.opacity = t.toFixed(3);
      item.style.transform = 'translateY(' + ((1 - t) * distance).toFixed(1) + 'px) scale(' + (0.96 + 0.04 * t).toFixed(3) + ')';
    });
  };

  // 自动演示滚动：慢慢往下滚，到底停一下再回到开头
  const tick = (now) => {
    if (!alive) return;
    const dt = Math.min(48, now - last);
    last = now;
    if (auto && now > holdUntil) {
      const max = scroller.scrollHeight - scroller.clientHeight;
      if (max > 4) {
        if (scroller.scrollTop >= max - 1) {
          pauseUntil = now + 1100;
          holdUntil = now + 2400;
          setTimeout(() => { if (alive) scroller.scrollTo({ top: 0, behavior: 'smooth' }); }, 1100);
        } else if (now > pauseUntil) {
          scroller.scrollTop += dt * 0.045;
        }
      }
    }
    paintFallback();
    raf = requestAnimationFrame(tick);
  };

  const onManual = () => {
    holdUntil = performance.now() + 3200;
  };

  scroller.addEventListener('wheel', onManual, { passive: true });
  scroller.addEventListener('pointerdown', onManual);
  scroller.addEventListener('touchstart', onManual, { passive: true });

  if (!reduced) raf = requestAnimationFrame(tick);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    scroller.removeEventListener('wheel', onManual);
    scroller.removeEventListener('pointerdown', onManual);
    scroller.removeEventListener('touchstart', onManual);
  };
}
