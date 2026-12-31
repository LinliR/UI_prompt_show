/* 原生互斥手风琴：<details name="…"> 同名分组只允许展开一项，不写一行展开逻辑 */

let seq = 0;

const ITEMS = [
  { q: '支持 7 天无理由退款吗？', a: '支持。未使用的订单 7 天内可在订单页一键退回，原路到账。' },
  { q: '团队版怎么计算人数？', a: '按激活的成员席位计费，随时增减，月底按实际席位结算。' },
  { q: '可以导出设计源文件吗？', a: '可以。交付包含切图、标注与动效参数表，源文件按项目归档。' }
];

export const style = `
.fn-faq {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(5px, 1.6cqh, 10px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-faq__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
}

.fn-faq__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-faq__note {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-faq__item {
  border-radius: clamp(9px, 2.6cqw, 13px);
  border: 1px solid #dfe6f1;
  background: #ffffff;
  overflow: hidden;
  transition: border-color .2s ease, background .2s ease;
}

.fn-faq__item[open] {
  border-color: color-mix(in srgb, var(--md-primary, #0b57d0) 34%, #ffffff);
  background: #fbfdff;
}

.fn-faq__item summary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: clamp(6px, 2cqh, 10px) clamp(9px, 2.6cqw, 14px);
  font-size: clamp(10px, 2.6cqw, 12.5px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  cursor: pointer;
  list-style: none;
  user-select: none;
}

.fn-faq__item summary::-webkit-details-marker { display: none; }

.fn-faq__item summary::after {
  content: "";
  flex: none;
  width: 7px;
  height: 7px;
  margin-left: auto;
  border-right: 2px solid var(--md-outline, #727783);
  border-bottom: 2px solid var(--md-outline, #727783);
  border-radius: 1px;
  transform: rotate(45deg) translateY(-1px);
  transition: transform .25s cubic-bezier(.2, .8, .2, 1), border-color .2s ease;
}

.fn-faq__item[open] summary::after {
  transform: rotate(-135deg) translateY(-1px);
  border-color: var(--md-primary, #0b57d0);
}

.fn-faq__item summary:hover { background: #f4f8ff; }
.fn-faq__item summary:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: -2px; }

.fn-faq__item p {
  padding: 0 clamp(9px, 2.6cqw, 14px) clamp(7px, 2.2cqh, 11px);
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  line-height: 1.6;
  color: var(--md-on-surface-variant, #424752);
}

@container (max-height: 230px) {
  .fn-faq__head { display: none; }
  .fn-faq__item:nth-child(4) { display: none; }
  .fn-faq__item summary { padding-top: 5px; padding-bottom: 5px; }
}

.fn-faq.is-reduced .fn-faq__item,
.fn-faq.is-reduced .fn-faq__item summary::after { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const name = 'fn-faq-' + (++seq);

  const wrap = document.createElement('div');
  wrap.className = 'fn-faq' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-faq__head">',
    '  <span class="fn-faq__kicker">&lt;DETAILS NAME="…"&gt;</span>',
    '  <span class="fn-faq__note">同名分组 · 同时只展开一项</span>',
    '</div>',
    ITEMS.map((item, i) => [
      '<details class="fn-faq__item" name="' + name + '"' + (i === 0 ? ' open' : '') + '>',
      '  <summary>' + item.q + '</summary>',
      '  <p>' + item.a + '</p>',
      '</details>'
    ].join('')).join('')
  ].join('');
  stage.appendChild(wrap);

  return () => {
    /* 全部是原生行为，没有需要解绑的监听 */
  };
}
