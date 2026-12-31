/* 悬停能力检测：@media (hover: hover) —— 把悬停关在真有指针的设备里 */

export const style = `
.fn-hovercap {
  --lift: 6px;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.8cqh, 18px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.4cqw, 20px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fn-hovercap__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-hovercap__k {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(9px, 2.6cqw, 12px);
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fn-hovercap__seg {
  display: inline-flex;
  padding: 2px;
  border-radius: 999px;
  background: #e4e9f3;
}

.fn-hovercap__seg button {
  padding: 4px 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #5b6478;
  font-family: inherit;
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  cursor: pointer;
  transition: background .2s ease, color .2s ease;
}

.fn-hovercap__seg button.is-on {
  background: #ffffff;
  color: var(--md-primary, #0b57d0);
  box-shadow: 0 1px 3px rgba(16, 28, 52, .16);
}

.fn-hovercap__card {
  position: relative;
  display: flex;
  flex: none;
  height: clamp(96px, 36cqh, 170px);
  align-items: stretch;
  gap: clamp(8px, 2.4cqw, 14px);
  padding: clamp(8px, 2.4cqw, 12px);
  border-radius: 12px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  cursor: pointer;
  transform: translateY(0);
  transition: transform .3s cubic-bezier(.2, .8, .2, 1), border-color .3s ease, box-shadow .3s ease;
  user-select: none;
}

.fn-hovercap__cover {
  position: relative;
  flex: 0 0 clamp(72px, 30%, 200px);
  border-radius: 9px;
  background: linear-gradient(150deg, #3f8cff 0%, #0b57d0 58%, #0a3a8c 100%);
  overflow: hidden;
}

.fn-hovercap__cover::after {
  content: "";
  position: absolute;
  inset: auto -20% -40% auto;
  width: 70%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(255, 255, 255, .18);
  transition: transform .45s cubic-bezier(.2, .8, .2, 1);
}

.fn-hovercap__body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-width: 0;
}

.fn-hovercap__t {
  font-size: clamp(12px, 3.4cqw, 16px);
  font-weight: 600;
  color: var(--md-on-surface, #1a1c16);
}

.fn-hovercap__s {
  font-size: clamp(10px, 2.8cqw, 12px);
  color: var(--md-outline, #767969);
  line-height: 1.4;
}

/* 悬停里藏着的「快速预览」：一上手就粘在屏幕上，是最常见的坑 */
.fn-hovercap__act {
  position: absolute;
  left: clamp(8px, 2.4cqw, 12px);
  bottom: clamp(8px, 2.4cqw, 12px);
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-size: clamp(9px, 2.5cqw, 11px);
  font-weight: 600;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity .22s ease, transform .22s ease;
  pointer-events: none;
}

/* 只有真能悬停的设备才挂上 hover 规则 */
@media (hover: hover) and (pointer: fine) {
  .fn-hovercap:not(.is-touch) .fn-hovercap__card:hover {
    transform: translateY(calc(var(--lift) * -1));
    border-color: rgba(11, 87, 208, .38);
    box-shadow: 0 18px 30px -20px rgba(16, 28, 52, .4);
  }

  .fn-hovercap:not(.is-touch) .fn-hovercap__card:hover .fn-hovercap__act {
    opacity: 1;
    transform: translateY(0);
  }

  .fn-hovercap:not(.is-touch) .fn-hovercap__card:hover .fn-hovercap__cover::after {
    transform: scale(1.25);
  }
}

/* 触屏分支：没有 hover，就只能点按；点按也只亮一下 */
.fn-hovercap.is-touch .fn-hovercap__card.is-active {
  transform: scale(.985);
  border-color: rgba(11, 87, 208, .38);
}

.fn-hovercap.is-touch .fn-hovercap__card.is-active .fn-hovercap__act {
  opacity: 1;
  transform: translateY(0);
}

.fn-hovercap__cap {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: clamp(10px, 2.8cqw, 12px);
  color: var(--md-on-surface-variant, #45483a);
  line-height: 1.4;
}

.fn-hovercap__cap b {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 500;
  font-size: .92em;
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  white-space: nowrap;
}

.fn-hovercap.is-touch .fn-hovercap__cap b {
  background: #ffe8c2;
  color: #4a2c00;
}

.fn-hovercap.is-reduced .fn-hovercap__card { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const lift = clamp(num(params.lift, 6), 0, 16);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-hovercap';
  wrap.style.setProperty('--lift', lift + 'px');

  wrap.innerHTML = [
    '<div class="fn-hovercap__bar">',
    '  <span class="fn-hovercap__k">@media (hover: hover)</span>',
    '  <div class="fn-hovercap__seg">',
    '    <button type="button" data-mode="fine" class="is-on">桌面</button>',
    '    <button type="button" data-mode="touch">触屏</button>',
    '  </div>',
    '</div>',
    '<div class="fn-hovercap__card">',
    '  <div class="fn-hovercap__cover"></div>',
    '  <div class="fn-hovercap__body">',
    '    <div class="fn-hovercap__t">极简周报</div>',
    '    <div class="fn-hovercap__s">悬停会浮起，并露出快速预览</div>',
    '  </div>',
    '  <div class="fn-hovercap__act">快速预览 →</div>',
    '</div>',
    '<div class="fn-hovercap__cap"></div>'
  ].join('');
  stage.appendChild(wrap);

  const seg = [...wrap.querySelectorAll('.fn-hovercap__seg button')];
  const card = wrap.querySelector('.fn-hovercap__card');
  const cap = wrap.querySelector('.fn-hovercap__cap');
  const systemTouch = window.matchMedia('(hover: none)').matches;

  let alive = true;
  let touch = systemTouch;
  let timer = 0;
  let autoTimer = 0;

  const paint = () => {
    wrap.classList.toggle('is-touch', touch);
    seg.forEach((button) => button.classList.toggle('is-on', (button.dataset.mode === 'touch') === touch));
    cap.innerHTML = touch
      ? '<b>hover: none</b> 悬停不会触发，点按只亮一下'
      : '<b>hover: hover</b> 悬停浮起，快速预览出现';
  };

  const setTouch = (value) => {
    touch = value;
    card.classList.remove('is-active');
    paint();
  };

  seg.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      setTouch(button.dataset.mode === 'touch');
      hold();
    });
  });

  card.addEventListener('click', (event) => {
    event.stopPropagation();
    if (!touch) return;
    card.classList.toggle('is-active');
    clearTimeout(timer);
    if (card.classList.contains('is-active')) {
      timer = setTimeout(() => card.classList.remove('is-active'), 1400);
    }
    hold();
  });

  const hold = () => {
    clearTimeout(autoTimer);
    if (reduced) return;
    autoTimer = setTimeout(loop, 3200);
  };

  // 自动切换两种设备：桌面停 1.6s，触屏模拟点按一次
  const loop = () => {
    if (!alive) return;
    if (!touch) {
      setTouch(true);
      autoTimer = setTimeout(() => {
        if (!alive) return;
        card.classList.add('is-active');
        autoTimer = setTimeout(() => {
          if (!alive) return;
          card.classList.remove('is-active');
          autoTimer = setTimeout(() => {
            if (!alive) return;
            setTouch(false);
            autoTimer = setTimeout(loop, 1700);
          }, 420);
        }, 900);
      }, 520);
      return;
    }
    setTouch(false);
    autoTimer = setTimeout(loop, 1700);
  };

  paint();
  if (!reduced) autoTimer = setTimeout(loop, 1500);

  return () => {
    alive = false;
    clearTimeout(timer);
    clearTimeout(autoTimer);
  };
}
