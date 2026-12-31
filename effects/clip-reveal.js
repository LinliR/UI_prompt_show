/* 圆形揭示：clip-path: circle() 从点击的那一点长出来 */

export const style = `
.fx-clip {
  --dur: 520ms;
  --step: 60ms;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 16px;
  background: linear-gradient(160deg, #ffffff 0%, #eef2fa 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

.fx-clip__base {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(4px, 1.6cqh, 8px);
  padding: clamp(12px, 4cqw, 24px);
  background-image: radial-gradient(circle, rgba(11, 87, 208, .1) 1px, transparent 1.4px);
  background-size: 16px 16px;
}

.fx-clip__base-k {
  font-size: clamp(9px, 2.6cqw, 12px);
  font-weight: 600;
  letter-spacing: .1em;
  color: var(--md-primary, #0b57d0);
}

.fx-clip__base-t {
  font-size: clamp(13px, 4.2cqw, 22px);
  font-weight: 600;
  color: var(--md-on-surface, #1a1c16);
  line-height: 1.25;
}

.fx-clip__base-s {
  font-size: clamp(10px, 2.8cqw, 12px);
  color: var(--md-outline, #767969);
  line-height: 1.45;
}

/* 菜单面板：默认半径 0，圆心放在触发按钮/指针的位置 */
.fx-clip__panel {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(4px, 1.4cqh, 8px);
  padding: clamp(12px, 4cqw, 24px);
  background:
    radial-gradient(90% 90% at 82% 18%, rgba(72, 134, 244, .34), transparent 62%),
    linear-gradient(155deg, #10265a 0%, #0a1730 62%, #070f20 100%);
  clip-path: circle(0px at var(--ox) var(--oy));
  transition: clip-path var(--dur-out, 370ms) cubic-bezier(.4, 0, .2, 1);
}

.fx-clip.is-open .fx-clip__panel {
  clip-path: circle(140% at var(--ox) var(--oy));
  transition-duration: var(--dur);
}

.fx-clip__panel-k {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(8px, 2.3cqw, 11px);
  color: #8fb4ff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-clip__item {
  display: flex;
  align-items: center;
  gap: clamp(6px, 2cqw, 10px);
  font-size: clamp(11px, 3.2cqw, 15px);
  font-weight: 500;
  color: #ffffff;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .26s ease, transform .3s ease;
  transition-delay: 0s;
}

.fx-clip.is-open .fx-clip__item {
  opacity: 1;
  transform: translateY(0);
  transition-delay: calc(var(--dur) * .38 + var(--i) * var(--step));
}

.fx-clip__dot {
  width: clamp(6px, 1.8cqw, 8px);
  height: clamp(6px, 1.8cqw, 8px);
  border-radius: 50%;
  background: #6ea6ff;
  box-shadow: 0 0 0 3px rgba(110, 166, 255, .2);
  flex: none;
}

/* 触发按钮：右下角，展开时加号转成叉 */
.fx-clip__fab {
  position: absolute;
  right: clamp(10px, 3cqw, 18px);
  bottom: clamp(10px, 3cqw, 18px);
  z-index: 3;
  width: clamp(32px, 10cqw, 44px);
  height: clamp(32px, 10cqw, 44px);
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-size: clamp(18px, 5.4cqw, 24px);
  font-weight: 400;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 10px 22px -10px rgba(11, 87, 208, .7);
  transition: transform .3s cubic-bezier(.2, .8, .2, 1), background .3s ease;
  will-change: transform;
}

.fx-clip.is-open .fx-clip__fab {
  transform: rotate(45deg);
  background: #ffffff;
  color: #0b1b3a;
}

.fx-clip.is-reduced .fx-clip__panel,
.fx-clip.is-reduced .fx-clip__item,
.fx-clip.is-reduced .fx-clip__fab { transition: none; }
.fx-clip.is-reduced .fx-clip__item { transform: none; }
`;

const ITEMS = ['新建文档', '上传图片', '导入提示词', '从模板开始'];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 520), 280, 900);
  const step = clamp(num(params.step, 60), 30, 140);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-clip';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--dur-out', Math.round(duration * 0.72) + 'ms');
  wrap.style.setProperty('--step', step + 'ms');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-clip__base">',
    '  <span class="fx-clip__base-k">CLIP-PATH</span>',
    '  <div class="fx-clip__base-t">菜单从指尖<br>长出来</div>',
    '  <div class="fx-clip__base-s">点右下角按钮，或者预览区任意位置</div>',
    '</div>',
    '<div class="fx-clip__panel">',
    '  <div class="fx-clip__panel-k">clip-path: circle(0 → 140% at x y)</div>',
    ITEMS.map((item, i) => '<div class="fx-clip__item" style="--i:' + i + '"><span class="fx-clip__dot"></span>' + item + '</div>').join(''),
    '</div>',
    '<button class="fx-clip__fab" type="button" aria-label="打开菜单">+</button>'
  ].join('');
  stage.appendChild(wrap);

  const fab = wrap.querySelector('.fx-clip__fab');
  let alive = true;
  let open = false;
  let autoTimer = 0;

  const setOrigin = (x, y) => {
    const rect = wrap.getBoundingClientRect();
    wrap.style.setProperty('--ox', Math.round(x - rect.left) + 'px');
    wrap.style.setProperty('--oy', Math.round(y - rect.top) + 'px');
  };

  const setOpen = (next) => {
    open = next;
    wrap.classList.toggle('is-open', next);
  };

  const openAt = (x, y) => {
    setOrigin(x, y);
    setOpen(true);
  };

  fab.addEventListener('click', (event) => {
    event.stopPropagation();
    if (open) {
      setOpen(false);
    } else {
      const rect = fab.getBoundingClientRect();
      openAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    hold();
  });

  wrap.addEventListener('click', (event) => {
    if (event.target.closest('.fx-clip__fab')) return;
    event.stopPropagation();
    if (open) setOpen(false);
    else openAt(event.clientX, event.clientY);
    hold();
  });

  const hold = () => {
    clearTimeout(autoTimer);
    if (reduced) return;
    autoTimer = setTimeout(loop, 3200);
  };

  const loop = () => {
    if (!alive) return;
    if (!open) {
      const rect = fab.getBoundingClientRect();
      openAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
      autoTimer = setTimeout(loop, 1500);
    } else {
      setOpen(false);
      autoTimer = setTimeout(loop, 1300);
    }
  };

  if (reduced) {
    // 降低动效：直接展示展开后的样子，不做扩散
    setOrigin(wrap.getBoundingClientRect().right - 30, wrap.getBoundingClientRect().bottom - 30);
    setOpen(true);
  } else {
    setOrigin(wrap.getBoundingClientRect().right - 30, wrap.getBoundingClientRect().bottom - 30);
    autoTimer = setTimeout(loop, 1200);
  }

  return () => {
    alive = false;
    clearTimeout(autoTimer);
  };
}
