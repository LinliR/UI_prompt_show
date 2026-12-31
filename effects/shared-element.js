/* 共享元素过渡：缩略图量出位置差，用 transform 长成详情页的大图 */

export const style = `
.fx-share {
  --dur: 460ms;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #eef2fa 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

.fx-share__grid {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 10px);
  padding: clamp(10px, 3.2cqw, 18px);
}

.fx-share__lead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fx-share__k {
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fx-share__hint {
  font-size: clamp(8px, 2.4cqw, 11px);
  color: var(--md-outline, #767969);
  white-space: nowrap;
}

.fx-share__thumbs {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: clamp(6px, 2.2cqw, 12px);
}

.fx-share__thumb {
  position: relative;
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  border-radius: 11px;
  overflow: hidden;
  cursor: pointer;
  color: #ffffff;
  font-family: inherit;
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  text-align: left;
  transition: transform .28s cubic-bezier(.2, .8, .2, 1), box-shadow .28s ease;
}

.fx-share__thumb span {
  position: absolute;
  left: clamp(6px, 2cqw, 10px);
  bottom: clamp(5px, 1.8cqw, 9px);
}

.fx-share__thumb::after {
  content: "";
  position: absolute;
  right: -22%;
  top: -24%;
  width: 64%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(255, 255, 255, .18);
}

@media (hover: hover) and (pointer: fine) {
  .fx-share__thumb:hover { transform: translateY(-3px); box-shadow: 0 16px 26px -18px rgba(10, 24, 60, .6); }
}

/* 详情层：默认不可见，但仍保留布局，方便量出大图的最终位置 */
.fx-share__detail {
  position: absolute;
  inset: 0;
  visibility: hidden;
  pointer-events: none;
}

.fx-share.is-open .fx-share__detail,
.fx-share.is-closing .fx-share__detail {
  visibility: visible;
  pointer-events: auto;
}

.fx-share__bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #fbfcff 0%, #eef3fb 100%);
  opacity: 0;
  transition: opacity .3s ease;
}

.fx-share.is-open .fx-share__bg { opacity: 1; }

.fx-share__hero {
  position: absolute;
  left: 5%;
  top: 6%;
  width: 43%;
  height: 88%;
  border-radius: 12px;
  transform-origin: 0 0;
  transition: transform var(--dur) cubic-bezier(.2, .82, .24, 1), background .24s ease;
  will-change: transform;
}

.fx-share__hero::after {
  content: "";
  position: absolute;
  right: -18%;
  top: -16%;
  width: 62%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(255, 255, 255, .18);
}

.fx-share__info {
  position: absolute;
  left: 53%;
  right: 5%;
  top: 50%;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.4cqh, 8px);
  transform: translateY(-50%) translateX(10px);
  opacity: 0;
  transition: opacity .26s ease, transform .34s cubic-bezier(.2, .8, .2, 1);
}

.fx-share.is-open .fx-share__info {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
  transition-delay: calc(var(--dur) * .42);
}

.fx-share.is-closing .fx-share__info { opacity: 0; transition-delay: 0s; }

.fx-share__info-k {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.3cqw, 10px);
  color: var(--md-primary, #0b57d0);
  letter-spacing: .06em;
}

.fx-share__t {
  font-size: clamp(13px, 4cqw, 20px);
  font-weight: 600;
  color: var(--md-on-surface, #1a1c16);
  line-height: 1.2;
}

.fx-share__s {
  font-size: clamp(9px, 2.7cqw, 12px);
  line-height: 1.5;
  color: var(--md-on-surface-variant, #45483a);
}

.fx-share__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.fx-share__chip {
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-size: clamp(8px, 2.2cqw, 10px);
  font-weight: 600;
}

.fx-share__back {
  position: absolute;
  top: 6%;
  right: 5%;
  z-index: 2;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  color: var(--md-on-surface, #1a1c16);
  font-family: inherit;
  font-size: clamp(8px, 2.4cqw, 11px);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.fx-share.is-reduced .fx-share__hero,
.fx-share.is-reduced .fx-share__info,
.fx-share.is-reduced .fx-share__bg,
.fx-share.is-reduced .fx-share__thumb { transition: none; }
`;

const ITEMS = [
  {
    id: 'aurora',
    name: '极光蓝',
    bg: 'linear-gradient(150deg, #3f8cff 0%, #0b57d0 58%, #08347e 100%)',
    desc: '冷色主调，工具类产品最稳的默认答案。',
    chips: ['主色 #0B57D0', '容器 #D8E2FF']
  },
  {
    id: 'night',
    name: '靛青夜',
    bg: 'linear-gradient(150deg, #4a5fd0 0%, #22328a 58%, #101b52 100%)',
    desc: '压暗明度，适合沉浸场景与阅读。',
    chips: ['深底', '冷光']
  },
  {
    id: 'lake',
    name: '深湖青',
    bg: 'linear-gradient(150deg, #1a92be 0%, #07638c 58%, #043a56 100%)',
    desc: '偏青的蓝，适合数据面板与状态色。',
    chips: ['辅助色', '数据']
  }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 460), 240, 800);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-share';
  wrap.style.setProperty('--dur', duration + 'ms');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-share__grid">',
    '  <div class="fx-share__lead"><span class="fx-share__k">共享元素过渡</span><span class="fx-share__hint">点缩略图，看它长成详情</span></div>',
    '  <div class="fx-share__thumbs">',
    ITEMS.map((item, i) => '<button class="fx-share__thumb" type="button" data-i="' + i + '" style="background:' + item.bg + '"><span>' + item.name + '</span></button>').join(''),
    '  </div>',
    '</div>',
    '<div class="fx-share__detail">',
    '  <div class="fx-share__bg"></div>',
    '  <div class="fx-share__hero"></div>',
    '  <div class="fx-share__info">',
    '    <span class="fx-share__info-k">DETAIL</span>',
    '    <div class="fx-share__t"></div>',
    '    <div class="fx-share__s"></div>',
    '    <div class="fx-share__chips"></div>',
    '  </div>',
    '  <button class="fx-share__back" type="button">← 返回</button>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const thumbs = [...wrap.querySelectorAll('.fx-share__thumb')];
  const detail = wrap.querySelector('.fx-share__detail');
  const hero = wrap.querySelector('.fx-share__hero');
  const title = wrap.querySelector('.fx-share__t');
  const desc = wrap.querySelector('.fx-share__s');
  const chips = wrap.querySelector('.fx-share__chips');
  const back = wrap.querySelector('.fx-share__back');

  let alive = true;
  let open = false;
  let index = 0;
  let timer = 0;
  let closeTimer = 0;
  let autoTimer = 0;
  const big = wrap.clientWidth > 400;

  const deltaTo = (from, to) => ({
    dx: to.left - from.left,
    dy: to.top - from.top,
    sx: to.width / from.width,
    sy: to.height / from.height
  });

  const openDetail = (i) => {
    index = i;
    const item = ITEMS[i];
    hero.style.background = item.bg;
    title.textContent = item.name;
    desc.textContent = item.desc;
    chips.innerHTML = item.chips.map((chip) => '<span class="fx-share__chip">' + chip + '</span>').join('');

    open = true;
    wrap.classList.remove('is-closing');
    wrap.classList.add('is-open');

    if (reduced) return;

    // 从缩略图的位置 / 尺寸出发，长成详情页里的大图
    hero.style.transition = 'none';
    hero.style.transform = '';
    const heroRect = hero.getBoundingClientRect();
    const thumbRect = thumbs[i].getBoundingClientRect();
    const d = deltaTo(heroRect, thumbRect);
    hero.style.transform = 'translate(' + d.dx + 'px, ' + d.dy + 'px) scale(' + d.sx + ', ' + d.sy + ')';
    void hero.offsetWidth;
    hero.style.transition = '';
    hero.style.transform = '';
  };

  const closeDetail = () => {
    if (!open) return;
    open = false;
    if (reduced) {
      wrap.classList.remove('is-open', 'is-closing');
      return;
    }
    const heroRect = hero.getBoundingClientRect();
    const thumbRect = thumbs[index].getBoundingClientRect();
    const d = deltaTo(heroRect, thumbRect);
    wrap.classList.add('is-closing');
    hero.style.transform = 'translate(' + d.dx + 'px, ' + d.dy + 'px) scale(' + d.sx + ', ' + d.sy + ')';
    wrap.classList.remove('is-open');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!alive) return;
      wrap.classList.remove('is-closing');
      hero.style.transition = 'none';
      hero.style.transform = '';
      void hero.offsetWidth;
      hero.style.transition = '';
    }, duration + 60);
  };

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', (event) => {
      event.stopPropagation();
      openDetail(Number(thumb.dataset.i));
      hold();
    });
  });

  back.addEventListener('click', (event) => {
    event.stopPropagation();
    closeDetail();
    hold();
  });

  wrap.addEventListener('click', (event) => {
    event.stopPropagation();
    if (open) closeDetail();
  });

  const hold = () => {
    clearTimeout(autoTimer);
    if (reduced) return;
    autoTimer = setTimeout(loop, 3200);
  };

  const loop = () => {
    if (!alive) return;
    if (!open) {
      openDetail((index + 1) % ITEMS.length);
      autoTimer = setTimeout(loop, 2100);
    } else {
      closeDetail();
      autoTimer = setTimeout(loop, 1300);
    }
  };

  if (!reduced && big) autoTimer = setTimeout(loop, 1300);

  return () => {
    alive = false;
    clearTimeout(timer);
    clearTimeout(closeTimer);
    clearTimeout(autoTimer);
  };
}
