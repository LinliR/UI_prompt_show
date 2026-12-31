/* 底部抽屉：拖拽把手在多档停靠点（收起 / 半开 / 全开）间吸附 */

export const style = `
.fx-bsheet {
  --dur: 380ms;
  --ty: 100%;
  --peek: 46%;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background:
    radial-gradient(90% 70% at 12% 0%, #dce8ff 0%, transparent 70%),
    linear-gradient(180deg, #ffffff 0%, #eef3fb 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
  user-select: none;
  -webkit-user-select: none;
}

/* ---------- 背后的迷你页面 ---------- */
.fx-bsheet__page {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2.2cqh, 14px);
  padding: clamp(10px, 3cqw, 22px);
}

.fx-bsheet__bar {
  display: flex;
  align-items: center;
  gap: 6px;
}

.fx-bsheet__bar i {
  width: clamp(7px, 2.2cqw, 10px);
  height: clamp(7px, 2.2cqw, 10px);
  border-radius: 50%;
  background: #c9d3e4;
}

.fx-bsheet__bar i:first-child { background: #7aa7ff; }

.fx-bsheet__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fx-bsheet__title {
  font-size: clamp(13px, 4cqw, 20px);
  font-weight: 700;
  letter-spacing: -.01em;
  color: var(--md-on-surface, #191c22);
}

.fx-bsheet__lines {
  display: grid;
  gap: clamp(4px, 1.6cqh, 10px);
}

.fx-bsheet__lines i {
  height: clamp(6px, 1.8cqh, 10px);
  border-radius: 4px;
  background: rgba(66, 71, 82, .12);
}

.fx-bsheet__lines i:nth-child(2) { width: 78%; }
.fx-bsheet__lines i:nth-child(3) { width: 56%; }

.fx-bsheet__trigger {
  margin-top: auto;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: clamp(28px, 9cqh, 38px);
  padding: 0 clamp(10px, 3cqw, 16px);
  border: 0;
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-family: inherit;
  font-size: clamp(10px, 2.8cqw, 12.5px);
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 18px -10px rgba(11, 87, 208, .7);
  transition: opacity .2s ease, transform .2s ease;
}

.fx-bsheet__trigger:active { transform: scale(.96); }

.fx-bsheet.is-open .fx-bsheet__trigger { opacity: 0; pointer-events: none; }

/* ---------- 遮罩 ---------- */
.fx-bsheet__scrim {
  position: absolute;
  inset: 0;
  background: rgba(12, 20, 38, .42);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dur) cubic-bezier(.2, 0, 0, 1);
}

.fx-bsheet[data-state="peek"] .fx-bsheet__scrim { opacity: .28; }
.fx-bsheet[data-state="full"] .fx-bsheet__scrim { opacity: .5; pointer-events: auto; }

/* ---------- 抽屉面板 ---------- */
.fx-bsheet__panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 88%;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.4cqh, 10px);
  padding: 0 clamp(12px, 3.4cqw, 22px) clamp(10px, 3cqh, 20px);
  border-radius: clamp(16px, 5cqw, 24px) clamp(16px, 5cqw, 24px) 0 0;
  background: #ffffff;
  box-shadow: 0 -18px 40px -22px rgba(10, 22, 48, .45);
  border-top: 1px solid rgba(194, 199, 211, .7);
  transform: translateY(var(--ty));
  transition: transform var(--dur) cubic-bezier(.2, 0, 0, 1);
  will-change: transform;
}

.fx-bsheet__panel.is-dragging { transition: none; }

.fx-bsheet__grab {
  flex: none;
  display: grid;
  place-items: center;
  height: clamp(18px, 6cqh, 26px);
  cursor: grab;
  touch-action: none;
}

.fx-bsheet__grab i {
  width: clamp(30px, 10cqw, 44px);
  height: 4px;
  border-radius: 999px;
  background: #cdd5e3;
}

.fx-bsheet__panel.is-dragging .fx-bsheet__grab { cursor: grabbing; }

.fx-bsheet__head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: grab;
  touch-action: none;
}

.fx-bsheet__h {
  flex: 1;
  min-width: 0;
}

.fx-bsheet__sub {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fx-bsheet__name {
  font-size: clamp(12px, 3.6cqw, 16px);
  font-weight: 700;
  color: var(--md-on-surface, #191c22);
}

.fx-bsheet__x {
  flex: none;
  width: clamp(26px, 7.4cqw, 34px);
  height: clamp(26px, 7.4cqw, 34px);
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: #eef2f9;
  color: var(--md-on-surface-variant, #424752);
  cursor: pointer;
}

.fx-bsheet__x svg { width: 14px; height: 14px; }

.fx-bsheet__opts {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.3cqh, 8px);
  overflow: hidden;
}

.fx-bsheet__opt {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: clamp(6px, 2cqw, 10px);
  padding: 0 clamp(8px, 2.4cqw, 12px);
  border-radius: 10px;
  background: #f4f7fc;
  border: 1px solid #e3e9f3;
  font-size: clamp(10px, 2.8cqw, 12.5px);
  font-weight: 500;
  color: var(--md-on-surface, #191c22);
}

.fx-bsheet__ico {
  flex: none;
  width: clamp(20px, 5.8cqw, 26px);
  height: clamp(20px, 5.8cqw, 26px);
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
}

.fx-bsheet__ico svg { width: 12px; height: 12px; }

.fx-bsheet__opt span:last-child { margin-left: auto; color: #9aa3b5; font-size: 11px; }

.fx-bsheet__done {
  flex: none;
  height: clamp(28px, 8.4cqh, 40px);
  border: 0;
  border-radius: 11px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-family: inherit;
  font-size: clamp(10px, 2.8cqw, 13px);
  font-weight: 600;
  cursor: pointer;
}

.fx-bsheet.is-reduced .fx-bsheet__panel,
.fx-bsheet.is-reduced .fx-bsheet__scrim,
.fx-bsheet.is-reduced .fx-bsheet__trigger { transition: none; }

@container (max-height: 210px) {
  .fx-bsheet__opt:nth-child(3) { display: none; }
  .fx-bsheet__page .fx-bsheet__lines i:nth-child(3) { display: none; }
}
`;

const ICON_LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l2.3-2.3a4 4 0 0 0-5.7-5.7L11 7.3M14 10a4 4 0 0 0-5.7 0L6 12.3a4 4 0 0 0 5.7 5.7L13 16.7"/></svg>';
const ICON_IMG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>';
const ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3 3 10.5l7 2.6 2.6 7L21 3Z"/></svg>';

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const peek = clamp(num(params.peek, 46), 28, 70);
  const duration = clamp(num(params.duration, 380), 180, 700);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-bsheet' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--peek', peek + '%');
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.dataset.state = 'hidden';
  wrap.innerHTML = [
    '<div class="fx-bsheet__page">',
    '  <div class="fx-bsheet__bar"><i></i><i></i><i></i></div>',
    '  <div class="fx-bsheet__kicker">BOTTOM SHEET</div>',
    '  <div class="fx-bsheet__title">设计交付清单</div>',
    '  <div class="fx-bsheet__lines"><i></i><i></i><i></i></div>',
    '  <button class="fx-bsheet__trigger" type="button">打开分享面板</button>',
    '</div>',
    '<div class="fx-bsheet__scrim"></div>',
    '<div class="fx-bsheet__panel" role="dialog" aria-modal="false" aria-label="分享与导出">',
    '  <div class="fx-bsheet__grab"><i></i></div>',
    '  <div class="fx-bsheet__head">',
    '    <div class="fx-bsheet__h"><div class="fx-bsheet__sub">SHARE &amp; EXPORT</div><div class="fx-bsheet__name">分享与导出</div></div>',
    '    <button class="fx-bsheet__x" type="button" aria-label="关闭面板"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',
    '  </div>',
    '  <div class="fx-bsheet__opts">',
    '    <div class="fx-bsheet__opt"><span class="fx-bsheet__ico">' + ICON_LINK + '</span><span>复制分享链接</span><span>⌘L</span></div>',
    '    <div class="fx-bsheet__opt"><span class="fx-bsheet__ico">' + ICON_IMG + '</span><span>导出为 PNG</span><span>⌘E</span></div>',
    '    <div class="fx-bsheet__opt"><span class="fx-bsheet__ico">' + ICON_SEND + '</span><span>发送到设备</span><span>⌘S</span></div>',
    '  </div>',
    '  <button class="fx-bsheet__done" type="button">完成</button>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const panel = wrap.querySelector('.fx-bsheet__panel');
  const scrim = wrap.querySelector('.fx-bsheet__scrim');
  const trigger = wrap.querySelector('.fx-bsheet__trigger');
  const grab = wrap.querySelector('.fx-bsheet__grab');
  const head = wrap.querySelector('.fx-bsheet__head');
  const closeBtn = wrap.querySelector('.fx-bsheet__x');
  const doneBtn = wrap.querySelector('.fx-bsheet__done');

  let state = 'hidden';
  let drag = null;
  let autoTimer = 0;
  let userHold = 0;
  let alive = true;

  const panelHeight = () => panel.offsetHeight || wrap.clientHeight * 0.88;
  const snapY = (name) => {
    const h = panelHeight();
    if (name === 'full') return 0;
    if (name === 'peek') return h * (1 - peek / 100);
    return h;
  };

  const render = (name) => {
    state = name;
    wrap.dataset.state = name;
    wrap.classList.toggle('is-open', name !== 'hidden');
    wrap.style.setProperty('--ty', snapY(name) + 'px');
  };

  const go = (name) => {
    if (!alive) return;
    render(name);
  };

  // 自动演示：半开 → 全开 → 半开 循环；用户一碰就暂停几秒
  const pauseAuto = () => {
    userHold = performance.now() + 4200;
  };

  const loop = () => {
    if (!alive) return;
    clearTimeout(autoTimer);
    const now = performance.now();
    if (now < userHold) {
      autoTimer = setTimeout(loop, 600);
      return;
    }
    if (state === 'hidden') go('peek');
    else if (state === 'peek') go('full');
    else if (state === 'full') go('peek');
    autoTimer = setTimeout(loop, 2300);
  };

  // 首次打开到半开
  render('hidden');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { if (alive) go('peek'); });
  });
  if (!reduced) autoTimer = setTimeout(loop, 2400);

  trigger.addEventListener('click', () => {
    pauseAuto();
    go('peek');
  });
  closeBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    pauseAuto();
    go('hidden');
  });
  doneBtn.addEventListener('click', () => {
    pauseAuto();
    go('hidden');
  });
  scrim.addEventListener('click', () => {
    pauseAuto();
    go('peek');
  });

  const startDrag = (event) => {
    if (event.target.closest('.fx-bsheet__x')) return;
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const h = panelHeight();
    const current = state === 'full' ? 0 : state === 'peek' ? h * (1 - peek / 100) : h;
    drag = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startTy: current,
      h,
      ty: current,
      lastY: event.clientY,
      lastT: performance.now(),
      velocity: 0
    };
    panel.classList.add('is-dragging');
    event.currentTarget.setPointerCapture(event.pointerId);
    pauseAuto();
    event.preventDefault();
  };

  const moveDrag = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dy = event.clientY - drag.startY;
    const raw = drag.startTy + dy;
    // 允许往上多拖 14px 做阻尼，往下不超过面板高度
    const ty = raw < 0 ? raw * 0.32 : Math.min(raw, drag.h);
    drag.ty = ty;
    wrap.style.setProperty('--ty', ty + 'px');

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT);
    drag.velocity = (event.clientY - drag.lastY) / dt;
    drag.lastY = event.clientY;
    drag.lastT = now;
  };

  const endDrag = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const { ty, h, velocity } = drag;
    drag = null;
    panel.classList.remove('is-dragging');

    const fullY = 0;
    const peekY = h * (1 - peek / 100);
    const points = [
      { name: 'full', y: fullY },
      { name: 'peek', y: peekY },
      { name: 'hidden', y: h }
    ];

    let next;
    if (velocity > 0.5) {
      next = points.find((p) => p.y > ty + 4) || points[points.length - 1];
    } else if (velocity < -0.5) {
      const higher = points.filter((p) => p.y < ty - 4).sort((a, b) => b.y - a.y);
      next = higher[0] || points[0];
    } else {
      next = points.reduce((best, p) => (Math.abs(p.y - ty) < Math.abs(best.y - ty) ? p : best), points[0]);
    }
    go(next.name);
  };

  [grab, head].forEach((node) => {
    node.addEventListener('pointerdown', startDrag);
  });
  // 移动 / 抬起挂在 window：拖拽期间面板自身在位移，指针捕获在合成事件下不稳定
  window.addEventListener('pointermove', moveDrag);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  return () => {
    alive = false;
    clearTimeout(autoTimer);
    window.removeEventListener('pointermove', moveDrag);
    window.removeEventListener('pointerup', endDrag);
    window.removeEventListener('pointercancel', endDrag);
  };
}
