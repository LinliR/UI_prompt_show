/* 自定义高亮：CSS Custom Highlight API 用 Range 标记文字，不用包裹 <mark> 改 DOM */

let seq = 0;

const TEXT = '动效不是装饰：好的动效告诉用户刚刚发生了什么、接下来会去哪里。滚动叙事、错峰入场与共享元素过渡，都是把动效当作信息层级的一部分；当用户减少动态效果时，也要让动效体面地退场。';

export const style = `
.fn-hl {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(7px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-hl__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-hl__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-hl__input {
  flex: 0 1 clamp(90px, 40cqw, 160px);
  min-width: 70px;
  height: clamp(24px, 7cqh, 30px);
  padding: 0 clamp(8px, 2.4cqw, 12px);
  border-radius: 999px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  font: inherit;
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  color: var(--md-on-surface, #191c22);
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}

.fn-hl__input:focus {
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .14);
}

.fn-hl__text {
  font-size: clamp(10px, 2.7cqw, 13.5px);
  line-height: 1.78;
  color: var(--md-on-surface, #191c22);
}

.fn-hl__text mark {
  background: #ffe08a;
  color: #3a2e00;
  border-radius: 3px;
  padding: 0 1px;
}

.fn-hl__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
}

.fn-hl__count {
  font-family: var(--mono, monospace);
  white-space: nowrap;
  color: var(--md-primary, #0b57d0);
}

.fn-hl__mode {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-hl__head { display: none; }
}

.fn-hl.is-reduced .fn-hl__input { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const uid = ++seq;
  const name = 'fn-hl-' + uid;
  const supported = typeof window.Highlight === 'function' && typeof CSS !== 'undefined' && Boolean(CSS.highlights);

  const wrap = document.createElement('div');
  wrap.className = 'fn-hl' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-hl__head">',
    '  <span class="fn-hl__kicker">::HIGHLIGHT()</span>',
    '  <input class="fn-hl__input" type="search" value="动效" placeholder="输入关键词" aria-label="高亮关键词">',
    '</div>',
    '<p class="fn-hl__text">' + TEXT + '</p>',
    '<div class="fn-hl__foot"><span class="fn-hl__count"></span><span class="fn-hl__mode"></span></div>'
  ].join('');
  stage.appendChild(wrap);

  const input = wrap.querySelector('.fn-hl__input');
  const textEl = wrap.querySelector('.fn-hl__text');
  const count = wrap.querySelector('.fn-hl__count');
  const mode = wrap.querySelector('.fn-hl__mode');

  // 每个实例一个独立高亮名 + 一条专属 ::highlight 规则
  let styleEl = null;
  if (supported) {
    styleEl = document.createElement('style');
    styleEl.textContent = '::highlight(' + name + ') { background-color: #ffe08a; color: #3a2e00; }';
    document.head.appendChild(styleEl);
  }
  mode.textContent = supported ? 'CSS Custom Highlight API' : '回退：<mark> 包裹';

  const paint = () => {
    const keyword = input.value.trim();
    const lower = keyword.toLowerCase();
    if (!keyword) {
      count.textContent = '输入关键词试试';
      if (supported) CSS.highlights.delete(name);
      else textEl.textContent = TEXT;
      return;
    }

    if (supported) {
      const walker = document.createTreeWalker(textEl, NodeFilter.SHOW_TEXT);
      const ranges = [];
      let node = walker.nextNode();
      while (node) {
        const source = node.nodeValue.toLowerCase();
        let index = source.indexOf(lower);
        while (index !== -1) {
          const range = document.createRange();
          range.setStart(node, index);
          range.setEnd(node, index + keyword.length);
          ranges.push(range);
          index = source.indexOf(lower, index + keyword.length);
        }
        node = walker.nextNode();
      }
      if (ranges.length) CSS.highlights.set(name, new Highlight(...ranges));
      else CSS.highlights.delete(name);
      count.textContent = '命中 ' + ranges.length + ' 处';
    } else {
      // 不支持 Custom Highlight API：退回正则替换成 <mark>
      const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(escaped, 'gi');
      const parts = TEXT.split(re);
      const hits = parts.length - 1;
      const safe = keyword.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      textEl.innerHTML = hits
        ? parts.map((part) => part.replace(/[&<>]/g, (ch) => (ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : '&gt;'))).join('<mark>' + safe + '</mark>')
        : TEXT;
      count.textContent = '命中 ' + hits + ' 处';
    }
  };

  const onKey = (event) => {
    // Esc 先清空关键词，别急着关掉外层详情窗
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      event.stopPropagation();
      input.value = '';
      paint();
    }
  };

  input.addEventListener('input', paint);
  input.addEventListener('keydown', onKey);
  paint();

  return () => {
    input.removeEventListener('input', paint);
    input.removeEventListener('keydown', onKey);
    if (supported) CSS.highlights.delete(name);
    if (styleEl) styleEl.remove();
  };
}
