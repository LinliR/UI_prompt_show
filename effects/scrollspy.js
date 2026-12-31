/* 滚动监听目录：滚动位置驱动侧边高亮，锚点跳转带 scroll-margin-top 思维 */

export const style = `
.fx-spy {
  --ratio: .35;
  container-type: size;
  position: relative;
  display: grid;
  grid-template-columns: clamp(74px, 23cqw, 120px) minmax(0, 1fr);
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

/* ---------- 左侧目录 ---------- */
.fx-spy__nav {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(2px, .8cqh, 6px);
  padding: clamp(8px, 2.4cqw, 16px) clamp(7px, 2cqw, 12px);
  background: #f5f8fd;
  border-right: 1px solid #e4eaf4;
  overflow: hidden;
}

.fx-spy__kicker {
  padding: 0 4px 4px;
  font-family: var(--mono, monospace);
  font-size: clamp(7px, 1.9cqw, 9px);
  letter-spacing: .14em;
  color: #8c96a8;
}

.fx-spy__tab {
  position: relative;
  z-index: 1;
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
  height: clamp(24px, 8.4cqh, 34px);
  padding: 0 clamp(6px, 1.8cqw, 10px);
  border: 0;
  border-radius: 8px;
  background: none;
  color: #66738a;
  font-family: inherit;
  font-size: clamp(9px, 2.5cqw, 12px);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  white-space: nowrap;
  transition: color .2s ease, background .2s ease;
}

.fx-spy__tab:hover { color: var(--md-on-surface, #191c22); }

.fx-spy__tab.is-active {
  color: var(--md-primary, #0b57d0);
  background: #e8f0ff;
}

.fx-spy__tab i {
  flex: none;
  font-family: var(--mono, monospace);
  font-style: normal;
  font-size: clamp(7px, 1.9cqw, 9px);
  opacity: .55;
}

.fx-spy__ink {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 2;
  width: 3px;
  height: clamp(16px, 6cqh, 24px);
  border-radius: 0 3px 3px 0;
  background: var(--md-primary, #0b57d0);
  transform: translateY(var(--y, 30px));
  transition: transform .34s cubic-bezier(.2, .8, .2, 1), height .3s ease;
  pointer-events: none;
}

/* ---------- 右侧滚动内容 ---------- */
.fx-spy__scroller {
  position: relative;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  overscroll-behavior: contain;
}

.fx-spy__scroller::-webkit-scrollbar { display: none; }

.fx-spy__sec {
  min-height: clamp(88px, 94cqh, 520px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(4px, 1.4cqh, 10px);
  padding: clamp(10px, 3cqw, 24px) clamp(10px, 3.2cqw, 24px);
}

.fx-spy__sec + .fx-spy__sec { border-top: 1px dashed #e4eaf4; }

.fx-spy__no {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

.fx-spy__h {
  font-size: clamp(14px, 4.2cqw, 24px);
  font-weight: 700;
  letter-spacing: -.02em;
  line-height: 1.2;
  color: var(--md-on-surface, #191c22);
}

.fx-spy__p {
  font-size: clamp(9.5px, 2.55cqw, 12.5px);
  line-height: 1.6;
  color: var(--md-on-surface-variant, #424752);
  opacity: .85;
  max-width: 94%;
}

.fx-spy__bars {
  display: grid;
  gap: 5px;
  margin-top: clamp(2px, 1cqh, 8px);
}

.fx-spy__bars i {
  height: clamp(5px, 1.8cqh, 9px);
  border-radius: 999px;
  background: linear-gradient(90deg, #cfe0ff, #edf3ff);
}

.fx-spy__bars i:nth-child(1) { width: 86%; }
.fx-spy__bars i:nth-child(2) { width: 64%; }
.fx-spy__bars i:nth-child(3) { width: 42%; }

.fx-spy__cap {
  position: absolute;
  right: 9px;
  bottom: 7px;
  z-index: 3;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .86);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(194, 199, 211, .7);
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  letter-spacing: .04em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
  pointer-events: none;
}

.fx-spy.is-reduced .fx-spy__ink,
.fx-spy.is-reduced .fx-spy__tab { transition: none; }

@container (max-height: 168px) {
  .fx-spy__bars { display: none; }
  .fx-spy__p { display: none; }
}
`;

const SECTIONS = [
  { tab: '概览', title: '先看全局', desc: '左侧目录跟着滚动位置高亮当前章节，不用额外装饰。', no: '01 / OVERVIEW' },
  { tab: '动效', title: '节奏与缓动', desc: '同一段位移，缓动不同，手感就完全不同。', no: '02 / MOTION' },
  { tab: '交互', title: '每一步都有回应', desc: '按下、加载、完成、失败，都应该有清晰的状态。', no: '03 / INTERACTION' },
  { tab: '交付', title: '交给开发之前', desc: '标注间距、时长、缓动与降级方案，才算交付完整。', no: '04 / HANDOFF' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const ratio = clamp(num(params.ratio, 35), 15, 65) / 100;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-spy' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--ratio', String(ratio));
  wrap.innerHTML = [
    '<nav class="fx-spy__nav" aria-label="章节导航">',
    '  <span class="fx-spy__kicker">CONTENTS</span>',
    SECTIONS.map((s, i) => '<button class="fx-spy__tab" type="button" data-tab="' + i + '"><i>' + String(i + 1).padStart(2, '0') + '</i>' + s.tab + '</button>').join(''),
    '  <span class="fx-spy__ink" aria-hidden="true"></span>',
    '</nav>',
    '<div class="fx-spy__scroller">',
    SECTIONS.map((s, i) => [
      '  <section class="fx-spy__sec" data-sec="' + i + '">',
      '    <span class="fx-spy__no">' + s.no + '</span>',
      '    <h4 class="fx-spy__h">' + s.title + '</h4>',
      '    <p class="fx-spy__p">' + s.desc + '</p>',
      '    <div class="fx-spy__bars" aria-hidden="true"><i></i><i></i><i></i></div>',
      '  </section>'
    ].join('')).join(''),
    '</div>',
    '<span class="fx-spy__cap">SCROLLSPY · scroll-margin-top</span>'
  ].join('');
  stage.appendChild(wrap);

  const nav = wrap.querySelector('.fx-spy__nav');
  const scroller = wrap.querySelector('.fx-spy__scroller');
  const tabs = [...wrap.querySelectorAll('.fx-spy__tab')];
  const secs = [...wrap.querySelectorAll('.fx-spy__sec')];
  const ink = wrap.querySelector('.fx-spy__ink');

  let alive = true;
  let raf = 0;
  let active = -1;
  let autoTimer = 0;
  let holdUntil = 0;
  let autoIndex = 0;

  const moveInk = (index) => {
    const tab = tabs[index];
    if (!tab) return;
    const inkH = ink.offsetHeight || 20;
    const y = tab.offsetTop + (tab.offsetHeight - inkH) / 2;
    ink.style.setProperty('--y', y + 'px');
  };

  const setActive = (index) => {
    if (index === active) return;
    active = index;
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-current', on ? 'true' : 'false');
    });
    moveInk(index);
  };

  const computeActive = () => {
    const line = scroller.scrollTop + scroller.clientHeight * ratio;
    let found = 0;
    secs.forEach((sec, i) => {
      if (sec.offsetTop <= line + 1) found = i;
    });
    // 滚到底时强制高亮最后一节
    if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) {
      found = secs.length - 1;
    }
    setActive(found);
  };

  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (alive) computeActive();
    });
  };

  const goTo = (index) => {
    const sec = secs[index];
    if (!sec) return;
    // 用 offsetTop 减去顶部留白，等效于锚点的 scroll-margin-top
    const top = Math.max(0, sec.offsetTop - 4);
    scroller.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      holdUntil = performance.now() + 4200;
      autoIndex = i;
      setActive(i);
      goTo(i);
    });
  });

  scroller.addEventListener('scroll', () => {
    onScroll();
    if (performance.now() < holdUntil) return;
    // 用户手动滚动时，把自动演示的下一节对齐到当前高亮
    autoIndex = active;
  }, { passive: true });

  const pause = () => { holdUntil = performance.now() + 4200; autoIndex = active >= 0 ? active : 0; };
  scroller.addEventListener('wheel', pause, { passive: true });
  scroller.addEventListener('pointerdown', pause);
  scroller.addEventListener('touchstart', pause, { passive: true });

  // 自动演示：按节奏往下滚，到底回第一节
  const loop = () => {
    if (!alive) return;
    clearTimeout(autoTimer);
    if (!reduced && performance.now() >= holdUntil) {
      autoIndex = (autoIndex + 1) % secs.length;
      goTo(autoIndex);
    }
    autoTimer = setTimeout(loop, 2300);
  };

  const ro = typeof ResizeObserver === 'function'
    ? new ResizeObserver(() => { computeActive(); moveInk(active < 0 ? 0 : active); })
    : null;
  if (ro) ro.observe(wrap);

  computeActive();
  if (active < 0) setActive(0);
  moveInk(active < 0 ? 0 : active);
  if (!reduced) autoTimer = setTimeout(loop, 1500);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    clearTimeout(autoTimer);
    if (ro) ro.disconnect();
    scroller.removeEventListener('wheel', pause);
    scroller.removeEventListener('pointerdown', pause);
    scroller.removeEventListener('touchstart', pause);
  };
}
