/* 原生文本装饰：::first-letter 首字下沉、::marker 给列表上色、下划线留白与 ::selection 定制 */

export const style = `
.fn-drop {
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

.fn-drop__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-drop__p {
  font-size: clamp(10.5px, 2.8cqw, 14px);
  line-height: 1.72;
  color: var(--md-on-surface, #191c22);
}

/* 首字下沉：只对块级元素的首字母/首字生效 */
.fn-drop__p::first-letter {
  float: left;
  margin: 4px clamp(5px, 1.6cqw, 9px) 0 0;
  font-size: 2.9em;
  font-weight: 700;
  line-height: .86;
  color: var(--md-primary, #0b57d0);
}

.fn-drop__list {
  display: grid;
  gap: clamp(3px, 1cqh, 6px);
  padding-left: 1.15em;
  list-style: disc;
}

.fn-drop__list li {
  font-size: clamp(9.5px, 2.5cqw, 12px);
  line-height: 1.6;
  color: var(--md-on-surface-variant, #424752);
}

/* 列表圆点由 ::marker 上色，不用再写伪元素 */
.fn-drop__list li::marker {
  color: var(--md-primary, #0b57d0);
  font-size: .9em;
}

.fn-drop__u {
  color: var(--md-on-surface, #191c22);
  text-decoration: underline;
  text-decoration-color: rgba(11, 87, 208, .5);
  text-decoration-thickness: 2px;
  text-underline-offset: .26em;
  text-decoration-skip-ink: auto;
}

.fn-drop__u:hover { text-decoration-color: var(--md-primary, #0b57d0); }

.fn-drop__tip {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-drop__kicker,
  .fn-drop__tip { display: none; }
  .fn-drop__list li:nth-child(2) { display: none; }
}
`;

export function mount(stage, params = {}, options = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'fn-drop';
  wrap.innerHTML = [
    '<span class="fn-drop__kicker">::FIRST-LETTER · ::MARKER · TEXT-DECORATION</span>',
    '<p class="fn-drop__p">动效设计师最容易被忽略的一件事，是先看浏览器已经替你把哪些细节做好了，再决定要不要自己写一套。</p>',
    '<ul class="fn-drop__list">',
    '  <li>列表圆点由 ::marker 上色，不必再塞伪元素</li>',
    '  <li><span class="fn-drop__u">下划线留白</span>用 text-underline-offset 与 thickness 调出来</li>',
    '</ul>',
    '<span class="fn-drop__tip">三个属性加起来不到十行 CSS，却决定排版是否高级</span>'
  ].join('');
  stage.appendChild(wrap);

  return () => {};
}
