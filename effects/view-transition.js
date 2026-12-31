/* 视图转场：用 document.startViewTransition + 唯一 view-transition-name，从点击点圆形揭开新主题 */

let uid = 0;

export const style = `
.fx-vt {
  --dur: 520ms;
  container-type: size;
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  padding: clamp(8px, 2.4cqw, 16px);
  border-radius: 14px;
  background: linear-gradient(180deg, #f4f7fd 0%, #e9eff9 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fx-vt__panel {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(6px, 2cqh, 14px);
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: clamp(12px, 3.6cqw, 20px);
  overflow: hidden;
  cursor: pointer;
  isolation: isolate;
  background:
    radial-gradient(90% 80% at 85% 10%, #e3edff 0%, transparent 62%),
    linear-gradient(160deg, #ffffff 0%, #eef4ff 100%);
  color: #16213a;
  border: 1px solid rgba(194, 199, 211, .8);
  box-shadow: 0 12px 28px -22px rgba(16, 28, 52, .45);
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.fx-vt__panel[data-theme="dark"] {
  background:
    radial-gradient(90% 80% at 85% 10%, #1d3a75 0%, transparent 62%),
    linear-gradient(160deg, #0f1b33 0%, #101c33 100%);
  color: #eef3ff;
  border-color: rgba(122, 167, 255, .35);
}

.fx-vt__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-vt__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10px);
  letter-spacing: .16em;
  color: #0b57d0;
}

.fx-vt__panel[data-theme="dark"] .fx-vt__kicker { color: #8fb8ff; }

.fx-vt__pill {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(11, 87, 208, .1);
  color: #0b57d0;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10px);
  white-space: nowrap;
}

.fx-vt__panel[data-theme="dark"] .fx-vt__pill { background: rgba(122, 167, 255, .18); color: #b9d2ff; }

.fx-vt__mid {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  gap: clamp(8px, 3cqw, 18px);
}

/* 太阳 / 月亮：纯 CSS 图形，随主题切换 */
.fx-vt__orb {
  position: relative;
  flex: none;
  width: clamp(44px, 14cqw, 78px);
  height: clamp(44px, 14cqw, 78px);
  border-radius: 50%;
  background: radial-gradient(circle at 34% 30%, #ffe9a6 0%, #ffc24b 48%, #f59e0b 100%);
  box-shadow: 0 0 0 clamp(7px, 2.2cqw, 12px) rgba(255, 194, 75, .18), 0 12px 24px -12px rgba(245, 158, 11, .7);
  transition: background .3s ease, box-shadow .3s ease;
}

.fx-vt__orb::after {
  content: "";
  position: absolute;
  right: 6%;
  top: 4%;
  width: 62%;
  height: 62%;
  border-radius: 50%;
  background: #eef4ff;
  opacity: 0;
  transform: scale(.4);
  transition: opacity .3s ease, transform .4s cubic-bezier(.34, 1.4, .64, 1), background .3s ease;
}

.fx-vt__panel[data-theme="dark"] .fx-vt__orb {
  background: radial-gradient(circle at 34% 30%, #f2f6ff 0%, #cfe0ff 55%, #9db9ec 100%);
  box-shadow: 0 0 0 clamp(7px, 2.2cqw, 12px) rgba(122, 167, 255, .12), 0 12px 26px -12px rgba(122, 167, 255, .55);
}

.fx-vt__panel[data-theme="dark"] .fx-vt__orb::after {
  opacity: 1;
  transform: scale(1);
  background: #15274b;
}

.fx-vt__txt {
  display: grid;
  gap: clamp(2px, .8cqh, 5px);
  min-width: 0;
}

.fx-vt__title {
  font-size: clamp(15px, 4.6cqw, 24px);
  font-weight: 700;
  letter-spacing: -.02em;
  line-height: 1.2;
  white-space: nowrap;
}

.fx-vt__sub {
  font-size: clamp(9px, 2.5cqw, 12px);
  line-height: 1.5;
  opacity: .68;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-vt__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(8.5px, 2.4cqw, 11px);
  opacity: .72;
  white-space: nowrap;
  overflow: hidden;
}

.fx-vt__foot b {
  font-weight: 600;
  opacity: 1;
  color: #0b57d0;
}

.fx-vt__panel[data-theme="dark"] .fx-vt__foot b { color: #8fb8ff; }

.fx-vt__hint {
  flex: none;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid currentColor;
  font-size: clamp(8px, 2.1cqw, 10px);
  opacity: .65;
}

.fx-vt.is-reduced .fx-vt__orb::after { transition: none; }

@container (max-height: 190px) {
  .fx-vt__hint { display: none; }
  .fx-vt__sub { display: none; }
}
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const duration = clamp(num(params.duration, 520), 220, 1000);
  const reduced = Boolean(options.reducedMotion);

  uid += 1;
  const name = 'fx-vt-' + uid;
  const keyframe = 'fx-vt-reveal-' + uid;

  const wrap = document.createElement('div');
  wrap.className = 'fx-vt' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fx-vt__panel" data-theme="light" tabindex="0" role="button" aria-label="切换深色与浅色主题">',
    '  <div class="fx-vt__top"><span class="fx-vt__kicker">VIEW TRANSITIONS</span><span class="fx-vt__pill">浅色</span></div>',
    '  <div class="fx-vt__mid">',
    '    <span class="fx-vt__orb" aria-hidden="true"></span>',
    '    <div class="fx-vt__txt"><div class="fx-vt__title">浅色模式</div><div class="fx-vt__sub">从点击的位置，圆形揭开新主题</div></div>',
    '  </div>',
    '  <div class="fx-vt__foot"><span>零 JS 补间 · 浏览器自动补新旧两帧</span><span class="fx-vt__hint">点击任意位置</span></div>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const panel = wrap.querySelector('.fx-vt__panel');
  const pill = wrap.querySelector('.fx-vt__pill');
  const title = wrap.querySelector('.fx-vt__title');
  const sub = wrap.querySelector('.fx-vt__sub');
  panel.style.viewTransitionName = name;

  // 每实例一份独立样式：唯一的伪元素名字 + 圆心变量
  const scoped = document.createElement('style');
  scoped.textContent = [
    '::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }',
    '::view-transition-old(' + name + ') { animation: none; opacity: 1; mix-blend-mode: normal; }',
    '::view-transition-new(' + name + ') { mix-blend-mode: normal; animation: ' + keyframe + ' ' + duration + 'ms cubic-bezier(.2, .8, .2, 1) both; }',
    '@keyframes ' + keyframe + ' {',
    '  from { clip-path: circle(0px at var(--fx-vt-x, 50%) var(--fx-vt-y, 50%)); }',
    '  to { clip-path: circle(var(--fx-vt-r, 150%) at var(--fx-vt-x, 50%) var(--fx-vt-y, 50%)); }',
    '}'
  ].join('\n');
  document.head.appendChild(scoped);

  let alive = true;
  let busy = false;
  const rootEl = document.documentElement;

  const paint = (theme) => {
    panel.dataset.theme = theme;
    const dark = theme === 'dark';
    pill.textContent = dark ? '深色' : '浅色';
    title.textContent = dark ? '深色模式' : '浅色模式';
    sub.textContent = dark ? '再点一下，从指尖回到浅色' : '从点击的位置，圆形揭开新主题';
  };

  const toggle = (clientX, clientY) => {
    if (!alive || busy) return;
    const next = panel.dataset.theme === 'dark' ? 'light' : 'dark';
    const rect = panel.getBoundingClientRect();

    if (reduced || typeof document.startViewTransition !== 'function') {
      paint(next);
      return;
    }

    // 点击点换算成相对面板的坐标；半径取到最远角的距离，保证盖满整个面板
    const x = clamp(clientX - rect.left, 0, rect.width);
    const y = clamp(clientY - rect.top, 0, rect.height);
    const radius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y)
    );
    rootEl.style.setProperty('--fx-vt-x', x + 'px');
    rootEl.style.setProperty('--fx-vt-y', y + 'px');
    rootEl.style.setProperty('--fx-vt-r', radius + 'px');

    busy = true;
    const transition = document.startViewTransition(() => paint(next));
    transition.finished.finally(() => {
      busy = false;
      if (!alive) return;
      rootEl.style.removeProperty('--fx-vt-x');
      rootEl.style.removeProperty('--fx-vt-y');
      rootEl.style.removeProperty('--fx-vt-r');
    });
  };

  const onClick = (event) => {
    toggle(event.clientX, event.clientY);
  };

  const onKey = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    const rect = panel.getBoundingClientRect();
    toggle(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  panel.addEventListener('click', onClick);
  panel.addEventListener('keydown', onKey);

  paint('light');

  return () => {
    alive = false;
    panel.removeEventListener('click', onClick);
    panel.removeEventListener('keydown', onKey);
    scoped.remove();
    panel.style.viewTransitionName = '';
    rootEl.style.removeProperty('--fx-vt-x');
    rootEl.style.removeProperty('--fx-vt-y');
    rootEl.style.removeProperty('--fx-vt-r');
  };
}
