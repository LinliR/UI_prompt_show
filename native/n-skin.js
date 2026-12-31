/* 原生细节：::selection、滚动条、accent-color —— 不画新东西，把浏览器自带的长相调好 */

export const style = `
.fn-skin {
  --sb: 9px;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2.2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 18px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f2f5fb 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  accent-color: var(--md-primary, #0b57d0);
}

.fn-skin__k {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(9px, 2.5cqw, 11px);
  letter-spacing: .01em;
  color: var(--md-outline, #767969);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-skin__main {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: clamp(8px, 2.4cqw, 14px);
}

.fn-skin__p {
  flex: 1.15;
  min-width: 0;
  margin: 0;
  font-size: clamp(11px, 3cqw, 14px);
  line-height: 1.7;
  color: var(--md-on-surface, #1a1c16);
  user-select: text;
}

/* 被选中的文字：跟主题同一个语气，而不是浏览器默认的蓝 */
.fn-skin ::selection {
  background: #bcd2ff;
  color: #001a41;
}

.fn-skin__list {
  flex: 1;
  min-width: 0;
  padding: 6px 4px 6px 8px;
  border-radius: 10px;
  background: #eef2fa;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #9fbcf5 transparent;
  overscroll-behavior: contain;
}

.fn-skin__list::-webkit-scrollbar { width: var(--sb); }
.fn-skin__list::-webkit-scrollbar-track { background: transparent; }
.fn-skin__list::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background: #a7c0f2;
  background-clip: content-box;
}
.fn-skin__list::-webkit-scrollbar-thumb:hover { background: #6f97ea; background-clip: content-box; }

.fn-skin__row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: clamp(3px, 1cqw, 6px) 0;
  font-size: clamp(10px, 2.8cqw, 12px);
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fn-skin__row i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #9fb6e2;
  flex: none;
}

.fn-skin__ctrl {
  display: flex;
  align-items: center;
  gap: clamp(10px, 3cqw, 18px);
  padding-top: 2px;
  font-size: clamp(10px, 2.8cqw, 12px);
  color: var(--md-on-surface-variant, #45483a);
}

.fn-skin__ctrl label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.fn-skin__ctrl input[type="checkbox"] {
  width: clamp(13px, 3.4cqw, 16px);
  height: clamp(13px, 3.4cqw, 16px);
  margin: 0;
}

.fn-skin__ctrl input[type="range"] {
  width: clamp(48px, 16cqw, 96px);
  margin: 0;
}
`;

const NOTES = [
  '标题层级只用字重与留白',
  '圆角不超过容器圆角的一半',
  '阴影方向统一从上打下来',
  '过渡时长别超过一次呼吸',
  '数字等宽，长度变化不抖',
  '禁用态用透明度而不是灰',
  '焦点环不要直接用 outline: none',
  '滚动条要有自定义配色'
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const sb = clamp(num(params.sb, 9), 4, 16);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-skin';
  wrap.style.setProperty('--sb', sb + 'px');

  wrap.innerHTML = [
    '<div class="fn-skin__k">::selection · ::-webkit-scrollbar · accent-color</div>',
    '<div class="fn-skin__main">',
    '  <p class="fn-skin__p">设计不是把每个像素都画一遍，而是把浏览器本来就给你的东西调成同一个语气：选中的文字、滚动的条子、勾上的方框。</p>',
    '  <div class="fn-skin__list">',
    NOTES.map((note) => '<div class="fn-skin__row"><i></i><span>' + note + '</span></div>').join(''),
    '  </div>',
    '</div>',
    '<div class="fn-skin__ctrl">',
    '  <label><input type="checkbox" checked> 复选框</label>',
    '  <label><input type="range" min="0" max="100" value="64"> 滑杆</label>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const paragraph = wrap.querySelector('.fn-skin__p');
  const list = wrap.querySelector('.fn-skin__list');
  const range = wrap.querySelector('input[type="range"]');
  const check = wrap.querySelector('input[type="checkbox"]');
  const textNode = paragraph.firstChild;

  let alive = true;
  let frame = 0;
  let start = performance.now();
  let scrollPos = 0;
  let pauseUntil = 0;

  const selection = () => window.getSelection();

  // 每 2.4 秒换一段被选中的文字：真正调用 Selection API，走的是 ::selection 那条样式
  const selectSlice = () => {
    const sel = selection();
    if (!sel) return;
    // 用户正在别处选字就不抢
    if (sel.rangeCount && !wrap.contains(sel.anchorNode)) return;
    const text = textNode.textContent;
    const span = 14;
    const offset = Math.floor(((performance.now() - start) / 2400) % 1 * (text.length - span));
    const begin = Math.max(0, Math.min(offset, text.length - span));
    try {
      const rangeObj = document.createRange();
      rangeObj.setStart(textNode, begin);
      rangeObj.setEnd(textNode, begin + span);
      sel.removeAllRanges();
      sel.addRange(rangeObj);
    } catch (_) {
      /* 选区失败时保持原样，不影响其他演示 */
    }
  };

  const tick = (now) => {
    if (!alive) return;
    if (!reduced) {
      if (now > pauseUntil) selectSlice();
      scrollPos += 0.45;
      if (scrollPos > list.scrollHeight - list.clientHeight) scrollPos = 0;
      list.scrollTop = scrollPos;
      const phase = (Math.sin((now - start) / 2200) + 1) / 2;
      range.value = String(Math.round(28 + phase * 52));
    }
    frame = requestAnimationFrame(tick);
  };

  // 用户自己动手时先把自动播放让开
  const yieldToUser = () => {
    pauseUntil = performance.now() + 2600;
    scrollPos = list.scrollTop;
  };

  if (!reduced) {
    frame = requestAnimationFrame(tick);
    wrap.addEventListener('pointerdown', yieldToUser);
    wrap.addEventListener('keydown', yieldToUser);
  } else {
    try {
      const rangeObj = document.createRange();
      rangeObj.setStart(textNode, 14);
      rangeObj.setEnd(textNode, 30);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(rangeObj);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(rangeObj);
    } catch (_) { /* ignore */ }
  }

  check.addEventListener('change', yieldToUser);

  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    if (document.activeElement && wrap.contains(document.activeElement)) document.activeElement.blur();
    const sel = selection();
    if (sel && sel.rangeCount && wrap.contains(sel.anchorNode)) sel.removeAllRanges();
  };
}
