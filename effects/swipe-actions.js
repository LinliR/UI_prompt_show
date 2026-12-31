/* 滑动操作：左滑露出删除、右滑露出置顶，跟手带阻尼，过半吸附 */

export const style = `
.fx-swipe {
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(5px, 1.8cqh, 12px);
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

.fx-swipe__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

.fx-swipe__status {
  font-family: inherit;
  letter-spacing: .02em;
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color .2s ease;
}

.fx-swipe__status.is-hot { color: var(--md-primary, #0b57d0); }

.fx-swipe__list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.3cqh, 9px);
}

.fx-swipe__row {
  --dur: 320ms;
  --x: 0px;
  --reveal: 72px;
  position: relative;
  flex: 1;
  min-height: 0;
  border-radius: clamp(8px, 2.4cqw, 12px);
  overflow: hidden;
  background: #e8edf6;
  touch-action: pan-y;
}

.fx-swipe__acts {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: stretch;
  pointer-events: none;
}

.fx-swipe__acts--left { justify-content: flex-start; }
.fx-swipe__acts--right { justify-content: flex-end; }

.fx-swipe__act {
  width: var(--reveal);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border: 0;
  color: #ffffff;
  font-family: inherit;
  font-size: clamp(8px, 2.2cqw, 10.5px);
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  pointer-events: auto;
}

.fx-swipe__act svg { width: clamp(12px, 3.4cqw, 16px); height: clamp(12px, 3.4cqw, 16px); }

.fx-swipe__act--pin { background: var(--md-primary, #0b57d0); }
.fx-swipe__act--del { background: #c5221f; }

.fx-swipe__front {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  gap: clamp(6px, 2cqw, 12px);
  padding: 0 clamp(8px, 2.4cqw, 14px);
  border-radius: inherit;
  background: #ffffff;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 4px 10px -8px rgba(16, 28, 52, .28);
  transform: translateX(var(--x));
  transition: transform var(--dur) cubic-bezier(.2, .8, .2, 1);
  will-change: transform;
  cursor: grab;
  touch-action: none;
}

.fx-swipe__row.is-dragging .fx-swipe__front {
  transition: none;
  cursor: grabbing;
}

.fx-swipe__dot {
  flex: none;
  width: clamp(22px, 6.4cqw, 30px);
  height: clamp(22px, 6.4cqw, 30px);
  border-radius: 8px;
  display: grid;
  place-items: center;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10px);
  font-weight: 600;
}

.fx-swipe__txt {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 1px;
}

.fx-swipe__title {
  font-size: clamp(10px, 2.9cqw, 13px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-swipe__meta {
  font-size: clamp(8px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-swipe__row.is-hit .fx-swipe__front { background: #eef3ff; }
.fx-swipe__row.is-muted .fx-swipe__title { text-decoration: line-through; opacity: .55; }

.fx-swipe.is-reduced .fx-swipe__front { transition: none; }
.fx-swipe.is-reduced .fx-swipe__status { transition: none; }

@container (max-height: 174px) {
  .fx-swipe__meta { display: none; }
}
`;

const ICON_PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5M9 3h6l-1 6 3 3H7l3-3-1-6Z"/></svg>';
const ICON_DEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';

const ROWS = [
  { title: '周报终稿', meta: '昨天 18:20 · 2.4 MB' },
  { title: '首页改版设计稿', meta: '周二 09:15 · 18 MB' },
  { title: '动效规范 v2', meta: '上周五 · 860 KB' }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const threshold = clamp(num(params.threshold, 42), 20, 80) / 100;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-swipe' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fx-swipe__head"><span>SWIPE ACTIONS</span><span class="fx-swipe__status">左滑删除 · 右滑置顶</span></div>',
    '<div class="fx-swipe__list">',
    ROWS.map((row, i) => [
      '<div class="fx-swipe__row" data-row="' + i + '">',
      '  <div class="fx-swipe__acts fx-swipe__acts--left">',
      '    <button class="fx-swipe__act fx-swipe__act--pin" type="button" data-act="pin" tabindex="-1">' + ICON_PIN + '置顶</button>',
      '  </div>',
      '  <div class="fx-swipe__acts fx-swipe__acts--right">',
      '    <button class="fx-swipe__act fx-swipe__act--del" type="button" data-act="del" tabindex="-1">' + ICON_DEL + '删除</button>',
      '  </div>',
      '  <div class="fx-swipe__front">',
      '    <span class="fx-swipe__dot">' + String(i + 1).padStart(2, '0') + '</span>',
      '    <span class="fx-swipe__txt"><span class="fx-swipe__title">' + row.title + '</span><span class="fx-swipe__meta">' + row.meta + '</span></span>',
      '  </div>',
      '</div>'
    ].join('')).join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const statusEl = wrap.querySelector('.fx-swipe__status');
  const rows = [...wrap.querySelectorAll('.fx-swipe__row')];
  const DEFAULT_STATUS = '左滑删除 · 右滑置顶';
  let statusTimer = 0;

  const setStatus = (text, hot) => {
    statusEl.textContent = text;
    statusEl.classList.toggle('is-hot', Boolean(hot));
    clearTimeout(statusTimer);
    if (text !== DEFAULT_STATUS) {
      statusTimer = setTimeout(() => {
        statusEl.textContent = DEFAULT_STATUS;
        statusEl.classList.remove('is-hot');
      }, 1900);
    }
  };

  const revealOf = (row) => row.querySelector('.fx-swipe__act').getBoundingClientRect().width || 72;

  const settle = (row, target) => {
    row.classList.remove('is-dragging');
    row.style.setProperty('--x', target + 'px');
    row.dataset.open = target < -1 ? 'right' : target > 1 ? 'left' : '';
  };

  const closeOthers = (except) => {
    rows.forEach((row) => {
      if (row !== except && row.dataset.open) settle(row, 0);
    });
  };

  rows.forEach((row) => {
    const front = row.querySelector('.fx-swipe__front');
    let state = null;

    front.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      const reveal = revealOf(row);
      const current = row.dataset.open === 'right' ? -reveal : row.dataset.open === 'left' ? reveal : 0;
      state = {
        pointerId: event.pointerId,
        startX: event.clientX,
        base: current,
        reveal,
        dx: current,
        lastX: event.clientX,
        lastT: performance.now(),
        velocity: 0
      };
      front.setPointerCapture(event.pointerId);
      closeOthers(row);
      row.classList.add('is-dragging');
      event.preventDefault();
    });

    front.addEventListener('pointermove', (event) => {
      if (!state || event.pointerId !== state.pointerId) return;
      const raw = state.base + (event.clientX - state.startX);
      const limit = state.reveal;
      let dx = raw;
      // 超出可露出宽度的部分只走 28%，形成橡皮筋阻尼
      if (raw > limit) dx = limit + (raw - limit) * 0.28;
      else if (raw < -limit) dx = -limit + (raw + limit) * 0.28;
      state.dx = dx;

      const now = performance.now();
      const dt = Math.max(1, now - state.lastT);
      state.velocity = (event.clientX - state.lastX) / dt;
      state.lastX = event.clientX;
      state.lastT = now;

      row.style.setProperty('--x', dx + 'px');
    });

    const end = (event) => {
      if (!state || event.pointerId !== state.pointerId) return;
      const { dx, reveal, velocity } = state;
      state = null;

      // 过半吸附；快速甩动也会翻到另一侧
      let target = 0;
      if (dx < -reveal * threshold || velocity < -0.55) target = -reveal;
      else if (dx > reveal * threshold || velocity > 0.55) target = reveal;
      if (dx < -reveal && velocity < -0.55) target = -reveal;
      if (dx > reveal && velocity > 0.55) target = reveal;

      if (reduced) {
        row.classList.remove('is-dragging');
        row.style.setProperty('--x', target + 'px');
        row.dataset.open = target < -1 ? 'right' : target > 1 ? 'left' : '';
        return;
      }
      settle(row, target);
    };

    front.addEventListener('pointerup', end);
    front.addEventListener('pointercancel', end);

    row.querySelectorAll('.fx-swipe__act').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        const act = button.dataset.act;
        const title = row.querySelector('.fx-swipe__title').textContent;
        if (act === 'del') {
          row.classList.toggle('is-muted', true);
          setStatus('已删除「' + title + '」', true);
        } else {
          row.classList.remove('is-muted');
          setStatus('已置顶「' + title + '」', true);
        }
        row.classList.add('is-hit');
        setTimeout(() => row.classList.remove('is-hit'), 420);
        settle(row, 0);
        revealOf(row); // 保持行高测量在布局稳定后
      });
    });
  });

  return () => {
    clearTimeout(statusTimer);
  };
}
