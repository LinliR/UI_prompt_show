/* 拖拽排序：按住行上下拖，其余行 FLIP 让位，松手落位 */

export const style = `
.fx-dsort {
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(5px, 1.6cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(8px, 2.4cqw, 18px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f2f6fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.fx-dsort__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 0;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

.fx-dsort__head span:last-child {
  font-family: inherit;
  letter-spacing: .02em;
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-dsort__list {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.4cqh, 9px);
}

.fx-dsort__row {
  --dur: 200ms;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: clamp(6px, 2cqw, 12px);
  padding: 0 clamp(8px, 2.4cqw, 14px);
  border-radius: clamp(8px, 2.4cqw, 12px);
  background: #ffffff;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 4px 10px -8px rgba(16, 28, 52, .3);
  font-size: clamp(10px, 2.9cqw, 13px);
  color: var(--md-on-surface, #191c22);
  cursor: grab;
  touch-action: none;
  transition: transform var(--dur) cubic-bezier(.2, .8, .2, 1), box-shadow .2s ease, border-color .2s ease, background .2s ease;
  will-change: transform;
}

.fx-dsort__row.is-dragging {
  cursor: grabbing;
  transition: none;
  z-index: 5;
  background: #ffffff;
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 16px 28px -14px rgba(11, 87, 208, .55);
}

.fx-dsort__grip {
  flex: none;
  display: grid;
  grid-template-columns: repeat(2, 3px);
  gap: 3px;
  opacity: .45;
}

.fx-dsort__grip i {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: currentColor;
}

.fx-dsort__idx {
  flex: none;
  width: clamp(20px, 6cqw, 28px);
  height: clamp(20px, 6cqw, 28px);
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10px);
  font-weight: 600;
}

.fx-dsort__title {
  flex: 1;
  min-width: 0;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-dsort__meta {
  flex: none;
  font-size: clamp(8px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

.fx-dsort.is-reduced .fx-dsort__row { transition: none; }
.fx-dsort.is-reduced .fx-dsort__row.is-dragging { box-shadow: 0 8px 18px -12px rgba(11, 87, 208, .5); }

@container (max-height: 168px) {
  .fx-dsort__meta { display: none; }
}
`;

const ITEMS = [
  { title: '设计评审', meta: '今天 10:00' },
  { title: '交互走查', meta: '明天 14:30' },
  { title: '动效打磨', meta: '周五' },
  { title: '上线检查', meta: '下周一' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const duration = clamp(num(params.duration, 200), 100, 500);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-dsort' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.innerHTML = [
    '<div class="fx-dsort__head"><span>DRAG TO REORDER</span><span>按住行上下拖</span></div>',
    '<div class="fx-dsort__list" role="list">',
    ITEMS.map((item, i) => [
      '<div class="fx-dsort__row" role="listitem" tabindex="0">',
      '  <span class="fx-dsort__grip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>',
      '  <span class="fx-dsort__idx">' + String(i + 1).padStart(2, '0') + '</span>',
      '  <span class="fx-dsort__title">' + item.title + '</span>',
      '  <span class="fx-dsort__meta">' + item.meta + '</span>',
      '</div>'
    ].join('')).join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const list = wrap.querySelector('.fx-dsort__list');
  let rows = [...wrap.querySelectorAll('.fx-dsort__row')];

  let drag = null;
  let settleTimer = 0;

  const stamp = () => {
    rows.forEach((row, i) => {
      row.querySelector('.fx-dsort__idx').textContent = String(i + 1).padStart(2, '0');
    });
  };

  const resetTransforms = () => {
    rows.forEach((row) => {
      row.style.transition = 'none';
      row.style.transform = '';
      row.classList.remove('is-dragging');
    });
    void list.offsetWidth;
    rows.forEach((row) => { row.style.transition = ''; });
  };

  const finish = () => {
    if (!drag) return;
    const state = drag;
    drag = null;
    if (settleTimer) clearTimeout(settleTimer);

    const { row, dragIndex, target, step, dy, reduced: isReduced } = state;

    if (isReduced) {
      if (target !== dragIndex) {
        const ref = rows[target];
        if (target > dragIndex) list.insertBefore(row, ref.nextSibling);
        else list.insertBefore(row, ref);
        rows = [...list.children];
        stamp();
      }
      resetTransforms();
      return;
    }

    // 被拖拽行先落到目标槽位，其余行已通过 transition 让位
    row.style.transition = 'transform ' + duration + 'ms cubic-bezier(.2, .8, .2, 1)';
    row.style.transform = target === dragIndex
      ? 'translateY(0px)'
      : 'translateY(' + ((target - dragIndex) * step) + 'px)';

    settleTimer = setTimeout(() => {
      if (target !== dragIndex) {
        const ref = rows[target];
        if (target > dragIndex) list.insertBefore(row, ref.nextSibling);
        else list.insertBefore(row, ref);
        rows = [...list.children];
        stamp();
      }
      resetTransforms();
    }, target === dragIndex ? duration + 20 : duration + 30);
  };

  const onDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const row = event.currentTarget;
    if (drag) finish();
    if (settleTimer) { clearTimeout(settleTimer); settleTimer = 0; resetTransforms(); }

    const rects = rows.map((item) => item.getBoundingClientRect());
    const step = rows.length > 1 ? rects[1].top - rects[0].top : rects[0].height;
    const dragIndex = rows.indexOf(row);
    drag = {
      row,
      dragIndex,
      target: dragIndex,
      step,
      startY: event.clientY,
      startTop: rects[dragIndex].top,
      firstTop: rects[0].top,
      dy: 0,
      pointerId: event.pointerId,
      reduced
    };

    row.setPointerCapture(event.pointerId);
    row.classList.add('is-dragging');
    row.style.transform = 'translateY(0px)';
    event.preventDefault();
  };

  const onMove = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dy = event.clientY - drag.startY;
    drag.dy = dy;
    const { row, dragIndex, step, firstTop, startTop } = drag;

    row.style.transform = 'translateY(' + dy + 'px)';

    if (reduced) return;

    const target = clamp(
      Math.round((startTop + dy - firstTop) / step),
      0,
      rows.length - 1
    );
    drag.target = target;

    rows.forEach((item, i) => {
      if (i === dragIndex) return;
      let shift = 0;
      if (dragIndex < target && i > dragIndex && i <= target) shift = -1;
      else if (dragIndex > target && i >= target && i < dragIndex) shift = 1;
      item.style.transform = shift ? 'translateY(' + (shift * step) + 'px)' : '';
    });
  };

  const onUp = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    finish();
  };

  rows.forEach((row) => {
    row.addEventListener('pointerdown', onDown);
    row.addEventListener('pointermove', onMove);
    row.addEventListener('pointerup', onUp);
    row.addEventListener('pointercancel', onUp);
    // 键盘：上下方向键直接换位（同样走让位过渡）
    row.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      const from = rows.indexOf(row);
      const to = clamp(from + (event.key === 'ArrowUp' ? -1 : 1), 0, rows.length - 1);
      if (from === to || drag || settleTimer) return;
      const rect = row.getBoundingClientRect();
      const nextRect = rows[to].getBoundingClientRect();
      const step = nextRect.top - rect.top;
      const ordered = [...rows];
      if (reduced) {
        list.insertBefore(row, to > from ? rows[to].nextSibling : rows[to]);
        rows = [...list.children];
        stamp();
        row.focus();
        return;
      }
      // 先把让位行归位到中间态，再复用拖拽的过渡
      ordered.forEach((item, i) => {
        if (item === row) return;
        if (from < to && i > from && i <= to) item.style.transform = 'translateY(' + (rect.top - item.getBoundingClientRect().top) + 'px)';
        if (from > to && i >= to && i < from) item.style.transform = 'translateY(' + (rect.top - item.getBoundingClientRect().top) + 'px)';
      });
      row.style.transition = 'transform ' + duration + 'ms cubic-bezier(.2, .8, .2, 1)';
      row.style.transform = 'translateY(' + step + 'px)';
      settleTimer = setTimeout(() => {
        list.insertBefore(row, to > from ? rows[to].nextSibling : rows[to]);
        rows = [...list.children];
        stamp();
        resetTransforms();
        row.focus();
      }, duration + 30);
    });
  });

  return () => {
    if (settleTimer) clearTimeout(settleTimer);
    drag = null;
  };
}
