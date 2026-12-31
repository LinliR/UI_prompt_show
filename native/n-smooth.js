/* 平滑锚点：scroll-behavior: smooth 让跳转自带缓动，scroll-margin-top 给吸顶导航留出位置 */

const SECTIONS = [
  { t: '01 · 概览', d: '点上方目录，章节会平滑滚到吸顶导航正下方，不会被挡住。' },
  { t: '02 · 亮点', d: 'scroll-margin-top 等于导航高度加间距，纯 CSS 就能对齐。' },
  { t: '03 · 参数', d: '不写 JS 缓动，也没有 scrollTo 动画队列，浏览器自己收尾。' },
  { t: '04 · 评价', d: '减少动效偏好下把 scroll-behavior 关掉，跳转立刻到位。' }
];

export const style = `
.fn-smooth {
  container-type: size;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 1.8cqh, 10px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-smooth__head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-smooth__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-smooth__badge {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.05cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

.fn-smooth__scroller {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scroll-behavior: smooth;
  border-radius: clamp(9px, 2.6cqw, 13px);
  border: 1px solid #dfe6f1;
  background: #ffffff;
  scrollbar-width: thin;
  scrollbar-color: #c2cbdc transparent;
}

.fn-smooth.is-reduced .fn-smooth__scroller { scroll-behavior: auto; }

.fn-smooth__nav {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: clamp(2px, 1cqw, 6px);
  padding: clamp(5px, 1.4cqw, 8px);
  background: rgba(255, 255, 255, .92);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #e6ecf6;
}

.fn-smooth__nav button {
  flex: 1;
  height: clamp(20px, 6cqh, 26px);
  padding: 0 clamp(4px, 1.6cqw, 10px);
  border-radius: 999px;
  color: var(--md-on-surface-variant, #424752);
  font: inherit;
  font-size: clamp(8.5px, 2.2cqw, 11px);
  font-weight: 500;
  white-space: nowrap;
  transition: background .2s ease, color .2s ease;
}

.fn-smooth__nav button:hover { background: #eef3fc; color: var(--md-on-surface, #191c22); }

.fn-smooth__nav button.is-on {
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-weight: 600;
}

.fn-smooth__nav button:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 1px; }

.fn-smooth__sec {
  scroll-margin-top: clamp(34px, 10.4cqh, 46px);
  min-height: clamp(86px, 44cqh, 250px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(3px, 1cqh, 6px);
  padding: clamp(10px, 2.8cqw, 18px) clamp(10px, 3cqw, 18px);
  border-bottom: 1px solid #eef2f8;
}

.fn-smooth__sec:last-child { border-bottom: 0; }

.fn-smooth__sec b {
  font-size: clamp(11px, 3cqw, 16px);
  font-weight: 700;
  color: var(--md-on-surface, #191c22);
}

.fn-smooth__sec p {
  font-size: clamp(9.5px, 2.45cqw, 12px);
  line-height: 1.6;
  color: var(--md-on-surface-variant, #424752);
}

.fn-smooth__foot {
  flex: none;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-smooth__head { display: none; }
}

.fn-smooth.is-reduced .fn-smooth__nav button { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-smooth' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-smooth__head">',
    '  <span class="fn-smooth__kicker">SCROLL-BEHAVIOR + SCROLL-MARGIN-TOP</span>',
    '  <span class="fn-smooth__badge">scroll-margin-top: 34–46px</span>',
    '</div>',
    '<div class="fn-smooth__scroller">',
    '  <nav class="fn-smooth__nav" aria-label="章节导航">',
    SECTIONS.map((s, i) => '    <button type="button" data-go="' + i + '"' + (i === 0 ? ' class="is-on"' : '') + '>' + s.t.split(' · ')[1] + '</button>').join(''),
    '  </nav>',
    SECTIONS.map((s) => '  <section class="fn-smooth__sec"><b>' + s.t + '</b><p>' + s.d + '</p></section>').join(''),
    '</div>',
    '<div class="fn-smooth__foot">点目录平滑跳转 · 章节标题停在吸顶导航下方，不会被盖住</div>'
  ].join('');
  stage.appendChild(wrap);

  const scroller = wrap.querySelector('.fn-smooth__scroller');
  const nav = wrap.querySelector('.fn-smooth__nav');
  const buttons = [...nav.querySelectorAll('button[data-go]')];
  const sections = [...scroller.querySelectorAll('.fn-smooth__sec')];

  let raf = 0;

  const setActive = (index) => {
    buttons.forEach((btn, i) => btn.classList.toggle('is-on', i === index));
  };

  const margin = () => {
    const raw = getComputedStyle(sections[0]).scrollMarginTop;
    return parseFloat(raw) || 0;
  };

  const computeActive = () => {
    const pad = margin() + 10;
    let active = 0;
    sections.forEach((sec, i) => {
      if (sec.offsetTop - pad <= scroller.scrollTop + 1) active = i;
    });
    const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
    if (atEnd) active = sections.length - 1;
    setActive(active);
  };

  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      computeActive();
    });
  };

  const onNav = (event) => {
    const btn = event.target.closest('button[data-go]');
    if (!btn) return;
    const index = Number(btn.dataset.go);
    setActive(index);
    // scrollIntoView 会遵守 CSS scroll-behavior: smooth 与 scroll-margin-top
    sections[index].scrollIntoView({ block: 'start' });
  };

  nav.addEventListener('click', onNav);
  scroller.addEventListener('scroll', onScroll, { passive: true });
  computeActive();

  return () => {
    cancelAnimationFrame(raf);
    nav.removeEventListener('click', onNav);
    scroller.removeEventListener('scroll', onScroll);
  };
}
