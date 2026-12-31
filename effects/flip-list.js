/* FLIP 列表重排：先量首帧位置，改完 DOM 再倒放回来，最后让它自己播 */

export const style = `
.fx-flip {
  --dur: 420ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 18px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fx-flip__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-flip__k {
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-flip__seg {
  display: inline-flex;
  flex: none;
  padding: 2px;
  border-radius: 999px;
  background: #e4e9f3;
}

.fx-flip__seg button {
  padding: 3px 9px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #5b6478;
  font-family: inherit;
  font-size: clamp(9px, 2.5cqw, 11px);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background .2s ease, color .2s ease;
}

.fx-flip__seg button.is-on {
  background: #ffffff;
  color: var(--md-primary, #0b57d0);
  box-shadow: 0 1px 3px rgba(16, 28, 52, .16);
}

.fx-flip__list {
  display: flex;
  flex: 1;
  min-height: 0;
  flex-direction: column;
  justify-content: center;
  gap: clamp(4px, 1.4cqh, 8px);
  overflow: hidden;
}

.fx-flip__row {
  display: flex;
  flex: none;
  align-items: center;
  gap: clamp(6px, 2cqw, 10px);
  padding: clamp(4px, 1.5cqh, 8px) clamp(6px, 2cqw, 10px);
  border-radius: 9px;
  background: #ffffff;
  border: 1px solid #e5eaf4;
  will-change: transform;
  transition: transform var(--dur) cubic-bezier(.2, .82, .25, 1);
}

.fx-flip__rank {
  flex: none;
  width: clamp(14px, 4.4cqw, 20px);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(9px, 2.6cqw, 12px);
  color: var(--md-primary, #0b57d0);
  font-weight: 600;
}

.fx-flip__name {
  flex: 1;
  min-width: 0;
  font-size: clamp(10px, 2.9cqw, 13px);
  font-weight: 500;
  color: var(--md-on-surface, #1a1c16);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-flip__bar {
  flex: none;
  width: 30%;
  height: 5px;
  border-radius: 999px;
  background: #e8edf6;
  overflow: hidden;
}

.fx-flip__bar i {
  display: block;
  height: 100%;
  width: calc(var(--v) * 100%);
  border-radius: 999px;
  background: linear-gradient(90deg, #5b9bff, #0b57d0);
}

.fx-flip__val {
  flex: none;
  width: 2.2em;
  text-align: right;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(9px, 2.5cqw, 11px);
  color: var(--md-on-surface-variant, #45483a);
  font-variant-numeric: tabular-nums;
}

.fx-flip.is-reduced .fx-flip__row,
.fx-flip.is-reduced .fx-flip__seg button { transition: none; }
`;

const ITEMS = [
  { id: 'a', name: '极光蓝', score: 92, alt: 2 },
  { id: 'c', name: '深湖青', score: 86, alt: 4 },
  { id: 'b', name: '靛青夜', score: 78, alt: 1 },
  { id: 'e', name: '珊瑚橘', score: 69, alt: 3 }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 420), 200, 700);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-flip';
  wrap.style.setProperty('--dur', duration + 'ms');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-flip__top">',
    '  <span class="fx-flip__k">FLIP · 先量 · 再改 · 再倒放 · 再播</span>',
    '  <div class="fx-flip__seg"><button type="button" data-sort="score" class="is-on">热度</button><button type="button" data-sort="alt">名称</button></div>',
    '</div>',
    '<div class="fx-flip__list">',
    ITEMS.map((item) => [
      '<div class="fx-flip__row" data-id="' + item.id + '">',
      '  <span class="fx-flip__rank"></span>',
      '  <span class="fx-flip__name">' + item.name + '</span>',
      '  <span class="fx-flip__bar"><i style="--v:' + (item.score / 100) + '"></i></span>',
      '  <span class="fx-flip__val">' + item.score + '</span>',
      '</div>'
    ].join('')).join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const list = wrap.querySelector('.fx-flip__list');
  const seg = [...wrap.querySelectorAll('.fx-flip__seg button')];
  const byId = new Map([...wrap.querySelectorAll('.fx-flip__row')].map((row) => [row.dataset.id, row]));
  const rows = [...byId.values()];

  let alive = true;
  let sort = '';
  let timer = 0;
  let first = new Map();

  const rankRows = () => {
    [...list.children].forEach((row, i) => {
      row.querySelector('.fx-flip__rank').textContent = String(i + 1).padStart(2, '0');
    });
  };

  const measure = () => {
    first = new Map();
    rows.forEach((row) => first.set(row, row.getBoundingClientRect().top));
  };

  // 核心四步：First 量位置 → Last 改 DOM → Invert 用 transform 拉回旧位 → Play 放开让它飞回去
  const play = () => {
    if (reduced) return;
    const moved = [];
    rows.forEach((row) => {
      const delta = first.get(row) - row.getBoundingClientRect().top;
      if (!delta) return;
      row.style.transition = 'none';
      row.style.transform = 'translateY(' + delta + 'px)';
      moved.push(row);
    });
    if (!moved.length) return;
    void list.offsetHeight; // 强制一次回流，把「倒放」这一帧钉住
    moved.forEach((row) => {
      row.style.transition = '';
      row.style.transform = '';
    });
  };

  const applySort = (next, animate = true) => {
    if (next === sort && first.size) return;
    sort = next;
    seg.forEach((button) => button.classList.toggle('is-on', button.dataset.sort === next));
    measure();
    const order = [...ITEMS].sort((a, b) => (next === 'score' ? b.score - a.score : b.alt - a.alt));
    order.forEach((item) => list.appendChild(byId.get(item.id)));
    rankRows();
    if (animate) play();
  };

  seg.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      applySort(button.dataset.sort);
      hold();
    });
  });

  wrap.addEventListener('click', (event) => {
    event.stopPropagation();
    applySort(sort === 'score' ? 'alt' : 'score');
    hold();
  });

  const hold = () => {
    clearTimeout(timer);
    if (reduced) return;
    timer = setTimeout(loop, 3600);
  };

  const loop = () => {
    if (!alive) return;
    applySort(sort === 'score' ? 'alt' : 'score');
    timer = setTimeout(loop, 2300);
  };

  measure();
  applySort('score', false);
  if (!reduced) timer = setTimeout(loop, 1700);

  return () => {
    alive = false;
    clearTimeout(timer);
  };
}
