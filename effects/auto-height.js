/* 展开全文：grid-template-rows 0fr → 1fr 平滑过渡到内容自然高度，不写死像素 */

export const style = `
.fx-auto {
  --dur: 420ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(5px, 1.8cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 2.8cqw, 22px) clamp(11px, 3.2cqw, 26px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fx-auto__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-auto__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

.fx-auto__tag {
  padding: 2px 8px;
  border-radius: 999px;
  background: #eef2f9;
  color: #5f6b82;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  white-space: nowrap;
  transition: background .24s ease, color .24s ease;
}

.fx-auto.is-open .fx-auto__tag { background: #d8e2ff; color: #001a41; }

.fx-auto__body {
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.4cqh, 10px);
}

.fx-auto__lead {
  font-size: clamp(10px, 2.75cqw, 13.5px);
  line-height: 1.68;
  color: var(--md-on-surface, #191c22);
  font-weight: 500;
  text-wrap: pretty;
}

/* 需要展开的部分：外层网格行从 0fr 变 1fr，内层 overflow: hidden 负责裁切 */
.fx-auto__more {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--dur) cubic-bezier(.2, .8, .2, 1);
}

.fx-auto.is-open .fx-auto__more {
  grid-template-rows: 1fr;
}

.fx-auto__more-in {
  min-height: 0;
  overflow: hidden;
}

.fx-auto__more p {
  font-size: clamp(9.5px, 2.6cqw, 12.5px);
  line-height: 1.7;
  color: var(--md-on-surface-variant, #424752);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity .26s ease, transform .3s ease;
}

.fx-auto.is-open .fx-auto__more p {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--dur) * .35);
}

.fx-auto__more p + p {
  margin-top: 6px;
  display: none;
}

.fx-auto__btn {
  flex: none;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: clamp(24px, 8.2cqh, 34px);
  padding: 0 clamp(8px, 2.6cqw, 14px);
  margin-left: -4px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--md-primary, #0b57d0);
  font-family: inherit;
  font-size: clamp(9.5px, 2.55cqw, 12px);
  font-weight: 600;
  cursor: pointer;
  transition: background .2s ease;
}

.fx-auto__btn:hover { background: rgba(11, 87, 208, .08); }

.fx-auto__btn svg {
  width: clamp(12px, 3.2cqw, 15px);
  height: clamp(12px, 3.2cqw, 15px);
  transition: transform var(--dur) cubic-bezier(.2, .8, .2, 1);
}

.fx-auto.is-open .fx-auto__btn svg { transform: rotate(180deg); }

.fx-auto.is-reduced .fx-auto__more,
.fx-auto.is-reduced .fx-auto__more p,
.fx-auto.is-reduced .fx-auto__btn svg { transition: none; }

/* 大舞台多给一段拓展阅读；小卡片里只留一段 */
@container (min-height: 300px) {
  .fx-auto__more p + p { display: block; }
}
`;

const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const duration = clamp(num(params.duration, 420), 180, 900);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-auto' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.innerHTML = [
    '<div class="fx-auto__head"><span class="fx-auto__kicker">AUTO HEIGHT</span><span class="fx-auto__tag">0fr → 1fr</span></div>',
    '<div class="fx-auto__body">',
    '  <p class="fx-auto__lead">好的动效不是装饰，它替用户解释「刚才发生了什么、接下来会去哪」。</p>',
    '  <div class="fx-auto__more"><div class="fx-auto__more-in">',
    '    <p>展开后多出来的这段文字，高度从 0fr 平滑过渡到 1fr，不写死像素、也不测量内容高度。</p>',
    '    <p>height: auto 不能直接做过渡，这是新人最常撞的墙；grid 行轨道是纯 CSS 的经典解法，新版也可以试试 interpolate-size: allow-keywords。</p>',
    '  </div></div>',
    '</div>',
    '<button class="fx-auto__btn" type="button" aria-expanded="false"><span>展开全文</span>' + CHEVRON + '</button>'
  ].join('');
  stage.appendChild(wrap);

  const btn = wrap.querySelector('.fx-auto__btn');
  const label = btn.querySelector('span');

  let alive = true;
  let open = false;
  let autoTimer = 0;
  let holdUntil = 0;

  const setOpen = (next) => {
    open = next;
    wrap.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    label.textContent = open ? '收起' : '展开全文';
  };

  const nudge = () => { holdUntil = performance.now() + 3600; };

  btn.addEventListener('click', () => {
    nudge();
    setOpen(!open);
  });

  // 自动演示：展开 → 停一会儿 → 收起；用户点过就暂停几秒
  const loop = () => {
    if (!alive) return;
    clearTimeout(autoTimer);
    if (performance.now() >= holdUntil) setOpen(!open);
    autoTimer = setTimeout(loop, open ? 3200 : 2000);
  };

  if (!reduced) autoTimer = setTimeout(loop, 1500);

  return () => {
    alive = false;
    clearTimeout(autoTimer);
  };
}
