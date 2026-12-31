/* 焦点环：:focus-visible —— 键盘出现、鼠标不出现 */

export const style = `
.fn-focus {
  --ring: 3px;
  --off: 3px;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(10px, 4.2cqh, 28px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.4cqw, 20px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fn-focus__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-focus__k {
  font-size: clamp(10px, 2.9cqw, 13px);
  font-weight: 600;
  letter-spacing: .02em;
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fn-focus__mode {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: clamp(10px, 2.7cqw, 12px);
  font-weight: 600;
  white-space: nowrap;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  transition: background .2s ease, color .2s ease;
}

.fn-focus__mode::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.fn-focus__mode.is-mouse {
  background: #eceff5;
  color: #5b6478;
}

.fn-focus__row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(6px, 2.4cqw, 12px);
}

/* 大舞台里摊成一行四个，别缩在中间 */
@container (min-width: 560px) {
  .fn-focus__row { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

.fn-focus__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(8px, 2.4cqw, 12px) 8px;
  border-radius: 10px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  color: var(--md-on-surface, #1a1c16);
  font-size: clamp(11px, 3cqw, 14px);
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  transition: transform .16s ease, background .16s ease;
}

.fn-focus__btn.is-click {
  transform: scale(.95);
  background: #e7ecf6;
}

/* 真正的写法：焦点环只在键盘聚焦时出现，鼠标点击后不残留 */
.fn-focus__btn:focus-visible,
.fn-focus.is-kb .fn-focus__btn:focus {
  outline: var(--ring) solid var(--md-primary, #0b57d0);
  outline-offset: var(--off);
}

.fn-focus__cap {
  font-size: clamp(10px, 2.8cqw, 12px);
  color: var(--md-on-surface-variant, #45483a);
  line-height: 1.4;
  text-align: center;
  transition: opacity .2s ease;
}

.fn-focus.is-reduced .fn-focus__mode,
.fn-focus.is-reduced .fn-focus__btn { transition: none; }
`;

const ITEMS = ['复制', '导出', '分享', '删除'];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const ring = clamp(num(params.ring, 3), 1, 6);
  const offset = clamp(num(params.offset, 3), 0, 8);

  const wrap = document.createElement('div');
  wrap.className = 'fn-focus';
  wrap.style.setProperty('--ring', ring + 'px');
  wrap.style.setProperty('--off', offset + 'px');

  wrap.innerHTML = [
    '<div class="fn-focus__top">',
    '  <span class="fn-focus__k">键盘焦点环</span>',
    '  <span class="fn-focus__mode">键盘 Tab</span>',
    '</div>',
    '<div class="fn-focus__row">',
    ITEMS.map((label) => '<button class="fn-focus__btn" type="button">' + label + '</button>').join(''),
    '</div>',
    '<div class="fn-focus__cap">聚焦时显示焦点环</div>'
  ].join('');
  stage.appendChild(wrap);

  const buttons = [...wrap.querySelectorAll('.fn-focus__btn')];
  const pill = wrap.querySelector('.fn-focus__mode');
  const cap = wrap.querySelector('.fn-focus__cap');
  const reduced = Boolean(options.reducedMotion);

  let alive = true;
  let timer = 0;

  const setMode = (keyboard) => {
    wrap.classList.toggle('is-kb', keyboard);
    pill.classList.toggle('is-mouse', !keyboard);
    pill.textContent = keyboard ? '键盘 Tab' : '鼠标点击';
    cap.textContent = keyboard ? '聚焦时显示焦点环' : '点击时不显示焦点环';
  };

  setMode(true);

  // 键盘 / 鼠标两条路径：Tab 擦亮焦点环，点击后立即消失
  wrap.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') setMode(true);
  });

  wrap.addEventListener('pointerdown', (event) => {
    setMode(false);
    const target = event.target.closest('.fn-focus__btn');
    if (target) {
      target.classList.add('is-click');
      setTimeout(() => target.classList.remove('is-click'), 180);
    }
    // 用户亲自动手时让自动巡演退场一会儿
    if (reduced) return;
    clearTimeout(timer);
    timer = setTimeout(() => { step = 0; run(); }, 2600);
  });

  if (reduced) {
    setMode(true);
    buttons[0].focus({ preventScroll: true });
    return () => { alive = false; };
  }

  // 自动巡演：键盘扫过前三项，再模拟一次鼠标点击
  let step = 0;
  const run = () => {
    if (!alive) return;
    const mode = step % 4;
    if (mode < 3) {
      setMode(true);
      buttons[mode].focus({ preventScroll: true });
      timer = setTimeout(() => { step += 1; run(); }, 760);
      return;
    }

    setMode(false);
    buttons[mode].blur();
    buttons[3].classList.add('is-click');
    buttons[3].focus({ preventScroll: true });
    timer = setTimeout(() => {
      buttons[3].classList.remove('is-click');
      buttons[3].blur();
      step += 1;
      timer = setTimeout(run, 260);
    }, 320);
  };

  timer = setTimeout(run, 420);

  return () => {
    alive = false;
    clearTimeout(timer);
  };
}
