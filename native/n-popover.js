/* 原生轻量浮层：popover 属性 + popovertarget，自动进顶层、点击空白 / Esc 自动关闭 */

let seq = 0;

export const style = `
.fn-pop {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.4cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-pop__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-pop__text {
  font-size: clamp(10.5px, 2.9cqw, 14px);
  line-height: 1.6;
  color: var(--md-on-surface, #191c22);
  max-width: 94%;
}

.fn-pop__row {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 12px);
  min-width: 0;
}

.fn-pop__btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: clamp(30px, 9cqh, 40px);
  padding: 0 clamp(12px, 3.2cqw, 18px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font: inherit;
  font-size: clamp(10.5px, 2.7cqw, 12.5px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, box-shadow .2s ease;
}

.fn-pop__btn:hover { box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }
.fn-pop__btn:active { transform: scale(.96); }
.fn-pop__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-pop__state {
  flex: 1;
  min-width: 0;
  font-size: clamp(9px, 2.4cqw, 11.5px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-pop__tip {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 顶层浮层：位置由 toggle 事件里读按钮 rect 写 left / top，其余全交给浏览器 */
.fn-pop__menu {
  position: fixed;
  inset: auto;
  margin: 0;
  width: max-content;
  min-width: clamp(150px, 46cqw, 200px);
  padding: 6px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  border-radius: 14px;
  background: #ffffff;
  color: var(--md-on-surface, #191c22);
  box-shadow: 0 24px 50px -20px rgba(10, 22, 48, .45);
  overflow: visible;
}

.fn-pop__menu:popover-open {
  display: flex;
  flex-direction: column;
  gap: 2px;
  animation: fn-pop-in .18s cubic-bezier(.2, .8, .2, 1);
}

@keyframes fn-pop-in {
  from { opacity: 0; transform: translateY(-4px) scale(.97); }
  to { opacity: 1; transform: none; }
}

.fn-pop__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: clamp(6px, 1.8cqh, 9px) 10px;
  border-radius: 9px;
  background: transparent;
  color: var(--md-on-surface, #191c22);
  font: inherit;
  font-size: clamp(10.5px, 2.6cqw, 12.5px);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
}

.fn-pop__item:hover,
.fn-pop__item:focus-visible {
  background: var(--md-secondary-container, #d9e2f7);
  color: var(--md-on-secondary-container, #0d1c33);
  outline: none;
}

.fn-pop__item i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
  flex: none;
}

@container (max-height: 230px) {
  .fn-pop__tip { display: none; }
}

.fn-pop.is-reduced .fn-pop__btn { transition: none; }
.fn-pop.is-reduced .fn-pop__menu:popover-open { animation: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const uid = 'fn-pop-' + (++seq);
  const items = ['复制链接', '生成图片', '发送到设备'];

  const wrap = document.createElement('div');
  wrap.className = 'fn-pop' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<span class="fn-pop__kicker">POPOVER API</span>',
    '<p class="fn-pop__text">不写关闭逻辑：点按钮展开，点空白处或按 Esc 自动收起。</p>',
    '<div class="fn-pop__row">',
    '  <button class="fn-pop__btn" type="button" popovertarget="' + uid + '">分享选项</button>',
    '  <span class="fn-pop__state" role="status">未打开</span>',
    '</div>',
    '<span class="fn-pop__tip">popover="auto" · 默认进顶层，不被舞台 overflow 裁切</span>',
    '<div class="fn-pop__menu" id="' + uid + '" popover role="menu" aria-label="分享选项">',
    items.map((label) => '<button class="fn-pop__item" type="button" role="menuitem" data-act="' + label + '"><i></i>' + label + '</button>').join(''),
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const btn = wrap.querySelector('.fn-pop__btn');
  const menu = wrap.querySelector('.fn-pop__menu');
  const state = wrap.querySelector('.fn-pop__state');

  const place = () => {
    const b = btn.getBoundingClientRect();
    const m = menu.getBoundingClientRect();
    const left = Math.min(Math.max(8, b.left), window.innerWidth - m.width - 8);
    const below = b.bottom + 8;
    const top = below + m.height > window.innerHeight - 8 ? b.top - m.height - 8 : below;
    menu.style.left = left + 'px';
    menu.style.top = Math.max(8, top) + 'px';
  };

  const onToggle = (event) => {
    if (event.newState === 'open') {
      place();
      state.textContent = '已展开 · 点空白 / Esc 自动关闭';
    } else {
      state.textContent = '已收起（原生 light dismiss）';
    }
  };

  const onMenuClick = (event) => {
    const item = event.target.closest('.fn-pop__item');
    if (!item) return;
    menu.hidePopover();
    state.textContent = '已选择：' + item.dataset.act;
  };

  menu.addEventListener('toggle', onToggle);
  menu.addEventListener('click', onMenuClick);

  // 外层详情窗的 Esc 监听在 document 上：菜单开着时先让 popover 自己关
  const onKey = (event) => {
    if (event.key === 'Escape' && menu.matches(':popover-open')) event.stopPropagation();
  };
  wrap.addEventListener('keydown', onKey);

  return () => {
    if (menu.matches(':popover-open')) menu.hidePopover();
    menu.removeEventListener('toggle', onToggle);
    menu.removeEventListener('click', onMenuClick);
    wrap.removeEventListener('keydown', onKey);
  };
}
