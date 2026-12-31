/* 原生可编辑：contenteditable="plaintext-only" + :empty 占位，粘贴自动去格式、撤销栈交给浏览器 */

export const style = `
.fn-edit {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(7px, 2.2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-edit__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-edit__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-edit__badge {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-edit__paper {
  padding: clamp(8px, 2.6cqw, 14px) clamp(10px, 3cqw, 16px);
  border-radius: clamp(10px, 3cqw, 14px);
  background: #ffffff;
  border: 1px solid #dfe6f1;
  box-shadow: 0 8px 18px -16px rgba(16, 28, 52, .45);
  transition: border-color .2s ease, box-shadow .2s ease;
}

.fn-edit__paper:focus-within {
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .14);
}

.fn-edit__area {
  min-height: clamp(44px, 18cqh, 120px);
  max-height: clamp(70px, 48cqh, 300px);
  overflow-y: auto;
  outline: none;
  font-size: clamp(10px, 2.7cqw, 13.5px);
  line-height: 1.7;
  color: var(--md-on-surface, #191c22);
  white-space: pre-wrap;
  word-break: break-word;
  caret-color: var(--md-primary, #0b57d0);
  scrollbar-width: thin;
}

.fn-edit__area:empty::before {
  content: attr(data-placeholder);
  color: #9aa3b5;
  pointer-events: none;
}

.fn-edit__area::selection {
  background: rgba(11, 87, 208, .2);
}

.fn-edit__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
}

.fn-edit__count {
  font-family: var(--mono, monospace);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.fn-edit__state {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-edit__head { display: none; }
}

.fn-edit.is-reduced .fn-edit__paper { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-edit' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-edit__head">',
    '  <span class="fn-edit__kicker">CONTENTEDITABLE</span>',
    '  <span class="fn-edit__badge"></span>',
    '</div>',
    '<div class="fn-edit__paper">',
    '  <div class="fn-edit__area" contenteditable="plaintext-only" role="textbox" aria-multiline="true" aria-label="便签内容" spellcheck="false" data-placeholder="写点什么，粘贴会自动去掉格式…">把「可编辑」交给浏览器：光标、选区和撤销栈都是原生的。</div>',
    '</div>',
    '<div class="fn-edit__foot"><span class="fn-edit__count" role="status"></span><span class="fn-edit__state"></span></div>'
  ].join('');
  stage.appendChild(wrap);

  const area = wrap.querySelector('.fn-edit__area');
  const badge = wrap.querySelector('.fn-edit__badge');
  const count = wrap.querySelector('.fn-edit__count');
  const state = wrap.querySelector('.fn-edit__state');

  // 检测 plaintext-only 是否被识别：不支持就退回 true + 拦截粘贴
  const probe = document.createElement('div');
  probe.contentEditable = 'plaintext-only';
  const plaintext = probe.contentEditable === 'plaintext-only';
  if (!plaintext) {
    area.setAttribute('contenteditable', 'true');
    area.addEventListener('paste', (event) => {
      event.preventDefault();
      const text = (event.clipboardData || window.clipboardData).getData('text/plain');
      document.execCommand('insertText', false, text);
    });
  }
  badge.textContent = plaintext
    ? 'plaintext-only · 粘贴自动去格式 · 原生撤销栈'
    : '回退：contenteditable=true + 粘贴截纯文本';

  let saveTimer = 0;

  const paint = () => {
    const text = area.textContent || '';
    // 内容删空后浏览器常留一个 <br>，清掉才能让 :empty 占位生效
    if (!text.length && area.innerHTML !== '') area.innerHTML = '';
    count.textContent = text.length + ' 字';
    state.textContent = '输入中…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      state.textContent = '已自动保存（本地演示）';
    }, 700);
  };

  area.addEventListener('input', paint);
  paint();

  return () => {
    clearTimeout(saveTimer);
    area.removeEventListener('input', paint);
  };
}
