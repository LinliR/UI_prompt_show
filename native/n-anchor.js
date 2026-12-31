/* CSS 锚点定位：anchor-name + position-anchor + position-area，元素贴到按钮旁边并自动翻转 */

let seq = 0;

export const style = `
.fn-anchor {
  container-type: size;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 1.8cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-anchor__bar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-anchor__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-anchor__move {
  flex: none;
  height: clamp(24px, 7.4cqh, 30px);
  padding: 0 clamp(9px, 2.6cqw, 13px);
  border-radius: 999px;
  background: var(--md-secondary-container, #d9e2f7);
  color: var(--md-on-secondary-container, #0d1c33);
  font: inherit;
  font-size: clamp(9px, 2.3cqw, 11px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, background .2s ease;
}

.fn-anchor__move:hover { background: #c9d6f1; }
.fn-anchor__move:active { transform: scale(.96); }
.fn-anchor__move:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-anchor__ground {
  position: relative;
  flex: 1;
  min-height: 0;
  border-radius: clamp(10px, 3cqw, 16px);
  background:
    radial-gradient(circle, rgba(11, 87, 208, .1) 1px, transparent 1px) 0 0 / 14px 14px,
    #f3f7fe;
  border: 1px dashed #c7d3e8;
  overflow: hidden;
}

.fn-anchor__target {
  position: absolute;
  transition: inset .4s cubic-bezier(.2, 0, 0, 1);
}

.fn-anchor__target.is-tr { top: clamp(8px, 3cqh, 16px); right: clamp(8px, 3cqw, 16px); }
.fn-anchor__target.is-tl { top: clamp(8px, 3cqh, 16px); left: clamp(8px, 3cqw, 16px); }
.fn-anchor__target.is-br { bottom: clamp(8px, 3cqh, 16px); right: clamp(8px, 3cqw, 16px); }
.fn-anchor__target.is-bl { bottom: clamp(8px, 3cqh, 16px); left: clamp(8px, 3cqw, 16px); }

.fn-anchor__btn {
  display: inline-flex;
  align-items: center;
  height: clamp(28px, 8.4cqh, 40px);
  padding: 0 clamp(12px, 3.2cqw, 18px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font: inherit;
  font-size: clamp(10px, 2.7cqw, 13px);
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 10px 18px -10px rgba(11, 87, 208, .7);
  cursor: default;
}

.fn-anchor__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 3px; }

/* 锚点定位核心：贴在按钮上方 8px，上方放不下时用 flip-block 翻到下方
   提示气泡挂在 .fn-anchor__ground 下（含定位块是整块地面），上方留白不够才会触发翻转 */
.fn-anchor__tip {
  position: absolute;
  position-area: top;
  justify-self: anchor-center;
  align-self: end;
  margin: 8px 0;
  position-try-fallbacks: flip-block, flip-inline;
  padding: 4px 9px;
  border-radius: 8px;
  background: #16233f;
  color: #eef3ff;
  font-size: clamp(8.5px, 2.3cqw, 11.5px);
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 10px 20px -12px rgba(10, 22, 48, .6);
}

.fn-anchor__tip::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -4px;
  width: 8px;
  height: 8px;
  margin-left: -4px;
  background: #16233f;
  transform: rotate(45deg);
  border-radius: 1px;
}

/* 翻到按钮下方时箭头朝上 */
.fn-anchor__tip.is-below::after {
  top: -4px;
  bottom: auto;
}

.fn-anchor__code {
  flex: none;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.05cqw, 10px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 不支持锚点定位时：脚本把气泡移回按钮内，退回相对按钮的绝对定位 + 手动翻转 */
.fn-anchor.is-fallback .fn-anchor__tip {
  left: 50%;
  bottom: calc(100% + 8px);
  margin: 0;
  transform: translateX(-50%);
}

.fn-anchor.is-fallback .fn-anchor__target.is-tr .fn-anchor__tip,
.fn-anchor.is-fallback .fn-anchor__target.is-tl .fn-anchor__tip {
  bottom: auto;
  top: calc(100% + 8px);
}

@container (max-height: 230px) {
  .fn-anchor__code { display: none; }
}

.fn-anchor.is-reduced .fn-anchor__target,
.fn-anchor.is-reduced .fn-anchor__move { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const uid = 'fn-anc-' + (++seq);
  const name = '--' + uid;
  const support = typeof CSS !== 'undefined' && CSS.supports
    && CSS.supports('anchor-name', '--a')
    && CSS.supports('position-area', 'top')
    && CSS.supports('justify-self', 'anchor-center');

  const wrap = document.createElement('div');
  wrap.className = 'fn-anchor' + (reduced ? ' is-reduced' : '') + (support ? '' : ' is-fallback');
  wrap.innerHTML = [
    '<div class="fn-anchor__bar">',
    '  <span class="fn-anchor__kicker">CSS ANCHOR POSITIONING</span>',
    '  <button class="fn-anchor__move" type="button">换个位置</button>',
    '</div>',
    '<div class="fn-anchor__ground">',
    '  <div class="fn-anchor__target is-br">',
    '    <button class="fn-anchor__btn" type="button">加入购物车</button>',
    '  </div>',
    '  <span class="fn-anchor__tip" role="tooltip">新客立减 ¥20</span>',
    '</div>',
    '<div class="fn-anchor__code" role="status"></div>'
  ].join('');
  stage.appendChild(wrap);

  const target = wrap.querySelector('.fn-anchor__target');
  const btn = wrap.querySelector('.fn-anchor__btn');
  const tip = wrap.querySelector('.fn-anchor__tip');
  const move = wrap.querySelector('.fn-anchor__move');
  const code = wrap.querySelector('.fn-anchor__code');

  const spots = [
    { cls: 'is-br', label: '右下' },
    { cls: 'is-tr', label: '右上' },
    { cls: 'is-tl', label: '左上' },
    { cls: 'is-bl', label: '左下' }
  ];
  let cursor = 0;

  if (support) {
    btn.style.setProperty('anchor-name', name);
    tip.style.setProperty('position-anchor', name);
  } else {
    // 回退路径：气泡挂回按钮所在的定位块，沿用相对按钮的绝对定位
    target.insertBefore(tip, btn);
  }

  let raf = 0;
  const syncTipSide = () => {
    const t = tip.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    // 只有用于箭头朝向：翻转由 position-try-fallbacks 自己完成
    tip.classList.toggle('is-below', t.top >= b.bottom - 2 && t.top > b.top);
  };
  const onMoveEnd = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { raf = 0; syncTipSide(); });
  };

  const paint = () => {
    const spot = spots[cursor];
    target.className = 'fn-anchor__target ' + spot.cls;
    code.textContent = support
      ? '按钮 ' + spot.label + ' · position-area: top → ' + (spot.cls === 'is-tr' || spot.cls === 'is-tl' ? '上方放不下，flip-block 自动翻到下方' : '上方空间足够，直接贴在按钮上方')
      : '当前浏览器不支持锚点定位，已退回 JS/绝对定位：' + spot.label;
    onMoveEnd();
  };

  const onMove = () => {
    cursor = (cursor + 1) % spots.length;
    paint();
  };

  move.addEventListener('click', onMove);
  target.addEventListener('transitionend', onMoveEnd);
  paint();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    move.removeEventListener('click', onMove);
    target.removeEventListener('transitionend', onMoveEnd);
  };
}
