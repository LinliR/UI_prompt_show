/* 输入框自适应内容：field-sizing: content 让 input / textarea 随内容长高，不支持时退回 JS 量高度 */

export const style = `
.fn-grow {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-grow__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-grow__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-grow__badge {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

.fn-grow__bar {
  display: flex;
  align-items: flex-end;
  gap: clamp(8px, 2.4cqw, 12px);
  padding: clamp(8px, 2.2cqw, 12px) clamp(8px, 2.2cqw, 12px) clamp(8px, 2.2cqw, 12px) clamp(10px, 3cqw, 16px);
  border-radius: clamp(14px, 4.4cqw, 22px);
  background: #ffffff;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  transition: border-color .2s ease, box-shadow .2s ease;
}

.fn-grow__bar:focus-within {
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .14);
}

.fn-grow__input {
  flex: 1;
  min-width: 0;
  field-sizing: content;
  min-height: 1.55em;
  max-height: clamp(46px, 40cqh, 190px);
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  resize: none;
  font: inherit;
  font-size: clamp(11.5px, 3cqw, 15px);
  line-height: 1.55;
  color: var(--md-on-surface, #191c22);
  overflow-y: auto;
  scrollbar-width: thin;
}

.fn-grow__input::placeholder { color: #9aa3b5; }

.fn-grow__send {
  flex: none;
  width: clamp(28px, 8.6cqw, 40px);
  height: clamp(28px, 8.6cqw, 40px);
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-size: clamp(14px, 4cqw, 18px);
  font-weight: 700;
  line-height: 1;
  transition: transform .25s cubic-bezier(.34, 1.4, .64, 1), background .2s ease;
}

.fn-grow__send:hover { transform: translateY(-2px); }
.fn-grow__send:active { transform: scale(.94); }
.fn-grow__send:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }
.fn-grow__send.is-sent { background: #2e9e6b; }

.fn-grow__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
}

.fn-grow__count {
  font-family: var(--mono, monospace);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fn-grow__tip {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-grow__head { display: none; }
  .fn-grow__tip { display: none; }
}

.fn-grow.is-reduced .fn-grow__bar,
.fn-grow.is-reduced .fn-grow__send { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const native = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');

  const wrap = document.createElement('div');
  wrap.className = 'fn-grow' + (reduced ? ' is-reduced' : '') + (native ? '' : ' is-fallback');
  wrap.innerHTML = [
    '<div class="fn-grow__head">',
    '  <span class="fn-grow__kicker">FIELD-SIZING: CONTENT</span>',
    '  <span class="fn-grow__badge">' + (native ? '原生支持' : 'JS 回退：量 scrollHeight') + '</span>',
    '</div>',
    '<div class="fn-grow__bar">',
    '  <textarea class="fn-grow__input" rows="1" maxlength="160" placeholder="写一句备注，换行看看输入框自己长高…" aria-label="备注">周五前把首页动效方案发我，顺便约下周评审。</textarea>',
    '  <button class="fn-grow__send" type="button" aria-label="发送">↑</button>',
    '</div>',
    '<div class="fn-grow__foot"><span class="fn-grow__count"></span><span class="fn-grow__tip">多行自动增高，到上限后内部滚动</span></div>'
  ].join('');
  stage.appendChild(wrap);

  const area = wrap.querySelector('.fn-grow__input');
  const send = wrap.querySelector('.fn-grow__send');
  const count = wrap.querySelector('.fn-grow__count');

  const grow = () => {
    if (native) return;
    area.style.height = 'auto';
    const max = parseFloat(getComputedStyle(area).maxHeight) || 9999;
    area.style.height = Math.min(area.scrollHeight, max) + 'px';
  };

  const paint = () => {
    count.textContent = area.value.length + ' / ' + area.maxLength;
    grow();
  };

  let sendTimer = 0;
  const onSend = () => {
    send.classList.add('is-sent');
    send.textContent = '✓';
    clearTimeout(sendTimer);
    sendTimer = setTimeout(() => {
      send.classList.remove('is-sent');
      send.textContent = '↑';
    }, 1100);
  };

  area.addEventListener('input', paint);
  send.addEventListener('click', onSend);
  paint();

  return () => {
    clearTimeout(sendTimer);
    area.removeEventListener('input', paint);
    send.removeEventListener('click', onSend);
  };
}
