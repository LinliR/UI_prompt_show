/* 原生进出场动画：@starting-style + transition-behavior: allow-discrete，让 display:none 的元素也能淡入淡出 */

let seq = 0;

export const style = `
.fn-start {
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

.fn-start__bar {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-start__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-start__note {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-start__body {
  display: flex;
  flex-direction: column;
  gap: clamp(8px, 2.2cqh, 14px);
  align-items: center;
}

.fn-start__text {
  font-size: clamp(10.5px, 2.9cqw, 14px);
  line-height: 1.6;
  color: var(--md-on-surface, #191c22);
  max-width: 94%;
}

.fn-start__btn {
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

.fn-start__btn:hover { box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }
.fn-start__btn:active { transform: scale(.96); }
.fn-start__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-start__state {
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

/* 顶层 popover：关闭态 = 透明 + 缩小；@starting-style 描述“第一次显示”的起始帧 */
.fn-start__panel {
  position: fixed;
  inset: auto;
  margin: 0;
  padding: clamp(8px, 2.4cqw, 12px) clamp(12px, 3.2cqw, 16px);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  border-radius: 14px;
  background: #ffffff;
  color: var(--md-on-surface, #191c22);
  box-shadow: 0 22px 46px -20px rgba(10, 22, 48, .5);
  transform-origin: center bottom;
  opacity: 1;
  transform: translateY(0) scale(1);
  transition:
    opacity .22s ease,
    transform .3s cubic-bezier(.34, 1.4, .64, 1),
    overlay .3s allow-discrete,
    display .3s allow-discrete;
}

.fn-start__panel b {
  font-size: clamp(11px, 2.8cqw, 13.5px);
  font-weight: 700;
  white-space: nowrap;
}

.fn-start__panel span {
  font-size: clamp(9px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

/* display 只在打开态声明，关闭态交回 UA 的 display: none，才能被 allow-discrete 过渡 */
.fn-start__panel:popover-open {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fn-start__panel:not(:popover-open) {
  opacity: 0;
  transform: translateY(8px) scale(.94);
}

@starting-style {
  .fn-start__panel:popover-open {
    opacity: 0;
    transform: translateY(8px) scale(.94);
  }
}

@container (max-height: 230px) {
  .fn-start__bar { display: none; }
}

.fn-start.is-reduced .fn-start__btn { transition: none; }
.fn-start.is-reduced .fn-start__panel { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const uid = 'fn-start-' + (++seq);

  const wrap = document.createElement('div');
  wrap.className = 'fn-start' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-start__bar">',
    '  <span class="fn-start__kicker">@STARTING-STYLE</span>',
    '  <span class="fn-start__note">display: none → 显示也能过渡</span>',
    '</div>',
    '<div class="fn-start__body">',
    '  <p class="fn-start__text">从 <b>display: none</b> 变为可见的浮层，入场也能从透明与缩放开始。</p>',
    '  <button class="fn-start__btn" type="button" popovertarget="' + uid + '">查看提示卡</button>',
    '  <span class="fn-start__state" role="status">点按钮展开 · 点空白或再点一次收起</span>',
    '</div>',
    '<div class="fn-start__panel" id="' + uid + '" popover>',
    '  <b>已加入收藏</b>',
    '  <span>入场：@starting-style · 退场：allow-discrete</span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const btn = wrap.querySelector('.fn-start__btn');
  const panel = wrap.querySelector('.fn-start__panel');
  const state = wrap.querySelector('.fn-start__state');

  const place = () => {
    const b = btn.getBoundingClientRect();
    // 用布局尺寸而不是 getBoundingClientRect：打开瞬间还在 @starting-style 的 scale(.94)，量出来会偏小
    const w = panel.offsetWidth;
    const h = panel.offsetHeight;
    const left = Math.min(Math.max(8, b.left + b.width / 2 - w / 2), window.innerWidth - w - 8);
    const top = Math.max(8, b.top - h - 10);
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  };

  const onToggle = (event) => {
    if (event.newState === 'open') {
      place();
      state.textContent = '已打开 · 从 opacity 0 / scale .94 过渡进来';
    } else {
      state.textContent = '已关闭 · 借助 allow-discrete 播完退场';
    }
  };

  const onKey = (event) => {
    if (event.key === 'Escape' && panel.matches(':popover-open')) event.stopPropagation();
  };

  panel.addEventListener('toggle', onToggle);
  wrap.addEventListener('keydown', onKey);

  return () => {
    if (panel.matches(':popover-open')) panel.hidePopover();
    panel.removeEventListener('toggle', onToggle);
    wrap.removeEventListener('keydown', onKey);
  };
}
