/* 粘性堆叠：position: sticky + 递增 top，滚动时卡片一张压一张，纯 CSS */

export const style = `
.fx-stack {
  --off: 12px;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background:
    radial-gradient(90% 70% at 50% 0%, #dfeaff 0%, transparent 70%),
    linear-gradient(180deg, #f7f9fe 0%, #e9eff9 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

.fx-stack__scroller {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
}

.fx-stack__scroller::-webkit-scrollbar { display: none; }

.fx-stack__deck {
  display: flex;
  flex-direction: column;
  gap: clamp(8px, 2.4cqh, 16px);
  padding: clamp(8px, 2.2cqh, 14px) clamp(8px, 2.4cqw, 16px) 26cqh;
}

.fx-stack__card {
  position: sticky;
  top: calc(clamp(6px, 1.8cqh, 12px) + var(--i, 0) * var(--off));
  flex: none;
  height: clamp(100px, 60cqh, 400px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(10px, 3.2cqw, 24px);
  border-radius: clamp(14px, 4.4cqw, 26px);
  color: #ffffff;
  background: linear-gradient(140deg, var(--c1), var(--c2));
  box-shadow: 0 -8px 24px -14px rgba(10, 22, 48, .4), 0 14px 30px -22px rgba(10, 22, 48, .5);
  overflow: hidden;
  isolation: isolate;
}

.fx-stack__card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(70% 80% at 88% 6%, rgba(255, 255, 255, .26), transparent 62%),
    repeating-linear-gradient(135deg, rgba(255, 255, 255, .06) 0 2px, transparent 2px 14px);
}

.fx-stack__card[data-card="0"] { --c1: #0b57d0; --c2: #2f73e8; }
.fx-stack__card[data-card="1"] { --c1: #1d3f8f; --c2: #4c6fc4; }
.fx-stack__card[data-card="2"] { --c1: #00658a; --c2: #2a9fc4; }
.fx-stack__card[data-card="3"] { --c1: #101c33; --c2: #39507f; }

.fx-stack__no {
  font-family: var(--mono, monospace);
  font-size: clamp(9px, 2.4cqw, 12px);
  letter-spacing: .2em;
  opacity: .78;
}

.fx-stack__title {
  font-size: clamp(15px, 4.6cqw, 28px);
  font-weight: 700;
  letter-spacing: -.02em;
  line-height: 1.15;
}

.fx-stack__desc {
  margin-top: 4px;
  font-size: clamp(9.5px, 2.5cqw, 13px);
  line-height: 1.5;
  opacity: .82;
  max-width: 90%;
}

.fx-stack__tag {
  align-self: flex-start;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .18);
  border: 1px solid rgba(255, 255, 255, .26);
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 10px);
  letter-spacing: .08em;
  white-space: nowrap;
}

.fx-stack__cap {
  position: absolute;
  right: 10px;
  bottom: 8px;
  z-index: 6;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .84);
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

.fx-stack.is-reduced .fx-stack__scroller { scroll-behavior: auto; }

@container (max-height: 176px) {
  .fx-stack__desc { display: none; }
  .fx-stack__card { height: 62cqh; }
}
`;

const CARDS = [
  { no: 'STEP 01', t: '收集需求', d: '先把要解决的问题写清楚，再谈方案。', tag: 'sticky / top: 0' },
  { no: 'STEP 02', t: '动手做原型', d: '能跑起来的粗糙原型，胜过完美的文档。', tag: 'sticky / top: +12px' },
  { no: 'STEP 03', t: '找人试用', d: '看用户卡在哪，比问他们喜欢什么更有用。', tag: 'sticky / top: +24px' },
  { no: 'STEP 04', t: '迭代上线', d: '每次只改一个点，才能看清是什么起了作用。', tag: 'sticky / top: +36px' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const offset = clamp(num(params.offset, 12), 6, 20);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-stack' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--off', offset + 'px');
  wrap.innerHTML = [
    '<div class="fx-stack__scroller">',
    '  <div class="fx-stack__deck">',
    CARDS.map((card, i) => [
      '    <article class="fx-stack__card" data-card="' + i + '" style="--i:' + i + '">',
      '      <span class="fx-stack__no">' + card.no + '</span>',
      '      <div><h4 class="fx-stack__title">' + card.t + '</h4><p class="fx-stack__desc">' + card.d + '</p></div>',
      '      <span class="fx-stack__tag">' + card.tag + '</span>',
      '    </article>'
    ].join('')).join(''),
    '  </div>',
    '</div>',
    '<span class="fx-stack__cap">position: sticky · 纯 CSS 堆叠</span>'
  ].join('');
  stage.appendChild(wrap);

  const scroller = wrap.querySelector('.fx-stack__scroller');
  const cards = [...wrap.querySelectorAll('.fx-stack__card')];

  let alive = true;
  let timer = 0;
  let index = 0;
  let holdUntil = 0;

  const stepTo = (i) => {
    const target = cards[i];
    if (!target) return;
    // 卡片吸附位置 = 基础 top + 序号 × 间距；滚到刚好吸住它为止
    const baseTop = parseFloat(getComputedStyle(cards[0]).top) || 10;
    const top = target.offsetTop - (baseTop + i * offset);
    scroller.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
  };

  const hold = () => { holdUntil = performance.now() + 4200; };

  const loop = () => {
    if (!alive) return;
    clearTimeout(timer);
    if (performance.now() >= holdUntil) {
      index = (index + 1) % cards.length;
      stepTo(index);
    }
    timer = setTimeout(loop, 2100);
  };

  scroller.addEventListener('wheel', hold, { passive: true });
  scroller.addEventListener('pointerdown', hold);
  scroller.addEventListener('touchstart', hold, { passive: true });

  if (!reduced) timer = setTimeout(loop, 1400);

  return () => {
    alive = false;
    clearTimeout(timer);
    scroller.removeEventListener('wheel', hold);
    scroller.removeEventListener('pointerdown', hold);
    scroller.removeEventListener('touchstart', hold);
  };
}
